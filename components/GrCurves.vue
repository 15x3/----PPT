<template>
  <div ref="root" class="gr-curves" :class="{ 'is-active': isActive }">
    <header class="gr-cvh">
      <div class="gr-cvh-l">
        <div class="gr-eyebrow">TRAINING LOG / 04 CURVES</div>
        <div class="gr-cvh-title">四条曲线读懂训练效果</div>
      </div>
      <div class="gr-cvh-r">
        <span class="badge">REDRAWN</span>
        <span>依据训练日志重绘 · 不标注精确数值</span>
      </div>
    </header>

    <div class="gr-charts">
      <figure v-for="(c, ci) in charts" :key="c.title" class="gr-chart" :style="{ '--i': ci }">
        <figcaption class="gr-chart-head">
          <span class="no">0{{ ci + 1 }}</span>
          <span class="t">{{ c.title }}</span>
          <span class="unit">{{ c.unit }}</span>
        </figcaption>

        <svg class="gr-plot" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="`${c.title}趋势曲线`">
          <line v-for="gy in GRID" :key="gy" class="gr-grid" :x1="X0" :y1="gy" :x2="X1" :y2="gy" />
          <line class="gr-axis" :x1="X0" :y1="Y1" :x2="X1" :y2="Y1" />
          <line class="gr-axis" :x1="X0" :y1="Y0 - 1" :x2="X0" :y2="Y1" />
          <g v-for="(s, si) in c.series" :key="si" class="gr-series">
            <path class="gr-line" :d="s.d" fill="none" :style="{ stroke: s.color }" />
            <circle class="gr-dot" :cx="s.x0" :cy="s.y0" r="2.7" :style="{ fill: s.color }" />
          </g>
        </svg>

        <div class="gr-chart-note">{{ c.note }}</div>
        <span class="gr-chart-src">依据训练日志重绘</span>
      </figure>
    </div>

    <div class="gr-conc">
      <span class="k">READ TOGETHER</span>
      <span class="txt">四条曲线一起读：成功率上升、速度跟上、回报提高、跌倒下降</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { onSlideEnter, useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
const root = ref<HTMLElement | null>(null)

const W = 360
const H = 80
const X0 = 8
const X1 = 352
const Y0 = 8
const Y1 = 70
const GRID = [50, 30]

const px = (x: number) => X0 + x * 3.44
const py = (y: number) => Y1 - y * 0.6

function pathOf(pts: number[][]) {
  const p = pts.map(([x, y]) => [px(x), py(y)] as [number, number])
  let out = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i]
    const p1 = p[i]
    const p2 = p[i + 1]
    const p3 = p[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    out += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return out
}

const series = (pts: number[][], color: string) => ({
  d: pathOf(pts),
  color,
  x0: px(pts[0][0]),
  y0: py(pts[0][1]),
})

const ORANGE = 'var(--accent)'
const GREEN = 'var(--good)'

// shapes traced from the real training log (dashboard screenshot), simplified —
// no axis numbers on purpose: the page states trend, not measured values.
const charts = [
  {
    title: '障碍跨越成功率',
    unit: 'SUCCESS / %',
    note: '整体上升，跨越能力逐步提升',
    series: [series([
      [0, 7], [8, 8], [16, 15], [24, 19], [32, 28], [40, 31],
      [50, 40], [60, 45], [70, 53], [80, 58], [90, 64], [100, 71],
    ], ORANGE)],
  },
  {
    title: '平均前进速度',
    unit: 'SPEED / m·s⁻¹',
    note: '平地接近设定值，整体高于障碍场景',
    series: [
      series([[0, 5], [12, 15], [24, 28], [36, 40], [48, 52], [60, 62], [72, 70], [84, 76], [100, 79]], GREEN),
      series([[0, 4], [12, 12], [24, 22], [36, 31], [48, 39], [60, 47], [72, 51], [80, 46], [88, 49], [100, 44]], ORANGE),
    ],
  },
  {
    title: '回合总回报',
    unit: 'RETURN',
    note: '逐步提高，策略持续优化',
    series: [
      series([[0, 4], [12, 16], [24, 28], [36, 40], [48, 52], [60, 62], [72, 70], [84, 75], [100, 79]], GREEN),
      series([[0, 3], [12, 14], [24, 25], [36, 36], [48, 46], [60, 54], [72, 61], [82, 60], [90, 54], [100, 51]], ORANGE),
    ],
  },
  {
    title: '跌倒率',
    unit: 'FALL / %',
    note: '保持低位，后期接近零',
    series: [series([
      [0, 30], [6, 12], [12, 26], [18, 8], [26, 4], [34, 4],
      [42, 14], [50, 4], [58, 4], [66, 10], [74, 3], [82, 2], [90, 2], [100, 2],
    ], ORANGE)],
  },
]

const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
let raf = 0
let tries = 0

function finish(items: Array<{ path: SVGPathElement, dot: SVGCircleElement }>) {
  for (const it of items) {
    it.path.style.strokeDashoffset = '0'
    const pt = it.path.getPointAtLength(it.path.getTotalLength())
    it.dot.setAttribute('cx', pt.x.toFixed(2))
    it.dot.setAttribute('cy', pt.y.toFixed(2))
    it.dot.style.opacity = '1'
  }
}

function start() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const el = root.value
    if (!el) return
    const groups = Array.from(el.querySelectorAll<SVGGElement>('.gr-series'))
    const items = groups.map((g) => {
      const path = g.querySelector('path') as SVGPathElement | null
      const dot = g.querySelector('circle') as SVGCircleElement | null
      if (!path || !dot) return null
      return { path, dot, len: path.getTotalLength() }
    }).filter((v): v is { path: SVGPathElement, dot: SVGCircleElement, len: number } => !!v)

    // guard against measuring while the slide is still hidden
    if (items.some(i => i.len === 0) && tries < 12) {
      tries++
      setTimeout(start, 60)
      return
    }
    tries = 0

    if (REDUCE) {
      finish(items)
      return
    }

    for (const it of items) {
      it.path.style.strokeDasharray = `${it.len}`
      it.path.style.strokeDashoffset = `${it.len}`
      it.dot.style.opacity = '0'
    }

    const t0 = performance.now()
    const DUR = 900
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / DUR)
      const e = 1 - Math.pow(1 - p, 3)
      for (const it of items) {
        it.path.style.strokeDashoffset = `${(it.len * (1 - e)).toFixed(2)}`
        const pt = it.path.getPointAtLength(it.len * e)
        it.dot.setAttribute('cx', pt.x.toFixed(2))
        it.dot.setAttribute('cy', pt.y.toFixed(2))
        it.dot.style.opacity = '1'
      }
      if (p < 1)
        raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
  })
}

onSlideEnter(() => start())
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.gr-curves {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 14px 56px 10px;
  gap: 10px;
}

/* ---------- header ---------- */
.gr-cvh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-cvh-title {
  margin-top: 5px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
  line-height: 1.05;
  letter-spacing: -0.02em;
}
.gr-cvh-r {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 2px;
  font: 500 0.56rem/1 var(--font-body);
  color: var(--fg-dim);
}
.badge {
  padding: 2px 5px;
  border: 1px solid rgba(255, 90, 31, 0.5);
  color: var(--accent);
  font: 700 0.44rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
}

/* ---------- charts ---------- */
.gr-charts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px 20px;
  flex: 1;
  min-height: 0;
}
.gr-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 6px 13px 8px;
  background: #0b0e10;
  border: 1px solid #1c2328;
  opacity: 0;
}
.gr-curves.is-active .gr-chart {
  animation: gr-chart-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(60ms + var(--i) * 80ms);
}
@keyframes gr-chart-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
.gr-chart-head {
  display: flex;
  align-items: baseline;
  gap: 7px;
  height: 17px;
}
.gr-chart-head .no {
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-chart-head .t {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.78rem;
  color: var(--fg);
}
.gr-chart-head .unit {
  margin-left: auto;
  font: 500 0.42rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #4d585f;
}

.gr-plot {
  display: block;
  width: 100%;
  height: auto;
  margin: 3px 0 2px;
  overflow: visible;
}
.gr-axis {
  stroke: #2f383e;
  stroke-width: 0.8;
}
.gr-grid {
  stroke: #1c2328;
  stroke-width: 0.6;
  stroke-dasharray: 2 5;
}
.gr-line {
  stroke-width: 1.5;
  stroke-linecap: square;
  stroke-linejoin: miter;
}
.gr-dot {
  stroke: #07090a;
  stroke-width: 1;
}

.gr-chart-note {
  margin-top: auto;
  font: 500 0.6rem/1.35 var(--font-body);
  color: #b9c2c8;
}
.gr-chart-src {
  position: absolute;
  right: 13px;
  bottom: 8px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #566168;
}

/* ---------- conclusion ---------- */
.gr-conc {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 12px;
  border-left: 3px solid var(--accent);
  background: #101316;
  border-top: 1px solid var(--line);
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.gr-conc .k {
  font: 700 0.42rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--accent);
}
.gr-conc .txt {
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg);
}

@media (prefers-reduced-motion: reduce) {
  .gr-chart { opacity: 1 !important; animation: none !important; }
}
@media print {
  .gr-chart { opacity: 1 !important; animation: none !important; transform: none !important; }
}
</style>
