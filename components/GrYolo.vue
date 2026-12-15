<template>
  <div class="gr-yolo" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-yh">
      <div class="gr-yh-main">
        <h2 class="gr-yolo-title"><span class="gr-task-no">任务五</span> · 数据标注与 YOLO 模型训练<span class="gr-task-dot">.</span></h2>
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
            <div class="gr-anim">
              <!-- 01 collect: camera captures frames -->
              <svg v-if="i === 0" viewBox="0 0 160 110" aria-hidden="true">
                <g class="ga-cam">
                  <rect x="12" y="22" width="46" height="32" rx="3" />
                  <path d="M30 22 l5 -7 h9 l5 7" />
                  <circle cx="35" cy="38" r="9" />
                  <circle class="ga-shutter" cx="35" cy="38" r="13" />
                </g>
                <g v-for="k in 3" :key="k" class="ga-shot" :style="{ '--s': k - 1 }">
                  <rect :x="66 + (k - 1) * 36" y="16" width="32" height="26" />
                  <path :d="`M${82 + (k - 1) * 36} 21 c5 6 7 10 5 14 c-1 3 -4 5 -7 5 c-4 0 -7 -3 -7 -7 c0 -3 3 -6 5 -9 c1 2 2 3 4 4 c-1 -4 0 -7 0 -7 z`" />
                </g>
                <g class="ga-shot wide" style="--s: 1.5">
                  <rect x="66" y="56" width="68" height="30" />
                  <path class="ga-shot-line" d="M74 78 h52" />
                </g>
              </svg>

              <!-- 02 clean: drop blurry / duplicate / risky frames -->
              <svg v-else-if="i === 1" viewBox="0 0 160 110" aria-hidden="true">
                <g v-for="k in 4" :key="k" class="ga-thumb" :class="{ bad: k === 2 || k === 4 }" :style="{ '--t': k - 1 }">
                  <rect :x="14 + ((k - 1) % 2) * 68" :y="k <= 2 ? 16 : 60" width="58" height="34" />
                  <path class="ga-thumb-frame" :d="`M${20 + ((k - 1) % 2) * 68} ${k <= 2 ? 26 : 70} l12 10 l10 -8 l12 14 l8 -9`" />
                  <path class="ga-thumb-x" :d="`M${(k === 2 || k === 4) ? 14 + ((k - 1) % 2) * 68 : 0} ${k <= 2 ? 16 : 60} l58 34 M${(k === 2 || k === 4) ? 72 + ((k - 1) % 2) * 68 : 0} ${k <= 2 ? 16 : 60} l-58 34`" />
                </g>
              </svg>

              <!-- 03 label: draw a box around the flame -->
              <svg v-else-if="i === 2" viewBox="0 0 160 110" aria-hidden="true">
                <path class="ga-flame" d="M80 22 c14 16 18 26 14 38 c-3 9 -10 15 -18 15 c-10 0 -17 -7 -18 -16 c-1 -12 6 -18 12 -28 c3 6 6 9 10 11 c-3 -11 0 -20 0 -20 z" />
                <rect class="ga-box" x="46" y="12" width="68" height="78" pathLength="100" />
                <g class="ga-chip">
                  <rect x="46" y="2" width="34" height="13" />
                </g>
              </svg>

              <!-- 04 train: loss curve going down -->
              <svg v-else-if="i === 3" viewBox="0 0 160 110" aria-hidden="true">
                <path class="ga-axis" d="M22 12 v80 h118" />
                <path class="ga-curve" d="M30 22 c22 2 24 18 34 30 c12 14 26 22 62 26" pathLength="100" />
                <circle class="ga-dot" r="3.2">
                  <animateMotion dur="3.2s" repeatCount="indefinite"
                    path="M30 22 c22 2 24 18 34 30 c12 14 26 22 62 26" />
                </circle>
              </svg>

              <!-- 05 deploy: board running detection -->
              <svg v-else viewBox="0 0 160 110" aria-hidden="true">
                <g class="ga-board">
                  <rect x="26" y="16" width="108" height="78" rx="3" />
                  <rect class="ga-chip-sq" x="62" y="34" width="36" height="36" rx="2" />
                  <path class="ga-pins" d="M70 16 v-8 M80 16 v-8 M90 16 v-8 M70 94 v8 M80 94 v8 M90 94 v8 M26 40 h-9 M26 52 h-9 M26 64 h-9 M134 40 h9 M134 52 h9 M134 64 h9" />
                </g>
                <rect class="ga-scan-box" x="58" y="30" width="44" height="44" />
                <line class="ga-scan" x1="40" y1="20" x2="40" y2="92" />
              </svg>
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
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const nodes = [
  {
    no: '01', stage: 'COLLECT', name: '采集', end: false,
    desc: '实景实拍采集，合规公开火灾素材，火灾开源数据集',
    icon: ['M3 7h6l2 2h10v10H3z'],
  },
  {
    no: '02', stage: 'CLEAN', name: '清洗', end: false,
    desc: '筛选原始样本，剔除模糊、曝光异常、重复与无效图片，移除版权风险素材',
    icon: ['M4 5h16l-6 7v6l-4 2v-8z'],
  },
  {
    no: '03', stage: 'LABEL', name: '标注', end: false,
    desc: '按目标检测规范框选火焰、烟雾并分类，生成 YOLO 标签，搭建专属火灾检测数据集',
    icon: ['M4 4h16v16H4z', 'M4 9h16', 'M11 4v5'],
  },
  {
    no: '04', stage: 'TRAIN', name: 'YOLO 训练', end: false,
    desc: '轻量化 YOLO 迭代训练，自动提取火情特征，平衡识别精度与推理速度',
    icon: ['M4 19V5', 'M4 19h16', 'M7 15l4-5 3 3 5-7'],
  },
  {
    no: '05', stage: 'DEPLOY', name: '部署 RDK', end: true,
    desc: '最优模型迁移、优化并部署至机器狗 RDK 开发板，实现端侧实时检测',
    icon: ['M7 7h10v10H7z', 'M10 10h4v4h-4z', 'M12 3v4', 'M12 17v4', 'M3 12h4', 'M17 12h4', 'M3 12h4'],
  },
]

// five states, one per stage of the data pipeline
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
  font: 700 1.46rem/1.12 var(--font-display);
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


/* ---------- per-stage mini animation ---------- */
.gr-anim {
  flex: 1 1 auto;
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 0 4px;
}
.gr-anim svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.ga-txt {
  font: 600 11px/1 var(--font-mono);
  letter-spacing: 0.04em;
  fill: var(--fg-dim);
}
.ga-txt.sm { font-size: 10px; }

.ga-folder {
  fill: none;
  stroke: #6d7a84;
  stroke-width: 1.4;
  stroke-linejoin: round;
}
.ga-child .ga-folder { stroke: var(--accent); opacity: 0.85; }
.ga-conn {
  fill: none;
  stroke: #313b43;
  stroke-width: 1.2;
}
.ga-tree-root { opacity: 0.9; }

.ga-child {
  opacity: 0;
  animation: ga-child-in 4.4s infinite;
  animation-delay: calc(0.5s + var(--k) * 0.45s);
}
@keyframes ga-child-in {
  0%, 8% { opacity: 0; transform: translateX(-5px); }
  18%, 82% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}

.ga-flame {
  fill: rgba(255, 90, 31, 0.85);
  filter: drop-shadow(0 0 10px rgba(255, 90, 31, 0.55));
  animation: ga-flicker 1.3s ease-in-out infinite;
}
@keyframes ga-flicker {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04, 0.97); }
}

.ga-box {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.6;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: ga-draw 4.4s infinite;
}
@keyframes ga-draw {
  0% { stroke-dashoffset: 100; }
  30%, 88% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 100; }
}
.ga-chip rect { fill: var(--accent); }
.ga-chip text { fill: #15171a; }
.ga-chip { opacity: 0; animation: ga-chip-in 4.4s infinite; }
@keyframes ga-chip-in {
  0%, 34% { opacity: 0; }
  42%, 88% { opacity: 1; }
  100% { opacity: 0; }
}

.ga-axis {
  fill: none;
  stroke: #3b464e;
  stroke-width: 1.2;
}
.ga-curve {
  fill: none;
  stroke: #c8f135;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: ga-loss 3.2s infinite;
}
@keyframes ga-loss {
  0% { stroke-dashoffset: 100; }
  80%, 100% { stroke-dashoffset: 0; }
}
.ga-dot { fill: #c8f135; }

.ga-board rect {
  fill: none;
  stroke: #56636c;
  stroke-width: 1.4;
}
.ga-board .ga-chip-sq { fill: rgba(255, 90, 31, 0.14); stroke: var(--accent); }
.ga-pins { fill: none; stroke: #4a565f; stroke-width: 1.4; }
.ga-scan-box {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.6;
  opacity: 0;
  animation: ga-hit 3s infinite;
}
@keyframes ga-hit {
  0%, 45% { opacity: 0; }
  55%, 92% { opacity: 1; }
  100% { opacity: 0; }
}
.ga-scan {
  stroke: var(--accent);
  stroke-width: 1.2;
  opacity: 0.75;
  animation: ga-sweep 3s infinite;
}
@keyframes ga-sweep {
  0% { transform: translateX(0); opacity: 0; }
  10% { opacity: 0.8; }
  90% { opacity: 0.8; }
  100% { transform: translateX(84px); opacity: 0; }
}


/* ---------- collect / clean animations ---------- */
.ga-cam rect, .ga-cam path, .ga-cam circle {
  fill: none;
  stroke: #6d7a84;
  stroke-width: 1.4;
}
.ga-cam .ga-shutter {
  stroke: var(--accent);
  opacity: 0;
  animation: ga-shutter 2.4s infinite;
}
@keyframes ga-shutter {
  0%, 55% { opacity: 0; transform: scale(0.85); }
  60% { opacity: 0.9; }
  100% { opacity: 0; transform: scale(1.35); }
}
.ga-shot rect, .ga-shot path {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.3;
  opacity: 0.85;
}
.ga-shot .ga-shot-line { stroke: #4d5a63; }
.ga-shot g, .ga-shot.wide { opacity: 0; animation: ga-shot-in 4s infinite; animation-delay: calc(var(--s) * 0.45s); }
.ga-shot { opacity: 0; animation: ga-shot-in 4s infinite; animation-delay: calc(var(--s) * 0.45s); }
@keyframes ga-shot-in {
  0%, 6% { opacity: 0; transform: translateY(6px); }
  18%, 84% { opacity: 1; transform: none; }
  100% { opacity: 0; }
}

.ga-thumb rect {
  fill: #161d21;
  stroke: #3d474f;
  stroke-width: 1.1;
}
.ga-thumb path {
  fill: none;
  stroke: #66727b;
  stroke-width: 1.1;
}
.ga-thumb .ga-thumb-x { stroke: #ff5a1f; stroke-width: 1.8; opacity: 0; }
.ga-thumb.bad { animation: ga-bad 3.6s infinite; animation-delay: calc(var(--t) * 0.2s); }
.ga-thumb.bad .ga-thumb-x { animation: ga-cross 3.6s infinite; animation-delay: calc(var(--t) * 0.2s); }
@keyframes ga-bad {
  0%, 30% { opacity: 1; }
  45%, 88% { opacity: 0.32; }
  100% { opacity: 1; }
}
@keyframes ga-cross {
  0%, 34% { opacity: 0; }
  48%, 88% { opacity: 1; }
  100% { opacity: 0; }
}

/* ---------- pipeline: 4 equal columns, node + slot stacked ---------- */
.gr-pipe {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 12px;
}
.gr-col {
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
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
  justify-content: space-between;
  padding: 18px 18px 20px;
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
  font: 700 3.1rem/0.9 var(--font-display);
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

.gr-node-main { margin-top: auto; padding-top: 22px; }
.gr-node-icon {
  width: 20px;
  height: 20px;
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
  gap: 6px;
  padding-top: 9px;
  border-top: 1px solid #2d353b;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.24rem;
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
  margin-top: 8px;
  min-height: 2.48rem;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg-dim);
  transition: color 0.28s ease;
}
.gr-node.hot .gr-node-desc { color: #cfd6da; }

.gr-arrow {
  position: absolute;
  top: 50%;
  right: -12px;
  width: 12px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.gr-arrow svg {
  width: 12px;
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
