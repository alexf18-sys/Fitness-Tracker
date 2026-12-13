#!/usr/bin/env python3
"""Build index.html from src/.

src/app.html is the page with two kinds of placeholders:
  /*@exercises@*/        replaced by src/exercises.txt (the exercise database)
  {{art/NAME.jpg}}       replaced by the base64 of src/art/NAME.jpg
The published artifact is one self-contained file, so everything is inlined.

  python3 build.py           write index.html
  python3 build.py --check   exit 1 if index.html is out of date
"""
import base64, pathlib, re, sys
root = pathlib.Path(__file__).parent
src = root / "src"

def build():
    html = (src / "app.html").read_text(encoding="utf-8")
    html = html.replace("/*@exercises@*/", (src / "exercises.txt").read_text(encoding="utf-8").rstrip("\n"), 1)
    return re.sub(r"\{\{art/([\w.-]+)\}\}", lambda m: base64.b64encode((src / "art" / m.group(1)).read_bytes()).decode(), html)

out = build()
if "--check" in sys.argv:
    same = (root / "index.html").read_text(encoding="utf-8") == out
    print("index.html is up to date" if same else "index.html is out of date: run python3 build.py")
    sys.exit(0 if same else 1)
(root / "index.html").write_text(out, encoding="utf-8")
print(f"wrote index.html ({len(out.encode()) // 1024} KB)")
