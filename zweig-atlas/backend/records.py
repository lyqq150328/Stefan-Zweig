"""Validate editorial records without filling gaps in the historical evidence."""
import json
import re
from datetime import date
from urllib.parse import urlsplit


FIELDS = (
    "id", "sender", "recipient", "date", "date_label", "origin", "destination",
    "topics", "summary", "holding", "shelfmark", "evidence", "source", "locator",
    "url", "note",
)
PEOPLE = ("zweig", "rolland")
EVIDENCE = ("catalogue", "edition", "memoir", "study")
OPTIONAL_TEXT = ("origin", "destination", "holding", "shelfmark", "note")
ID = re.compile(r"[a-zA-Z0-9][a-zA-Z0-9_.-]*")


def _unique_keys(pairs):
    record = {}
    for key, value in pairs:
        if key in record:
            raise ValueError(f"JSON 字段重复：{key}")
        record[key] = value
    return record


def _text(value):
    return isinstance(value, str) and bool(value.strip())


def _check_record(item):
    if not isinstance(item, dict):
        raise ValueError("应为一个对象")
    missing = set(FIELDS) - item.keys()
    extra = item.keys() - set(FIELDS)
    if missing or extra:
        raise ValueError(f"缺失字段 {sorted(missing)}，未知字段 {sorted(extra)}")

    for key in ("id", "date_label", "summary", "source", "locator"):
        if not _text(item[key]):
            raise ValueError(f"{key} 需要非空文本")
    for key in OPTIONAL_TEXT:
        if item[key] is not None and not isinstance(item[key], str):
            raise ValueError(f"{key} 需要文本或 null")
    if not ID.fullmatch(item["id"]):
        raise ValueError("id 应以英文字母或数字开头，只能使用字母、数字和 ._-")
    if (item["sender"] not in PEOPLE or item["recipient"] not in PEOPLE
            or item["sender"] == item["recipient"]):
        raise ValueError("sender 和 recipient 应分别为 zweig 与 rolland，次序不限")
    if item["evidence"] not in EVIDENCE:
        raise ValueError(f"evidence 应为 {', '.join(EVIDENCE)} 之一")

    # The date constructor checks leap years and month lengths. Never save
    # the placeholder values used here to check a partial date.
    value = item["date"]
    if value is not None:
        if not _text(value) or not re.fullmatch(r"[0-9]{4}(-[0-9]{2}){0,2}", value):
            raise ValueError("date 应为 YYYY、YYYY-MM、YYYY-MM-DD 或 null")
        try:
            suffix = {4: "-01-01", 7: "-01", 10: ""}
            date.fromisoformat(value + suffix[len(value)])
        except ValueError:
            raise ValueError(f"date 不是真实日期：{value}") from None
    if not isinstance(item["topics"], list) or not all(map(_text, item["topics"])):
        raise ValueError("topics 需要字符串数组，可为空")
    url = item["url"]
    if url is not None:
        if not _text(url) or any(ch.isspace() for ch in url):
            raise ValueError("url 应为 HTTPS 地址或 null")
        parsed = urlsplit(url)
        if parsed.scheme != "https" or not parsed.hostname:
            raise ValueError("url 应为 HTTPS 地址或 null")


def load_records(source):
    records = json.loads(source.read_text(encoding="utf-8-sig"), object_pairs_hook=_unique_keys)
    if not isinstance(records, list) or not records:
        raise ValueError("书信源文件应为非空数组")
    seen = {}
    for position, item in enumerate(records, 1):
        try:
            _check_record(item)
            if item["id"] in seen:
                raise ValueError(f"id {item['id']} 与第 {seen[item['id']]} 条重复")
            seen[item["id"]] = position
        except ValueError as error:
            raise ValueError(f"第 {position} 条：{error}") from error
    return records
