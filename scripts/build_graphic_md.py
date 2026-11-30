"""Assemble graphic.md from the approved 47-page order.

Each entry is a page file; the first slide (cover) lives in the headmatter.
Run after page files exist; missing files are reported and skipped.
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = [
    "01-agenda.md",
    "03-position.md",
    "act1.md",
    "05-system.md",
    "team.md",
    "act2.md",
    "08-data.md",
    "09-pain3.md",
    "10-research.md",
    "11-cost.md",
    "act3.md",
    "02-layers.md",
    "14-sim.md",
    "14b-policy.md",
    "15-edge.md",
    "16-data.md",
    "17-frame.md",
    "act4.md",
    "19-stages.md",
    "20-gantt.md",
    "act5.md",
    "22-network.md",
    "23-urdf.md",
    "24-ik.md",
    "25-limit.md",
    "03-algorithm.md",
    "27-yolo.md",
    "28-dash.md",
    "29-curves.md",
    "30-mujoco.md",
    "31-gait.md",
    "32-board.md",
    "33-sim2real.md",
    "34-stream.md",
    "35-chain.md",
    "act6.md",
    "37-scenario.md",
    "38-loop.md",
    "act7.md",
    "40-outcomes.md",
    "41-score.md",
    "42-answer.md",
    "43-future.md",
    "44-craft.md",
    "45-quote.md",
    "99-end.md",
]

HEAD = """---
theme: slidev-theme-tahta
title: 侦火驰援 · 基于多模态的厂区火灾防控与救灾平台
themeConfig:
  variant: brutalist
  accent: '#FF5A1F'
aspectRatio: 16/9
routerMode: hash
colorSchema: dark
mdc: true
highlighter: shiki
transition: none
layout: gr
chrome: false
---

<GrCover />
"""

COVER_NOTE = ROOT / "notes" / "01.txt"
if COVER_NOTE.exists():
    HEAD += "\n<!--\n" + COVER_NOTE.read_text(encoding="utf-8").strip() + "\n-->\n"

missing = []
blocks = [HEAD]
for page in PAGES:
    if not (ROOT / "pages" / page).exists():
        missing.append(page)
        continue
    blocks.append(f"\n---\nsrc: ./pages/{page}\n---\n")

(ROOT / "graphic.md").write_text("".join(blocks), encoding="utf-8")
print(f"assembled {len(PAGES) - len(missing) + 1} slides")
if missing:
    print("MISSING:", ", ".join(missing))
