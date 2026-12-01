<template>
  <div class="gr-yolo" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-yh">
      <div class="gr-yh-main">
        <div class="gr-eyebrow">DATA PIPELINE / 04 NODES</div>
        <div class="gr-yh-title">任务五 <span class="sep">/</span> 火焰数据集与模型训练</div>
      </div>
      <div class="gr-yh-note">
        <span class="tag">TASK 05</span>
        <span>标准目录 + 单一类别「火」，模型文件备用部署 RDK</span>
      </div>
    </header>

    <div class="gr-pipe">
      <template v-for="(n, i) in nodes" :key="n.no">
        <div class="gr-node" :class="{ hot: isHot(i), past: i < active, end: n.end }">
          <div class="gr-node-top">
            <span class="gr-node-no">{{ n.no }}</span>
            <span class="gr-node-stage">{{ n.stage }}</span>
          </div>
          <div class="gr-node-name">
            <svg class="gr-node-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path v-for="d in n.icon" :key="d" :d="d" />
            </svg>
            {{ n.name }}
          </div>
          <div class="gr-node-desc">{{ n.desc }}</div>
        </div>
        <div v-if="i < nodes.length - 1" class="gr-arrow" :class="{ on: i < active || (active === 2 && i === 2) }" aria-hidden="true">
          <svg viewBox="0 0 34 8"><path d="M0 4H26" /><path d="M22 1l5 3-5 3" /></svg>
        </div>
      </template>
    </div>

    <div class="gr-notes">
      <div class="gr-notes-label">
        <div class="gr-notes-t">训练要点</div>
        <div class="gr-notes-en">TRAINING NOTES</div>
      </div>
      <ul class="gr-notes-list">
        <li v-for="(p, i) in points" :key="p" :style="{ '--i': i }">
          <i class="mk" />
          <span>{{ p }}</span>
        </li>
      </ul>
    </div>

    <div class="gr-footline">
      <span>DIR <b>images / labels</b></span>
      <span>SPLIT <b>train · val</b></span>
      <span>CLASS <b>「火」</b></span>
      <span>BOARD <b>RDK</b></span>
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
    icon: ['M3 7h6l2 2h10v10H3z'],
  },
  {
    no: '02', stage: 'LABEL', name: '做标注', desc: '框选火焰，生成 classes.txt 与 txt 坐标', end: false,
    icon: ['M4 4h16v16H4z', 'M4 9h16', 'M11 4v5'],
  },
  {
    no: '03', stage: 'TRAIN', name: '跑训练', desc: '产出模型文件', end: false,
    icon: ['M4 19V5', 'M4 19h16', 'M7 15l4-5 3 3 5-7'],
  },
  {
    no: '04', stage: 'DEPLOY', name: 'RDK 开发板', desc: '模型文件备用部署', end: true,
    icon: ['M7 7h10v10H7z', 'M10 10h4v4h-4z', 'M12 3v4', 'M12 17v4', 'M3 12h4', 'M17 12h4'],
  },
]

const points = [
  '收集各场景火焰图片，保证识别泛化',
  'val 验证集实时验证效果、防止过拟合',
  '每一张标注图对应一个 txt 坐标文件',
  '检测流回传看板，触发火情告警',
]

// three states: draw the tree → label it → ship the weights
const isHot = (i: number) => i === props.active
</script>

<style scoped>
.gr-yolo {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 16px 56px 10px;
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
.gr-yh-title {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.56rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.gr-yh-title .sep { color: var(--accent); padding: 0 2px; }
.gr-yh-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  max-width: 342px;
  padding-bottom: 3px;
  font: 500 0.6rem/1.55 var(--font-body);
  color: var(--fg-dim);
  text-align: right;
}
.gr-yh-note .tag {
  flex: none;
  padding: 2px 5px;
  border: 1px solid var(--line);
  font: 700 0.48rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg);
}

/* ---------- pipeline ---------- */
.gr-pipe {
  display: grid;
  grid-template-columns: 1fr 32px 1fr 32px 1fr 32px 0.94fr;
  align-items: stretch;
  height: 172px;
}

.gr-node {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 12px 14px 14px;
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
  background: #17110d;
  border-color: rgba(255, 90, 31, 0.55);
  box-shadow: 7px 7px 0 rgba(255, 90, 31, 0.13);
}
.gr-node.hot::before { background: var(--accent); }
.gr-node.past::before { background: #6a3320; }
.gr-node.end { background: #0b0d0f; }
.gr-node.end.hot { background: #17110d; }

.gr-node-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gr-node-no {
  font: 700 2.05rem/0.92 var(--font-display);
  letter-spacing: -0.04em;
  color: #39434a;
  transition: color 0.28s ease;
}
.gr-node.hot .gr-node-no { color: var(--accent); }
.gr-node-stage {
  margin-left: auto;
  font: 600 0.46rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #59646c;
}
.gr-node.hot .gr-node-stage { color: rgba(255, 154, 118, 0.85); }

.gr-node-icon {
  width: 17px;
  height: 17px;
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
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px solid #242a2f;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.02rem;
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
  border-top-color: #39434a;
}
.gr-node-desc {
  margin-top: 6px;
  font: 500 0.63rem/1.55 var(--font-body);
  color: var(--fg-dim);
  transition: color 0.28s ease;
}
.gr-node.hot .gr-node-desc { color: #cfd6da; }

.gr-arrow {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 86px;
}
.gr-arrow svg {
  width: 30px;
  height: 8px;
  overflow: visible;
  fill: none;
  stroke: #39434a;
  stroke-width: 1;
  transition: stroke 0.28s ease;
}
.gr-arrow.on svg { stroke: var(--accent); }

/* ---------- notes ---------- */
.gr-notes {
  display: grid;
  grid-template-columns: 88px 1fr;
  align-content: center;
  gap: 18px;
  align-items: start;
  flex: 1;
  min-height: 0;
  padding-top: 2px;
}
.gr-notes-t {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.86rem;
  padding-left: 8px;
  border-left: 2px solid var(--accent);
}
.gr-notes-en {
  margin-top: 4px;
  padding-left: 8px;
  font: 600 0.44rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #59646c;
}
.gr-notes-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.gr-notes-list li {
  display: grid;
  grid-template-columns: 7px 1fr;
  gap: 8px;
  align-items: start;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 500 0.66rem/1.55 var(--font-body);
  color: #aeb7bd;
  opacity: 0;
}
.gr-yolo.is-active .gr-notes-list li {
  animation: gr-note-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(420ms + var(--i) * 90ms);
}
@keyframes gr-note-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
.gr-notes-list .mk {
  width: 6px;
  height: 6px;
  margin-top: 4px;
  background: var(--accent);
}

/* ---------- bottom telemetry ---------- */
.gr-footline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 7px;
  border-top: 1px solid var(--line);
  font: 500 0.47rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #59646c;
  text-transform: uppercase;
  white-space: nowrap;
}
.gr-footline b { color: var(--fg-dim); font-weight: 700; }

@media (prefers-reduced-motion: reduce) {
  .gr-notes-list li { opacity: 1 !important; animation: none !important; }
}
@media print {
  .gr-notes-list li { opacity: 1 !important; animation: none !important; transform: none !important; }
}
</style>
