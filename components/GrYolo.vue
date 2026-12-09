<template>
  <div class="gr-yolo" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-yh">
      <div class="gr-yh-main">
        <h2 class="gr-yolo-title"><span class="gr-task-no">任务五</span> · 火焰数据集与训练<span class="gr-task-dot">.</span></h2>
      </div>
      <div class="gr-yh-note">
        <span class="tag">TASK 05</span>
        <span>标准目录 + 单一类别「火」，模型文件留存，待部署 RDK</span>
      </div>
    </header>

    <div class="gr-pipe">
      <div v-for="(n, i) in nodes" :key="n.no" class="gr-col" :style="{ '--i': i }">
        <div class="gr-node-wrap">
          <div class="gr-node" :class="{ hot: isHot(i), past: i < active, end: n.end }">
            <div class="gr-node-top">
              <span class="gr-node-no">{{ n.no }}</span>
              <span class="gr-node-stage">{{ n.stage }}</span>
            </div>
            <div class="gr-node-main">
              <div class="gr-node-name">
                <svg class="gr-node-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path v-for="d in n.icon" :key="d" :d="d" />
                </svg>
                {{ n.name }}
              </div>
              <div class="gr-node-desc">{{ n.desc }}</div>
            </div>
          </div>
          <div v-if="i < nodes.length - 1" class="gr-arrow" :class="{ on: i < active || (active === 2 && i === 2) }" aria-hidden="true">
            <svg viewBox="0 0 34 8"><path d="M0 4H26" /><path d="M22 1l5 3-5 3" /></svg>
          </div>
        </div>
        <GrSlot
          :label="n.slot"
          note="赛前替换为实测截图"
          kicker="SCREENSHOT"
          ratio="16 / 9"
        />
      </div>
    </div>

    <div class="gr-src">
      <span class="gr-src-k">DATA SOURCE / 数据来源</span>
      <ol class="gr-src-flow">
        <li class="bad">网上图片 · 来源不明</li>
        <li>实地采集图片与视频</li>
        <li>清理模糊与重复</li>
        <li class="good">专用数据集</li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const nodes = [
  {
    no: '01', stage: 'DATASET', name: '建目录', desc: 'images / labels 下分 train 与 val', end: false,
    slot: '截图位 · 数据集目录',
    icon: ['M3 7h6l2 2h10v10H3z'],
  },
  {
    no: '02', stage: 'LABEL', name: '做标注', desc: '框选火焰，生成 classes.txt 与 txt 坐标', end: false,
    slot: '截图位 · 标注结果',
    icon: ['M4 4h16v16H4z', 'M4 9h16', 'M11 4v5'],
  },
  {
    no: '03', stage: 'TRAIN', name: '跑训练', desc: '产出模型文件', end: false,
    slot: '截图位 · 训练日志',
    icon: ['M4 19V5', 'M4 19h16', 'M7 15l4-5 3 3 5-7'],
  },
  {
    no: '04', stage: 'DEPLOY', name: 'RDK 开发板', desc: '模型文件留存待部署', end: true,
    slot: '截图位 · RDK 运行识别',
    icon: ['M7 7h10v10H7z', 'M10 10h4v4h-4z', 'M12 3v4', 'M12 17v4', 'M3 12h4', 'M17 12h4'],
  },
]

// three states: draw the tree → label it → ship the weights
const isHot = (i: number) => i === props.active
</script>

<style scoped>
/* 980 × 551 canvas, chrome on → 417px content band.
   padding 18 + header 49.3 + gap 14 + pipeline 325.7 + padding 10 = 417.
   Each of the 4 columns is 200.5 wide: node 202.9 + gap 10 + 16/9 slot 112.8. */
.gr-yolo {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 18px 56px 10px;
  gap: 14px;
}

/* ---------- header ---------- */
.gr-yh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-yh-main { min-width: 0; }
.gr-yolo-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.gr-yh-note {
  display: flex;
  align-items: flex-start;
  flex: none;
  gap: 10px;
  max-width: 342px;
  padding-bottom: 3px;
  font: 500 0.78rem/1.55 var(--font-body);
  color: var(--fg-dim);
  text-align: right;
}
.gr-yh-note .tag {
  flex: none;
  padding: 3px 6px;
  border: 1px solid var(--line);
  font: 700 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg);
}

/* ---------- dataset source strip ---------- */
.gr-src {
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.gr-src-k {
  flex: none;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-src-flow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}
.gr-src-flow li {
  position: relative;
  padding: 6px 11px;
  border: 1px solid var(--line);
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gr-src-flow li + li::before {
  content: '→';
  position: absolute;
  left: -12px;
  top: 50%;
  transform: translateY(-50%);
  font: 700 0.78rem/1 var(--font-mono);
  color: var(--fg-dim);
}
.gr-src-flow li.bad {
  border-color: rgba(255, 77, 28, 0.5);
  color: var(--bad);
}
.gr-src-flow li.good {
  border-color: var(--accent);
  color: var(--accent);
  font-weight: 700;
}

/* ---------- pipeline: 4 equal columns, node + slot stacked ---------- */
.gr-pipe {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 22px;
}
.gr-col {
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.gr-yolo .gr-col > :deep(.gr-slot) {
  flex: 0 0 auto;
  /* lift the label/note stack clear of the absolute "待补素材" tag */
  padding-bottom: 1.6rem;
}
.gr-yolo .gr-col :deep(.gr-slot-label) { padding: 0 0.1rem; }

.gr-node-wrap {
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  display: flex;
}

.gr-node {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 14px 15px 15px;
  background: var(--ink-2);
  border: 1px solid var(--line);
  transition: border-color 0.28s ease, background 0.28s ease, box-shadow 0.28s ease;
}
.gr-node::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: -1px;
  height: 3px;
  background: var(--line);
  transition: background 0.28s ease;
}
.gr-node.hot {
  background: #281d16;
  border-color: rgba(255, 90, 31, 0.55);
  box-shadow: 7px 7px 0 rgba(255, 90, 31, 0.13);
}
.gr-node.hot::before { background: var(--accent); }
.gr-node.past::before { background: #783a24; }
.gr-node.end { background: #181c21; }
.gr-node.end.hot { background: #281d16; }

.gr-node-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gr-node-no {
  font: 700 2.35rem/0.92 var(--font-display);
  letter-spacing: -0.04em;
  color: #414c54;
  transition: color 0.28s ease;
}
.gr-node.hot .gr-node-no { color: var(--accent); }
.gr-node-stage {
  margin-left: auto;
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #616d76;
}
.gr-node.hot .gr-node-stage { color: rgba(255, 154, 118, 0.85); }

.gr-node-main { margin-top: 20px; }
.gr-node-icon {
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.4;
  stroke-linejoin: round;
  opacity: 0.8;
}
.gr-node-name {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-top: 9px;
  border-top: 1px solid #2d353b;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.08rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--fg);
  transition: border-color 0.28s ease;
}
.gr-node.hot .gr-node-name {
  color: var(--accent);
  border-top-color: rgba(255, 90, 31, 0.55);
}
.gr-node.past .gr-node-name {
  color: #939ea5;
  border-top-color: #414c54;
}
.gr-node-desc {
  margin-top: 6px;
  min-height: 2.48rem;
  font: 500 0.8rem/1.55 var(--font-body);
  color: var(--fg-dim);
  transition: color 0.28s ease;
}
.gr-node.hot .gr-node-desc { color: #cfd6da; }

.gr-arrow {
  position: absolute;
  top: 50%;
  right: -22px;
  width: 22px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.gr-arrow svg {
  width: 22px;
  height: 5px;
  overflow: visible;
  fill: none;
  stroke: #414c54;
  stroke-width: 1;
  transition: stroke 0.28s ease;
}
.gr-arrow.on svg { stroke: var(--accent); }

/* ---------- entrance ---------- */
.gr-yolo.is-active .gr-col {
  animation: gr-col-in 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(120ms + var(--i) * 85ms);
}
@keyframes gr-col-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-col { animation: none !important; opacity: 1 !important; transform: none !important; }
}
@media print {
  .gr-col { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
