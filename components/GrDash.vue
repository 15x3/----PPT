<template>
  <div class="gr-dash" :class="{ 'is-active': isActive }" :data-stage="stage">
    <header class="d-head">
      <div class="d-title">PuppyPi PPO <span>/</span> 步态与门槛</div>
      <div class="d-live"><i />训练回放 · 实测日志</div>
    </header>

    <div class="d-stats">
      <div
        v-for="(s, i) in stats"
        :key="s.k"
        class="d-stat"
        :class="{ lit: stage >= 1, cur: stage === 1 }"
      >
        <div class="k">{{ s.k }}</div>
        <div class="v">{{ s.v }}</div>
        <div class="l">{{ s.label }}</div>
        <div class="meter"><i :style="{ width: s.pct }" /></div>
      </div>
    </div>

    <div class="d-main">
      <section class="d-scene" :class="{ cur: stage === 2 }">
        <div class="d-panel-head">
          <span>重算画面 / 08 路 · 权重视觉回放</span>
          <b>SIM</b>
        </div>

        <div class="d-tiles">
          <div v-for="(t, i) in tiles" :key="i" class="d-tile">
            <div class="d-tile-cap">
              <b>{{ String(i + 1).padStart(2, '0') }}</b>
              <span>{{ t.name }}</span>
            </div>
            <svg class="d-tile-svg" viewBox="0 0 240 74" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <pattern id="chk" width="10" height="10" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#0d1114" />
                  <rect width="5" height="5" fill="#151a1e" />
                  <rect x="5" y="5" width="5" height="5" fill="#151a1e" />
                </pattern>
              </defs>
              <rect width="240" height="74" fill="url(#chk)" opacity="0.55" />
              <polygon points="0,62 240,50 240,74 0,74" fill="#0f1417" />
              <polygon
                v-if="t.gate"
                :points="`${t.gx},58 ${t.gx + 34},56 ${t.gx + 40},74 ${t.gx - 4},74`"
                fill="#d8b43a"
                opacity="0.9"
              />
              <svg class="tile-dog" x="34" y="0" width="124" height="74" viewBox="0 0 200 120" overflow="visible">
                <g class="tile-dog-body">
                  <path class="part" d="M50 38 Q50 30 60 30 L112 30 Q120 30 124 35 L124 48 Q124 54 116 54 L60 54 Q50 54 50 46 Z"/>
                  <path class="part" d="M116 36 L126 28 L134 32 L126 44 Z"/>
                  <path class="part" d="M126 27 L142 23 L150 29 L148 39 L132 42 Z"/>
                  <rect class="part" x="144" y="29" width="10" height="6" rx="2"/>
                  <path class="part" d="M130 23 L132 15 L138 21 Z"/>
                  <path d="M50 40 Q38 34 32 24" fill="none" stroke="#8a969e" stroke-width="4" stroke-linecap="round"/>
                  <circle cx="61" cy="45" r="3" fill="#39444b" stroke="#8a969e" stroke-width="1"/>
                  <circle cx="110" cy="45" r="3" fill="#39444b" stroke="#8a969e" stroke-width="1"/>
                  <circle cx="140" cy="30" r="1.8" fill="#ff5a1f" stroke="none"/>
                  <g class="leg l1"><path d="M62 52 L56 72 L60 90"/><path class="foot" d="M54 92 L64 92"/></g>
                  <g class="leg l2"><path d="M76 52 L74 72 L78 90"/><path class="foot" d="M72 92 L82 92"/></g>
                  <g class="leg l3"><path d="M110 52 L114 72 L108 90"/><path class="foot" d="M102 92 L112 92"/></g>
                  <g class="leg l4"><path d="M122 52 L126 72 L120 90"/><path class="foot" d="M114 92 L124 92"/></g>
                </g>
              </svg>
              <circle v-if="t.gate" cx="222" cy="16" r="2" fill="#ff5a1f" />
            </svg>
          </div>
        </div>
      </section>

      <section class="d-charts" :class="{ cur: stage >= 3 }">
        <div class="d-panel-head">
          <span>训练曲线 / 最近 20 个已完成回合滑动平均</span>
          <b>CURVES</b>
        </div>

        <div class="d-chart-grid">
          <figure
            v-for="(c, i) in charts"
            :key="c.title"
            class="d-chart"
            :class="{ lit: stage >= 3 + i, cur: stage === 3 + i }"
          >
            <figcaption>
              <span>{{ c.title }}</span>
              <em>{{ c.unit }}</em>
            </figcaption>
            <svg viewBox="0 0 200 104" aria-hidden="true">
              <g class="grid">
                <path d="M22 12H192 M22 36H192 M22 60H192 M22 84H192" />
                <path d="M22 8V88 H192" />
              </g>
              <path class="curve" :d="c.path" />
              <path v-if="c.path2" class="curve alt" :d="c.path2" />
            </svg>
            <div v-if="c.legend" class="legend">
              <span><i class="a" />平地</span>
              <span><i class="b" />门槛</span>
            </div>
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
  { k: 'STEPS', v: '累计', label: '累计训练步数', pct: '72%' },
  { k: 'SUCCESS', v: '上升', label: '最近越障成功率', pct: '40%' },
  { k: 'FALL', v: '低位', label: '最近跌倒率', pct: '6%' },
  { k: 'EPISODES', v: '20', label: '已统计回合（滑动窗口）', pct: '35%' },
]

const tiles = [
  { name: '门槛', gate: true, gx: 148, dx: 62, dy: 4 },
  { name: '平地', gate: false, gx: 0, dx: 66, dy: 6 },
  { name: '平地', gate: false, gx: 0, dx: 70, dy: 2 },
  { name: '门槛', gate: true, gx: 154, dx: 58, dy: 6 },
  { name: '门槛', gate: true, gx: 142, dx: 66, dy: 4 },
  { name: '门槛', gate: true, gx: 158, dx: 56, dy: 8 },
  { name: '门槛', gate: true, gx: 146, dx: 62, dy: 2 },
  { name: '门槛', gate: true, gx: 152, dx: 64, dy: 6 },
]

const charts = [
  {
    title: '越障成功率',
    unit: '%',
    path: 'M22 84 L40 84 L52 78 L64 66 L76 62 L88 50 L100 44 L112 34 L124 30 L136 22 L148 18 L160 24 L172 16 L184 20',
  },
  {
    title: '平均前进速度',
    unit: 'm/s',
    legend: true,
    path: 'M22 78 L40 60 L58 52 L76 44 L94 38 L112 32 L130 28 L148 24 L166 22 L184 18',
    path2: 'M22 86 L40 74 L58 66 L76 60 L94 54 L112 48 L130 44 L148 40 L166 38 L184 34',
  },
  {
    title: '回合总回报',
    unit: 'RETURN',
    legend: true,
    path: 'M22 92 L40 82 L58 74 L76 64 L94 56 L112 46 L130 38 L148 30 L166 26 L184 20',
    path2: 'M22 96 L40 88 L58 82 L76 74 L94 66 L112 60 L130 52 L148 46 L166 42 L184 36',
  },
  {
    title: '跌倒率',
    unit: '%',
    path: 'M22 90 L40 90 L48 84 L52 90 L72 90 L78 88 L82 90 L100 90 L108 86 L112 90 L136 90 L144 88 L148 90 L166 90 L184 90',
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
  const steps = [900, 2100, 3200, 4100, 5000, 5900]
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
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.d-title {
  font: 700 1.3rem/1.1 var(--font-display);
  letter-spacing: -0.03em;
}
.d-title span {
  margin: 0 0.18em;
  color: var(--accent);
}
.d-live {
  display: flex;
  align-items: center;
  gap: 6px;
  font: 500 0.52rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}
.d-live i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px rgba(255, 90, 31, 0.7);
}

/* ---------- stats ---------- */
.d-stats {
  flex: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--line);
  background: #0b0e10;
}
.d-stat {
  padding: 7px 12px 8px;
  border-right: 1px solid var(--line);
  opacity: 0.42;
  transition: opacity 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}
.d-stat:last-child { border-right: 0; }
.d-stat.lit { opacity: 0.9; }
.d-stat.cur {
  opacity: 1;
  background: #11161a;
  box-shadow: inset 0 -2px 0 var(--accent);
}
.d-stat .k {
  font: 600 0.44rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.d-stat .v {
  margin-top: 2px;
  font: 700 1.32rem/1.05 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.d-stat .l {
  margin-top: 1px;
  font: 500 0.5rem/1.2 var(--font-body);
  color: var(--fg-dim);
}
.d-stat .meter {
  height: 2px;
  margin-top: 5px;
  background: #1b2126;
}
.d-stat .meter i {
  display: block;
  height: 100%;
  background: var(--accent);
  transition: width 0.5s ease;
}

/* ---------- main ---------- */
.d-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.22fr 1fr;
  gap: 10px;
}
.d-scene,
.d-charts {
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
  background: #0a0d0f;
  padding: 6px 8px 8px;
  opacity: 0.45;
  transition: opacity 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.d-scene.cur,
.d-charts.cur {
  opacity: 1;
  border-color: rgba(255, 90, 31, 0.55);
  box-shadow: 0 0 0 1px rgba(255, 90, 31, 0.15) inset;
}
.d-scene:not(.cur),
.d-charts:not(.cur) { opacity: 0.72; }

.d-panel-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--line);
}
.d-panel-head span {
  font: 600 0.48rem/1.2 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}
.d-panel-head b {
  font: 700 0.4rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}

/* ---------- tiles ---------- */
.d-tiles {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 5px;
  padding-top: 6px;
}
.d-tile {
  position: relative;
  min-height: 0;
  border: 1px solid #2a343b;
  background: #0c1013;
  overflow: hidden;
}
.d-tile-cap {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: baseline;
  gap: 5px;
  padding: 2px 5px;
  background: rgba(8, 10, 12, 0.78);
  font: 500 0.4rem/1 var(--font-mono);
  color: var(--fg-dim);
}
.d-tile-cap b { color: var(--accent); font-weight: 700; }
.d-tile-svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: #c9d2d8;
  stroke: #c9d2d8;
  stroke-width: 1.1;
}
.tile-dog .part {
  fill: #232d34;
  stroke: #8a969e;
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
  padding: 4px 6px 2px;
  border: 1px solid #242c31;
  background: #0b0f11;
  opacity: 0.5;
  transition: opacity 0.3s ease, border-color 0.3s ease;
}
.d-chart.lit { opacity: 0.9; }
.d-chart.cur {
  opacity: 1;
  border-color: rgba(255, 90, 31, 0.65);
  box-shadow: 0 0 0 1px rgba(255, 90, 31, 0.14) inset;
}
.d-chart figcaption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  font: 600 0.46rem/1.1 var(--font-mono);
  color: var(--fg-dim);
}
.d-chart figcaption em {
  font-style: normal;
  color: #59646b;
}
.d-chart svg {
  display: block;
  width: 100%;
  height: calc(100% - 14px);
  padding-top: 2px;
}
.d-chart .grid path {
  fill: none;
  stroke: #1c2429;
  stroke-width: 0.8;
}
.d-chart .curve {
  fill: none;
  stroke: #cfd6da;
  stroke-width: 1.3;
  stroke-linejoin: round;
}
.d-chart .curve.alt {
  stroke: var(--accent);
  stroke-dasharray: 3 2;
}
.d-chart .legend {
  position: absolute;
  right: 6px;
  bottom: 1px;
  display: flex;
  gap: 7px;
  font: 500 0.36rem/1 var(--font-mono);
  color: #59646b;
}
.d-chart .legend span { display: inline-flex; align-items: center; gap: 3px; }
.d-chart .legend i { width: 7px; height: 2px; background: #cfd6da; }
.d-chart .legend i.b { background: var(--accent); }

@media print {
  .d-stat, .d-scene, .d-charts, .d-chart { opacity: 1 !important; }
}
</style>
