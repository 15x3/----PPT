"""Collapse a build-style editable PPTX (one slide per click step) to final states.

Slidev's `pptx-editable` export renders every click step as its own slide.
For a 47-page handoff deck we keep only the LAST slide of each page's group,
which is the fully revealed state, and drop the intermediate steps.
"""

from __future__ import annotations

import re
from pathlib import Path

from pptx import Presentation
from pptx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent.parent

# page order as assembled in graphic.md; cover first, then src imports
ORDER = [
    None,  # cover lives in graphic.md
    "01-agenda.md", "03-position.md", "act1.md", "05-system.md", "team.md",
    "act2.md", "08-data.md", "09-pain3.md", "10-research.md", "11-cost.md",
    "act3.md", "02-layers.md", "14-sim.md", "14b-policy.md", "15-edge.md", "16-data.md",
    "17-frame.md", "act4.md", "19-stages.md", "20-gantt.md", "act5.md",
    "22-network.md", "23-urdf.md", "24-ik.md", "25-limit.md", "03-algorithm.md",
    "27-yolo.md", "28-dash.md", "29-curves.md", "30-mujoco.md", "31-gait.md",
    "32-board.md", "33-sim2real.md", "34-stream.md", "35-chain.md", "act6.md",
    "37-scenario.md", "38-loop.md", "act7.md", "40-outcomes.md", "41-score.md",
    "42-answer.md", "43-future.md", "44-craft.md", "45-quote.md", "99-end.md",
]


def page_clicks(path: Path | None) -> int:
    if path is None:
        return 0
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^clicks:\s*(\d+)\s*$", text, re.M)
    return int(m.group(1)) if m else 0


def delete_slide(prs: Presentation, idx: int) -> None:
    sld_id_lst = prs.slides._sldIdLst
    sld_id = sld_id_lst[idx]
    prs.part.drop_rel(sld_id.get(qn("r:id")))
    sld_id_lst.remove(sld_id)


def main() -> None:
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="exports/侦火驰援-editable2.pptx")
    ap.add_argument("--dst", default="exports/侦火驰援-editable-47.pptx")
    args = ap.parse_args()
    src = ROOT / args.src
    dst = ROOT / args.dst
    if not src.exists():
        raise SystemExit(f"missing {src}")

    sizes = []
    for rel in ORDER:
        sizes.append(page_clicks(ROOT / "pages" / rel) + 1 if rel else 1)

    prs = Presentation(str(src))
    total = len(prs.slides)
    if sum(sizes) != total:
        raise SystemExit(f"group sizes sum to {sum(sizes)}, but deck has {total} slides")

    keep = []
    acc = 0
    for size in sizes:
        acc += size
        keep.append(acc - 1)

    drop = [i for i in range(total) if i not in set(keep)]
    for idx in sorted(drop, reverse=True):
        delete_slide(prs, idx)

    prs.save(str(dst))
    print(f"kept {len(keep)} final-state slides -> {dst} (dropped {len(drop)})")


if __name__ == "__main__":
    main()
