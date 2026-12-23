"""Synthetic records only. All databases and exports live in temporary folders."""
import csv
import json
import sqlite3
import subprocess
import sys
import tempfile
import threading
import unittest
from contextlib import closing
from http.client import HTTPConnection
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urlencode

from backend.api import LetterHandler, LetterServer
from backend.records import load_records
from backend.store import export_records, import_records, list_letters


def example(key, date, **changes):
    return {
        "id": key, "date": date, "date_label": date or "未详",
        "sender": "zweig", "recipient": "rolland", "origin": "Zürich",
        "destination": None, "topics": ["测试", "译介"], "summary": '测试, "引文"\n两行',
        "holding": None, "shelfmark": None, "evidence": "edition", "source": "测试版",
        "locator": "S. 1", "url": "https://example.org/catalogue", "note": None,
        **changes,
    }


class TestArchive(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        root = Path(work.name) / "样本 #1"
        root.mkdir()
        self.source = root / "letters.json"
        self.database = root / "var" / "db.sqlite3"
        self.output = root / "data"
        self.records = [
            example("u", None, topics=[], url=None),
            example("b", "1916-02-29", recipient="zweig", sender="rolland", evidence="study"),
            example("c", "1916-02", topics=["测试补充"]),
            example("a", "1916"),
        ]
        self.write(self.records)

    def write(self, rows):
        self.source.write_text(json.dumps(rows, ensure_ascii=False), encoding="utf-8")

    def test_rejects_invalid_evidence_and_dates(self):
        original = self.records[1]
        for changes in ({"date": "1915-02-29"}, {"date": "1916-13"}, {"date": "19160229"},
                        {"date": "0000"}, {"sender": "zweig"}, {"recipient": "unknown"},
                        {"locator": " "}, {"evidence": "guess"}, {"id": "../x"},
                        {"topics": "译介"}, {"url": "http://example.org/"}):
            with self.subTest(changes=changes):
                self.write([dict(original, **changes)])
                with self.assertRaisesRegex(ValueError, "第 1 条"):
                    load_records(self.source)
        self.write([{key: value for key, value in original.items() if key != "note"}])
        with self.assertRaisesRegex(ValueError, "note"):
            load_records(self.source)

    def test_import_is_idempotent_and_removes_deleted_rows(self):
        import_records(self.source, self.database)
        first = list_letters(self.database)
        self.write(self.records[::-1])
        import_records(self.source, self.database)
        self.assertEqual(first, list_letters(self.database))
        self.assertEqual([r["date"] for r in first["items"]], ["1916", "1916-02", "1916-02-29", None])
        self.write(self.records[:1])
        import_records(self.source, self.database)
        self.assertEqual(list_letters(self.database), {"items": self.records[:1], "total": 1})

    def test_bad_batch_and_sql_failure_preserve_previous_snapshot(self):
        import_records(self.source, self.database)
        before = list_letters(self.database)
        self.write([self.records[0], {**self.records[0], "summary": "冲突"}])
        with self.assertRaisesRegex(ValueError, "重复"):
            import_records(self.source, self.database)
        self.assertEqual(list_letters(self.database), before)
        # Simulate failure during the second insert, after the table was cleared.
        with closing(sqlite3.connect(self.database)) as db:
            db.execute("""CREATE TRIGGER stop_insert BEFORE INSERT ON letters
                          WHEN NEW.id = 'fail' BEGIN SELECT RAISE(ABORT, 'test'); END""")
        self.write([self.records[0], example("fail", None)])
        with self.assertRaises(sqlite3.IntegrityError):
            import_records(self.source, self.database)
        self.assertEqual(list_letters(self.database), before)

    def test_cli_build_and_csv_round_trip(self):
        subprocess.run([sys.executable, "-X", "utf8", "-m", "backend", "build",
                        "--db", self.database, "--source", self.source, "--output-dir", self.output],
                       capture_output=True, cwd=Path(__file__).resolve().parents[2], check=True)
        snapshot = json.loads((self.output / "letters.json").read_text(encoding="utf-8"))
        self.assertEqual(snapshot, list_letters(self.database))
        with (self.output / "letters.csv").open(encoding="utf-8-sig", newline="") as stream:
            data = list(csv.DictReader(stream))
        for row in data:
            row["topics"] = json.loads(row["topics"])
            for key in row:
                if row[key] == "":
                    row[key] = None
        self.assertEqual(data, snapshot["items"])

    def test_http_search_detail_and_read_only_access(self):
        import_records(self.source, self.database)
        export_records(self.database, self.output)
        snapshot = json.loads((self.output / "letters.json").read_text(encoding="utf-8"))
        with LetterServer(self.database, port=0) as server, patch.object(LetterHandler, "log_message"):
            thread = threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.02})
            thread.start()

            def get(path, status=200, method="GET", origin="http://127.0.0.1:8765"):
                with closing(HTTPConnection(*server.server_address, timeout=5)) as client:
                    client.request(method, "/api/v1/" + path, headers={"Origin": origin})
                    response = client.getresponse()
                    self.assertEqual(response.status, status)
                    allowed = origin if origin in ("http://127.0.0.1:8765", "http://localhost:8765") else None
                    self.assertEqual(response.getheader("Access-Control-Allow-Origin"), allowed)
                    raw = response.read()
                    return json.loads(raw) if raw else None

            try:
                self.assertEqual(get("health"), {"status": "ok", "total": len(self.records)})
                self.assertEqual(get("letters", origin="https://example.org"), snapshot)
                self.assertEqual(get("letters/u"), self.records[0])
                query = urlencode(dict(year=1916, sender="rolland", recipient="zweig",
                                       evidence="study", topic="测试", q="ZÜRICH"))
                self.assertEqual(get("letters?" + query), {"items": [self.records[1]], "total": 1})
                self.assertEqual(get("letters?" + urlencode({"topic": "测试"}))["total"], 2)
                self.assertEqual(get("letters?year=1916&limit=1&offset=1"),
                                 {"items": [self.records[2]], "total": 3})
                self.assertEqual(get("letters?offset=5"), {"items": [], "total": 4})
                self.assertEqual(get("letters?q=%25")["total"], 0)
                for query in ("limit=-1", "offset=abc", "year=19", "year=1916&year=1917", "unknown=x"):
                    self.assertIn("error", get("letters?" + query, 400))
                get("letters/unknown", 404)
                get("letters", 204, "OPTIONS", "http://localhost:8765")
                get("letters/u", 405, "DELETE")
                self.assertEqual(get("letters"), snapshot)
            finally:
                server.shutdown()
                thread.join()
