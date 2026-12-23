"""Start two independent local servers. No third-party dependencies."""
import argparse
import threading
import webbrowser
from http.server import ThreadingHTTPServer

from backend.__main__ import DB, OUTPUT, SOURCE
from backend.api import LetterServer
from backend.store import export_records, import_records
from serve import ProjectHandler

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="构建通信数据库并启动本地展览")
    parser.add_argument("--no-open", action="store_true", help="不自动打开浏览器")
    args = parser.parse_args()
    try:
        with ThreadingHTTPServer(("127.0.0.1", 8765), ProjectHandler) as site, LetterServer(DB) as api:
            count = import_records(SOURCE, DB)
            export_records(DB, OUTPUT)
            address = "http://127.0.0.1:8765/#letters"
            print(f"{count} 条记录 · {address}\nAPI: http://127.0.0.1:8766/api/v1/letters\n按 Ctrl+C 结束服务。", flush=True)
            threading.Thread(target=api.serve_forever, daemon=True).start()
            try:
                if not args.no_open:
                    webbrowser.open(address)
                site.serve_forever()
            finally:
                api.shutdown()
    except KeyboardInterrupt:
        pass
    except (OSError, ValueError) as error:
        parser.error(str(error))
