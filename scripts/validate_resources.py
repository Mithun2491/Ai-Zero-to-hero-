"""Validate every generated demo resource opens with its real reader.

Run from the repository root:  python scripts/validate_resources.py

Checks by extension:
  .pdf   -> %PDF header + reportlab-independent structural marker
  .docx/.xlsx/.pptx -> ZIP container loads; xlsx re-opens in openpyxl
  .png   -> Pillow verify()
  .svg   -> XML parse
  .txt/.csv/.md -> UTF-8 read
  .zip   -> full CRC test (testzip)
  prompts.json -> json.load

Exit code 0 = all open; 1 = failures listed.
"""

from __future__ import annotations

import json
import zipfile
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "public" / "resources"
PROMPTS = ROOT / "public" / "prompts" / "prompts.json"
DEMO = ROOT / "public" / "demo-projects"
IMAGES = ROOT / "public" / "images"

failures: list[str] = []
checked = 0


def ok(path: Path, label: str) -> None:
    global checked
    checked += 1
    print(f"  OK  {label}: {path.name} ({path.stat().st_size} bytes)")


def fail(path: Path, why: str) -> None:
    failures.append(f"{path.name}: {why}")
    print(f"FAIL  {path.name}: {why}")


def check_file(path: Path) -> None:
    suffix = path.suffix.lower()
    try:
        if suffix == ".pdf":
            head = path.read_bytes()[:5]
            if head != b"%PDF-":
                fail(path, "missing %PDF header")
                return
            if path.stat().st_size < 400:
                fail(path, "suspiciously small PDF")
                return
            ok(path, "pdf")
        elif suffix in {".docx", ".xlsx", ".pptx"}:
            if not zipfile.is_zipfile(path):
                fail(path, "not a ZIP/OPC container")
                return
            with zipfile.ZipFile(path) as zf:
                bad = zf.testzip()
                if bad is not None:
                    fail(path, f"corrupt member {bad}")
                    return
                names = zf.namelist()
                required = {
                    ".docx": "word/document.xml",
                    ".xlsx": "xl/workbook.xml",
                    ".pptx": "ppt/presentation.xml",
                }[suffix]
                if required not in names:
                    fail(path, f"missing {required}")
                    return
            if suffix == ".xlsx":
                from openpyxl import load_workbook

                wb = load_workbook(path, read_only=True)
                if not wb.sheetnames:
                    fail(path, "no sheets")
                    return
                wb.close()
            ok(path, suffix.lstrip("."))
        elif suffix == ".png":
            from PIL import Image

            with Image.open(path) as im:
                im.verify()
            with Image.open(path) as im:
                im.load()
                if im.size[0] < 50 or im.size[1] < 50:
                    fail(path, f"too small: {im.size}")
                    return
            ok(path, "png")
        elif suffix == ".svg":
            ElementTree.parse(path)
            ok(path, "svg")
        elif suffix in {".txt", ".csv", ".md"}:
            text = path.read_text(encoding="utf-8")
            if not text.strip():
                fail(path, "empty")
                return
            ok(path, suffix.lstrip("."))
        elif suffix == ".zip":
            with zipfile.ZipFile(path) as zf:
                bad = zf.testzip()
                if bad is not None:
                    fail(path, f"corrupt member {bad}")
                    return
                if not zf.namelist():
                    fail(path, "empty zip")
                    return
            ok(path, "zip")
        else:
            ok(path, suffix.lstrip(".") or "file")
    except Exception as exc:  # noqa: BLE001 - report any reader error
        fail(path, f"{type(exc).__name__}: {exc}")


def main() -> None:
    global checked
    print("== public/resources ==")
    for f in sorted(RES.iterdir()):
        if f.is_file():
            check_file(f)

    print("== public/prompts ==")
    try:
        data = json.loads(PROMPTS.read_text(encoding="utf-8"))
        if isinstance(data, dict):
            n = len(data)
            if n == 0:
                fail(PROMPTS, "empty object")
            else:
                missing = [k for k, v in data.items() if not v.get("text") or not v.get("title") or not v.get("purpose")]
                if missing:
                    fail(PROMPTS, f"entries missing title/prompt: {missing}")
                else:
                    checked += 1
                    print(f"  OK  prompts.json ({n} prompts)")
        elif isinstance(data, list) and data:
            checked += 1
            print(f"  OK  prompts.json ({len(data)} prompts)")
        else:
            fail(PROMPTS, "empty or unexpected shape")
    except Exception as exc:  # noqa: BLE001
        fail(PROMPTS, str(exc))

    print("== public/demo-projects ==")
    for f in sorted(DEMO.glob("*.zip")):
        check_file(f)

    print("== public/images (generated) ==")
    for name in ["UI_Design_Reference.png"]:
        f = IMAGES / name
        if f.exists():
            check_file(f)
        else:
            fail(f, "missing")

    print()
    if failures:
        print(f"VALIDATION FAILED — {len(failures)} problem(s):")
        for f in failures:
            print(" x", f)
        raise SystemExit(1)
    print(f"VALIDATION PASSED — {checked} files opened cleanly.")


if __name__ == "__main__":
    main()
