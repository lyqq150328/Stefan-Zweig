"""One SQLite snapshot, shared by the HTTP reader and both static exports."""
import csv
import json
import re
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import NamedTemporaryFile

from .records import EVIDENCE, FIELDS, PEOPLE, load_records


SCHEMA = """
CREATE TABLE IF NOT EXISTS letters (
    id TEXT PRIMARY KEY NOT NULL,
    sender TEXT NOT NULL, recipient TEXT NOT NULL,
    date TEXT, date_label TEXT NOT NULL, origin TEXT, destination TEXT,
    topics TEXT NOT NULL, summary TEXT NOT NULL, holding TEXT, shelfmark TEXT,
    evidence TEXT NOT NULL, source TEXT NOT NULL, locator TEXT NOT NULL,
    url TEXT, note TEXT, search_text TEXT NOT NULL
)
"""
COLUMNS = ", ".join(FIELDS)
FILTERS = {"sender": PEOPLE, "recipient": PEOPLE, "evidence": EVIDENCE}


def _row(record):
    text = [value for value in record.values() if isinstance(value, str)]
    return {
        **record,
        "topics": json.dumps(record["topics"], ensure_ascii=False),
        "search_text": "\n".join(text + record["topics"]).casefold(),
    }


def import_records(source, database):
    """Validate the entire source first, then replace it in one transaction."""
    records = load_records(source)
    database.parent.mkdir(parents=True, exist_ok=True)
    params = ", ".join(":" + key for key in FIELDS)
    with closing(sqlite3.connect(database)) as db, db:
        db.execute("BEGIN IMMEDIATE")
        db.execute(SCHEMA)
        db.execute("DELETE FROM letters")
        db.executemany(
            f"INSERT INTO letters ({COLUMNS}, search_text) VALUES ({params}, :search_text)",
            map(_row, records),
        )
    return len(records)


def _reader(database):
    db = sqlite3.connect(database.resolve().as_uri() + "?mode=ro", uri=True)
    db.row_factory = sqlite3.Row
    return db


def _record(row):
    return {**row, "topics": json.loads(row["topics"])}


def find_letter(database, letter_id):
    with closing(_reader(database)) as db:
        row = db.execute(f"SELECT {COLUMNS} FROM letters WHERE id = ?", (letter_id,)).fetchone()
        return _record(row) if row else None


def _integer(params, key, minimum, default):
    if key not in params:
        return default
    value = params[key]
    if not re.fullmatch("[0-9]{1,9}", value) or int(value) < minimum:
        raise ValueError(f"{key} 需要不小于 {minimum} 的整数（最多 9 位）")
    return int(value)


def list_letters(database, params=None):
    params = params or {}
    unknown = params.keys() - FILTERS.keys() - {"year", "topic", "q", "limit", "offset"}
    if unknown:
        raise ValueError("未知参数：" + ", ".join(sorted(unknown)))
    clauses, values = [], []
    for key, choices in FILTERS.items():
        if key in params:
            if params[key] not in choices:
                raise ValueError(f"{key} 应为 {', '.join(choices)} 之一")
            clauses.append(f"{key} = ?")
            values.append(params[key])
    if "year" in params:
        if not re.fullmatch("[0-9]{4}", params["year"]) or params["year"] == "0000":
            raise ValueError("year 需要四位年份")
        clauses.append("substr(date, 1, 4) = ?")
        values.append(params["year"])
    if "topic" in params:
        clauses.append("EXISTS (SELECT 1 FROM json_each(letters.topics) WHERE value = ?)")
        values.append(params["topic"])
    if params.get("q", "").strip():
        clauses.append("instr(search_text, ?) > 0")
        values.append(params["q"].strip().casefold())

    where = " WHERE " + " AND ".join(clauses) if clauses else ""
    limit = _integer(params, "limit", 1, -1)
    offset = _integer(params, "offset", 0, 0)
    with closing(_reader(database)) as db:
        # An import between count and selection must not change this page.
        db.execute("BEGIN")
        total = db.execute("SELECT count(*) FROM letters" + where, values).fetchone()[0]
        rows = db.execute(
            f"SELECT {COLUMNS} FROM letters{where} ORDER BY date IS NULL, date, id LIMIT ? OFFSET ?",
            [*values, limit, offset],
        )
        return {"items": [_record(row) for row in rows], "total": total}


def export_records(database, output_dir):
    snapshot = list_letters(database)
    output_dir.mkdir(parents=True, exist_ok=True)
    pending = {}
    try:
        for ext, encoding in (("json", "utf-8"), ("csv", "utf-8-sig")):
            with NamedTemporaryFile("w", dir=output_dir, encoding=encoding,
                                    newline="", delete=False) as stream:
                pending[Path(stream.name)] = output_dir / f"letters.{ext}"
                if ext == "json":
                    json.dump(snapshot, stream, ensure_ascii=False, indent=2)
                    stream.write("\n")
                else:
                    writer = csv.DictWriter(stream, fieldnames=FIELDS)
                    writer.writeheader()
                    for item in snapshot["items"]:
                        writer.writerow({**item, "topics": json.dumps(item["topics"], ensure_ascii=False)})
        for temporary, target in pending.items():
            temporary.replace(target)
    finally:
        for temporary in pending:
            temporary.unlink(missing_ok=True)
    return snapshot["total"]
