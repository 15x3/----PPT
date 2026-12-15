<template>
  <div class="gr-dash" :class="{ 'is-active': isActive }">
    <header class="d-head">
      <h2 class="d-title"><span class="gr-task-no">任务六</span> · 强化学习训练<span class="gr-task-dot">.</span></h2>
      <div class="d-meta">
        <span>训练曲线 · 横轴为累计训练步数，纵轴为指标值 · 最近 20 个已完成回合滑动平均</span>
      </div>
    </header>

    <div class="d-body">

      <div class="d-charts">
        <figure
          v-for="(c, i) in charts"
          :key="c.title"
          class="d-chart"
          :style="{ '--i': i }"
        >
          <figcaption>
            <span>{{ c.title }}</span>
            <em>{{ c.unit }}</em>
          </figcaption>
          <div class="d-svg-wrap">
            <svg viewBox="0 0 250 92" preserveAspectRatio="none" aria-hidden="true">
              <g class="grid">
                <path d="M10 12H244 M10 38H244 M10 64H244" />
                <path d="M10 10V80H244" />
              </g>
              <path class="curve" :d="c.path" />
              <path v-if="c.path2" class="curve alt" :d="c.path2" />
            </svg>
            <span class="d-axis max">{{ c.max }}</span>
            <span class="d-axis min">{{ c.min }}</span>
          </div>
          <div class="d-x" aria-hidden="true">
            <span>0</span>
            <span>50k</span>
            <span>100k</span>
            <span>150k</span>
          </div>
          <div class="d-xlab">步数</div>
        </figure>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const W = 250
const H = 92
const L = 10
const T = 10
const B = 12
const R = 6
const map = (x: number, y: number): [number, number] => [
  L + x * (W - L - R),
  H - B - y * (H - T - B),
]
const P = (pts: number[][]) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${map(x, y).map(n => n.toFixed(1)).join(' ')}`).join(' ')

// 归一化到 0..1 的 y 值，形状取自真实训练曲线的走势
const rise = [[0, 0], [0.18, 0], [0.3, 0.06], [0.42, 0.12], [0.5, 0.2], [0.56, 0.34], [0.62, 0.5], [0.68, 0.64], [0.72, 0.58], [0.78, 0.46], [0.84, 0.37], [0.9, 0.35], [0.96, 0.38], [1, 0.37]]
const flatV = [[0, 0.12], [0.1, 0.16], [0.2, 0.3], [0.3, 0.46], [0.4, 0.58], [0.5, 0.66], [0.6, 0.72], [0.7, 0.78], [0.8, 0.84], [0.9, 0.89], [1, 0.92]]
const stepV = [[0, 0.16], [0.1, 0.2], [0.2, 0.32], [0.3, 0.46], [0.4, 0.56], [0.5, 0.64], [0.6, 0.7], [0.7, 0.74], [0.8, 0.78], [0.9, 0.82], [1, 0.86]]
const flatR = [[0, 0], [0.1, 0.1], [0.2, 0.25], [0.3, 0.43], [0.4, 0.57], [0.5, 0.66], [0.6, 0.73], [0.7, 0.77], [0.8, 0.82], [0.9, 0.86], [1, 0.93]]
const stepR = [[0, 0], [0.1, 0.07], [0.2, 0.18], [0.3, 0.36], [0.4, 0.5], [0.5, 0.6], [0.6, 0.67], [0.7, 0.71], [0.8, 0.74], [0.9, 0.78], [1, 0.8]]
const fall = [[0, 0.05], [0.18, 0.05], [0.22, 0.3], [0.26, 0.06], [0.4, 0.05], [0.45, 0.26], [0.5, 0.05], [0.62, 0.05], [0.68, 0.24], [0.74, 0.05], [0.82, 0.05], [0.88, 0.2], [0.94, 0.05], [1, 0.05]]

const charts = [
  { title: '越障成功率', unit: '%', max: '100%', min: '0%', path: P(rise) },
  { title: '平均前进速度', unit: 'm/s', max: '0.4', min: '−0.3', path: P(flatV), path2: P(stepV) },
  { title: '回合总回报', unit: 'RETURN', max: '0', min: '−12', path: P(flatR), path2: P(stepR) },
  { title: '跌倒率', unit: '%', max: '10%', min: '0%', path: P(fall) },
]
</script>

<style scoped>
.gr-dash {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 10px 56px 12px;
}

.d-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.d-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-task-no, .gr-task-dot { color: var(--accent); }
.d-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.d-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding-top: 10px;
}

.d-left {
  margin: 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0e1114;
  display: flex;
  align-items: center;
  justify-content: center;
}
.d-left img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.d-charts {
  min-width: 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}
.d-chart {
  margin: 0;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 10px 6px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #12181c;
}
.d-chart figcaption {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.d-chart figcaption span {
  font: 700 0.84rem/1.2 var(--font-display);
  color: var(--fg);
}
.d-chart figcaption em {
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  color: var(--fg-dim);
}

.d-svg-wrap {
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: 4px;
}
.d-svg-wrap svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.grid path {
  fill: none;
  stroke: #2a3238;
  stroke-width: 0.6;
}
.curve {
  fill: none;
  stroke: #ff5a1f;
  stroke-width: 1.4;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.curve.alt {
  stroke: #39d0c3;
  stroke-dasharray: 3 3;
}

.d-axis {
  position: absolute;
  font: 600 0.65rem/1 var(--font-mono);
  color: #6b7880;
  pointer-events: none;
}
.d-axis.max { left: 0; top: 0; }
.d-axis.min { left: 0; bottom: 0; }

.d-x {
  flex: none;
  display: flex;
  justify-content: space-between;
  padding: 2px 4px 0 10px;
  font: 600 0.65rem/1 var(--font-mono);
  color: #6b7880;
}
.d-xlab {
  flex: none;
  padding-top: 3px;
  text-align: center;
  font: 600 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}

.gr-dash.is-active .curve {
  stroke-dasharray: 700;
  stroke-dashoffset: 700;
  animation: dash-draw 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}
.gr-dash.is-active .curve.alt {
  animation-delay: 0.2s;
}
@keyframes dash-draw {
  to { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .curve { animation: none !important; stroke-dashoffset: 0 !important; }
}
</style>
