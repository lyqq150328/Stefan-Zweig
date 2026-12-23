"""Read-only local HTTP endpoints. No application or source files are served."""
import json
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, unquote, urlsplit

from .records import ID
from .store import find_letter, list_letters


ORIGINS = {"http://127.0.0.1:8765", "http://localhost:8765"}
LETTERS = "/api/v1/letters"


class LetterServer(ThreadingHTTPServer):
    def __init__(self, database, port=8766):
        self.database = database
        super().__init__(("127.0.0.1", port), LetterHandler)


class LetterHandler(BaseHTTPRequestHandler):
    def _send(self, status, data=None):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8") if data is not None else b""
        self.send_response(status)
        origin = self.headers.get("Origin")
        if origin in ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        if status == 405:
            self.send_header("Allow", "GET, OPTIONS")
        if body:
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if body:
            self.wfile.write(body)

    def do_GET(self):
        db = self.server.database
        try:
            request = urlsplit(self.path)
            path = unquote(request.path, errors="strict")
            if path == "/api/v1/health":
                total = list_letters(db, {"limit": "1"})["total"]
                return self._send(200, {"status": "ok", "total": total})
            if path == LETTERS:
                pairs = parse_qsl(request.query, keep_blank_values=True, errors="strict",
                                  max_num_fields=16)
                if len(dict(pairs)) != len(pairs):
                    raise ValueError("请勿重复查询参数")
                return self._send(200, list_letters(db, dict(pairs)))
            if path.startswith(LETTERS + "/"):
                key = path[len(LETTERS) + 1:]
                if ID.fullmatch(key):
                    item = find_letter(db, key)
                    if item is not None:
                        return self._send(200, item)
            self._send(404, {"error": "未找到对应的接口或书信"})
        except ValueError as error:
            self._send(400, {"error": str(error)})
        except sqlite3.Error:
            self._send(503, {"error": "本地数据库不可用，请运行 python -m backend build"})

    def do_OPTIONS(self):
        self._send(204)

    def do_POST(self):
        self._send(405, {"error": "书信接口只支持读取"})

    do_PUT = do_PATCH = do_DELETE = do_POST
