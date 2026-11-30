"""Create the export entry: same deck without hash routing (Slidev export needs it)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / "graphic.md").read_text(encoding="utf-8")
(ROOT / "graphic-export.md").write_text(src.replace("routerMode: hash\n", ""), encoding="utf-8")
print("synced graphic-export.md")
