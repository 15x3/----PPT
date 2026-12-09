<template>
  <div class="gr-dash" :class="{ 'is-active': isActive }" :data-stage="stage">
    <header class="d-head">
      <h2 class="d-title"><span class="gr-task-no">任务六</span> · 强化学习训练<span class="gr-task-dot">.</span></h2>
      <div class="d-live"><i />训练回放 · 实测日志</div>
    </header>

    <div class="d-stats">
      <div
        v-for="s in stats"
        :key="s.k"
        class="d-stat"
        :class="{ lit: stage >= 1 }"
      >
        <div class="k">{{ s.k }}</div>
        <div class="v">
          {{ s.v }}
          <em v-if="s.arrow">{{ s.arrow }}</em>
        </div>
        <div class="l">{{ s.label }}</div>
      </div>
    </div>

    <p class="d-note">越障成功率、跌倒率与平地速度为占位，赛前替换为实测值</p>

    <div class="d-main">
      <section class="d-scene" :class="{ lit: stage >= 2 }">
        <div class="d-panel-head">
          <span>仿真画面 / 平地与门槛</span>
          <b>SIM</b>
        </div>

        <div class="d-tiles">
          <div v-for="(t, i) in tiles" :key="t.name" class="d-tile">
            <div class="d-tile-cap">
              <b>{{ String(i + 1).padStart(2, '0') }}</b>
              <span>{{ t.name }}</span>
            </div>
            <svg class="d-tile-svg" viewBox="0 0 205 66" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <pattern id="chk" width="10" height="10" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#182025" />
                  <rect width="5" height="5" fill="#20272d" />
                  <rect x="5" y="5" width="5" height="5" fill="#20272d" />
                </pattern>
              </defs>
              <rect width="205" height="66" fill="url(#chk)" opacity="0.55" />
              <polygon points="0,58 205,50 205,66 0,66" fill="#1a2228" />
              <polygon
                v-if="t.gate"
                :points="`${t.gx},56 ${t.gx + 28},54 ${t.gx + 34},66 ${t.gx - 4},66`"
                fill="#d8b43a"
                opacity="0.9"
              />
              <svg class="tile-dog" x="20" y="0" width="150" height="66" viewBox="10 8 170 92" overflow="visible">
                <g class="tile-dog-body">
                  <path class="part" d="M50 38 Q50 30 60 30 L112 30 Q120 30 124 35 L124 48 Q124 54 116 54 L60 54 Q50 54 50 46 Z"/>
                  <path class="part" d="M116 36 L126 28 L134 32 L126 44 Z"/>
                  <path class="part" d="M126 27 L142 23 L150 29 L148 39 L132 42 Z"/>
                  <rect class="part" x="144" y="29" width="10" height="6" rx="2"/>
                  <path class="part" d="M130 23 L132 15 L138 21 Z"/>
                  <path d="M50 40 Q38 34 32 24" fill="none" stroke="#94a1aa" stroke-width="4" stroke-linecap="round"/>
                  <circle cx="61" cy="45" r="3" fill="#414d55" stroke="#94a1aa" stroke-width="1"/>
                  <circle cx="110" cy="45" r="3" fill="#414d55" stroke="#94a1aa" stroke-width="1"/>
                  <circle cx="140" cy="30" r="1.8" fill="#ff5a1f" stroke="none"/>
                  <g class="leg l1"><path d="M62 52 L56 72 L60 90"/><path class="foot" d="M54 92 L64 92"/></g>
                  <g class="leg l2"><path d="M76 52 L74 72 L78 90"/><path class="foot" d="M72 92 L82 92"/></g>
                  <g class="leg l3"><path d="M110 52 L114 72 L108 90"/><path class="foot" d="M102 92 L112 92"/></g>
                  <g class="leg l4"><path d="M122 52 L126 72 L120 90"/><path class="foot" d="M114 92 L124 92"/></g>
                </g>
              </svg>
            </svg>
          </div>
        </div>
      </section>

      <section class="d-charts" :class="{ lit: stage >= 3 }">
        <div class="d-panel-head">
          <span>训练曲线 / 最近 20 个已完成回合滑动平均</span>
          <span class="d-legend">
            <i class="a" />平地
            <i class="b" />门槛
          </span>
        </div>

        <div class="d-chart-grid">
          <figure
            v-for="(c, i) in charts"
            :key="c.title"
            class="d-chart"
            :class="{ lit: stage >= 3 + i, key: c.key }"
          >
            <figcaption>
              <span>{{ c.title }}</span>
              <em>{{ c.val ? `${c.val} · ${c.unit}` : c.unit }}</em>
            </figcaption>
            <svg viewBox="0 0 250 72" preserveAspectRatio="none" aria-hidden="true">
              <g class="grid">
                <path d="M8 6H242 M8 20.5H242 M8 35H242 M8 49.5H242" />
                <path d="M8 3V64H242" />
              </g>
              <path class="curve" :d="c.path" />
              <path v-if="c.path2" class="curve alt" :d="c.path2" />
            </svg>
          </figure>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { onSlideEnter, useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
const stage = ref(0)
let timers: number[] = []

const stats = [
  { k: 'STEPS', v: '100 万', label: '累计训练步数' },
  { k: 'SUCCESS', v: 'XX%', arrow: '▲', label: '最近越障成功率' },
  { k: 'FALL', v: 'X%', arrow: '▼', label: '最近跌倒率' },
  { k: 'EPISODES', v: '20', label: '已统计回合（滑动窗口）' },
]

const tiles = [
  { name: '平地', gate: false, gx: 0 },
  { name: '门槛', gate: true, gx: 158 },
]

// plot box inside the 250x72 viewBox
const X0 = 8
const W = 234
const Y0 = 64
const H = 58
const P = (pts: number[][]) =>
  pts
    .map(([nx, ny], i) => `${i ? 'L' : 'M'}${(X0 + nx * W).toFixed(1)} ${(Y0 - ny * H).toFixed(1)}`)
    .join(' ')

const charts = [
  {
    title: '越障成功率',
    unit: '%',
    key: true,
    path: P([[0, 0.05], [0.1, 0.05], [0.2, 0.12], [0.3, 0.25], [0.4, 0.3], [0.5, 0.45], [0.6, 0.52], [0.7, 0.62], [0.8, 0.68], [0.9, 0.8], [1, 0.84]]),
  },
  {
    title: '平均前进速度',
    unit: 'm/s',
    val: '平地 X.X',
    path: P([[0, 0.25], [0.15, 0.45], [0.3, 0.55], [0.45, 0.62], [0.6, 0.7], [0.75, 0.76], [0.9, 0.8], [1, 0.84]]),
    path2: P([[0, 0.1], [0.15, 0.25], [0.3, 0.34], [0.45, 0.42], [0.6, 0.48], [0.75, 0.54], [0.9, 0.58], [1, 0.62]]),
  },
  {
    title: '回合总回报',
    unit: 'RETURN',
    path: P([[0, 0.08], [0.15, 0.2], [0.3, 0.3], [0.45, 0.42], [0.6, 0.55], [0.75, 0.66], [0.9, 0.74], [1, 0.8]]),
    path2: P([[0, 0.04], [0.15, 0.12], [0.3, 0.2], [0.45, 0.3], [0.6, 0.38], [0.75, 0.46], [0.9, 0.52], [1, 0.58]]),
  },
  {
    title: '跌倒率',
    unit: '%',
    path: P([[0, 0.12], [0.1, 0.12], [0.2, 0.2], [0.25, 0.12], [0.35, 0.12], [0.4, 0.16], [0.45, 0.12], [0.55, 0.12], [0.6, 0.2], [0.65, 0.12], [0.75, 0.12], [0.8, 0.16], [0.85, 0.12], [1, 0.12]]),
  },
]

const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function clearTimers() {
  timers.forEach(t => window.clearTimeout(t))
  timers = []
}

function run() {
  clearTimers()
  if (REDUCE) {
    stage.value = 6
    return
  }
  stage.value = 0
  const steps = [500, 1000, 1500, 2000, 2500, 3000]
  steps.forEach((ms, i) => {
    timers.push(window.setTimeout(() => { stage.value = i + 1 }, ms))
  })
}

onSlideEnter(() => run())
onBeforeUnmount(clearTimers)
</script>

<style scoped>
.gr-dash {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 14px 56px 12px;
  overflow: hidden;
}

/* ---------- head ---------- */
.d-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.d-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.d-live {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 3px;
  font: 500 0.78rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.d-live i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px rgba(255, 90, 31, 0.7);
}

/* ---------- stats: the headline numbers ---------- */
.d-note {
  flex: none;
  margin: 6px 0 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
}
.d-stats {
  flex: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--line);
  background: #171e22;
}
.d-stat {
  padding: 9px 14px 10px;
  border-right: 1px solid var(--line);
  opacity: 0.4;
  transition: opacity 0.3s ease;
}
.d-stat:last-child { border-right: 0; }
.d-stat.lit { opacity: 1; }
.d-stat .k {
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.d-stat .v {
  margin-top: 6px;
  font: 700 1.9rem/1.14 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
  white-space: nowrap;
}
.d-stat .v em {
  margin-left: 6px;
  font: 700 0.9rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
  vertical-align: 6px;
}
.d-stat .l {
  margin-top: 5px;
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- main ---------- */
.d-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 0.8fr 1.6fr;
  gap: 12px;
}
.d-scene,
.d-charts {
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
  background: #161c21;
  padding: 6px 8px 8px;
  opacity: 0.4;
  transition: opacity 0.3s ease;
}
.d-scene.lit,
.d-charts.lit { opacity: 1; }

.d-panel-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--line);
}
.d-panel-head span {
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.d-panel-head b {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.d-legend {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 500 0.78rem/1.2 var(--font-body) !important;
  color: var(--fg-dim) !important;
}
.d-legend i {
  width: 16px;
  height: 0;
  border-top: 2px solid #cfd6da;
}
.d-legend i.b {
  margin-left: 8px;
  border-top: 2px dashed var(--accent);
}

/* ---------- sim tiles ---------- */
.d-tiles {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
  padding-top: 6px;
}
.d-tile {
  position: relative;
  min-height: 0;
  border: 1px solid #323e47;
  background: #171f24;
  overflow: hidden;
}
.d-tile-cap {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 3px 7px;
  background: rgba(8, 10, 12, 0.82);
}
.d-tile-cap b {
  font: 700 0.65rem/1 var(--font-mono);
  color: var(--accent);
}
.d-tile-cap span {
  font: 600 0.78rem/1.1 var(--font-body);
  color: var(--fg);
}
.d-tile-svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: #c9d2d8;
  stroke: #c9d2d8;
  stroke-width: 1.1;
}
.tile-dog .part {
  fill: #2b3740;
  stroke: #94a1aa;
  stroke-width: 1.5;
  stroke-linejoin: round;
}
.tile-dog .leg {
  fill: none;
  stroke: #9aa6ad;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-box: view-box;
}
.tile-dog .foot { stroke-width: 4; }
.tile-dog .l1 { transform-origin: 62px 52px; animation: tile-swing 1.1s ease-in-out infinite; }
.tile-dog .l2 { transform-origin: 76px 52px; animation: tile-swing 1.1s ease-in-out infinite; animation-delay: -0.55s; }
.tile-dog .l3 { transform-origin: 110px 52px; animation: tile-swing 1.1s ease-in-out infinite; animation-delay: -0.55s; }
.tile-dog .l4 { transform-origin: 122px 52px; animation: tile-swing 1.1s ease-in-out infinite; }
.tile-dog-body { animation: tile-bob 1.1s ease-in-out infinite; }
@keyframes tile-swing {
  0%, 100% { transform: rotate(-13deg); }
  50% { transform: rotate(13deg); }
}
@keyframes tile-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-2.4px); }
}

/* ---------- charts ---------- */
.d-chart-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 6px;
  padding-top: 6px;
}
.d-chart {
  position: relative;
  margin: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 4px 7px 3px;
  border: 1px solid #2d373d;
  background: #161f23;
  opacity: 0.4;
  transition: opacity 0.3s ease, border-color 0.3s ease;
}
.d-chart.lit { opacity: 1; }
.d-chart.key {
  border-color: rgba(255, 90, 31, 0.55);
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.07), transparent 60%);
}
.d-chart figcaption {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  font: 600 0.78rem/1.15 var(--font-body);
  color: var(--fg);
}
.d-chart.key figcaption span { color: var(--accent); }
.d-chart figcaption em {
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  color: #616d75;
}
.d-chart svg {
  display: block;
  flex: 1;
  min-height: 0;
  width: 100%;
  margin-top: 2px;
}
.d-chart .grid path {
  fill: none;
  stroke: #253036;
  stroke-width: 0.8;
  vector-effect: non-scaling-stroke;
}
.d-chart .curve {
  fill: none;
  stroke: #cfd6da;
  stroke-width: 1.4;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
.d-chart.key .curve { stroke: var(--accent); stroke-width: 1.8; }
.d-chart .curve.alt {
  stroke: var(--accent);
  stroke-dasharray: 3 2;
}

@media print {
  .d-stat, .d-scene, .d-charts, .d-chart { opacity: 1 !important; }
}
</style>
