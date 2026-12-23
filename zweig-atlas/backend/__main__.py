"""Run from the project directory with python -m backend COMMAND."""
import argparse
import sqlite3
from pathlib import Path

from .api import LetterServer
from .records import load_records
from .store import export_records, import_records, list_letters


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "research" / "letters.json"
DB = ROOT / "backend" / "var" / "letters.sqlite3"
OUTPUT = ROOT / "frontend" / "data"


def main():
    parser = argparse.ArgumentParser(description="茨威格与罗兰书信研究工具")
    commands = parser.add_subparsers(dest="command", required=True)
    for name, help_text in (
        ("validate", "仅检查研究记录"),
        ("import", "校验并全量更新本地数据库"),
        ("export", "从数据库生成 JSON 和 CSV"),
        ("build", "校验、导入并生成网页数据"),
        ("serve", "运行本地只读 API"),
    ):
        cmd = commands.add_parser(name, help=help_text)
        if name in ("validate", "import", "build"):
            cmd.add_argument("--source", type=Path, default=SOURCE)
        if name != "validate":
            cmd.add_argument("--db", type=Path, default=DB)
        if name in ("export", "build"):
            cmd.add_argument("--output-dir", type=Path, default=OUTPUT)
        if name == "serve":
            cmd.add_argument("--port", type=int, default=8766)
    args = parser.parse_args()

    try:
        if args.command == "validate":
            print(f"校验通过：{len(load_records(args.source))} 条书信")
        if args.command in ("build", "export"):
            for ext in ("json", "csv"):
                target = (args.output_dir / f"letters.{ext}").resolve()
                if target in (getattr(args, "source", SOURCE).resolve(), args.db.resolve()):
                    parser.error("导出目标不能覆盖研究记录或数据库")
        if args.command in ("import", "build"):
            print(f"已导入 {import_records(args.source, args.db)} 条书信：{args.db}")
        if args.command in ("export", "build"):
            print(f"已导出 {export_records(args.db, args.output_dir)} 条书信：{args.output_dir}")
        if args.command == "serve":
            if not 1 <= args.port <= 65535:
                parser.error("端口应在 1–65535 之间")
            total = list_letters(args.db, {"limit": "1"})["total"]
            with LetterServer(args.db, args.port) as server:
                print(f"只读 API（{total} 条）：http://127.0.0.1:{args.port}/api/v1/letters",
                      flush=True)
                server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (OSError, ValueError, sqlite3.Error) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
