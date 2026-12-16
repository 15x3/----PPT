<template>
  <div class="gyl" :class="{ 'is-active': isActive }">
    <p class="gyl-kicker"><i aria-hidden="true" /><b>02</b><span>数据标注与 YOLO 模型训练</span></p>

    <div class="gyl-body">
      <section class="gyl-right" aria-label="工作流程示意">
        <div class="gyl-flow">
          <i class="gyl-rail" aria-hidden="true" />
          <i class="gyl-pulse" :style="{ top: `${(step + 0.5) * (100 / steps.length)}%` }" aria-hidden="true" />
          <div
            v-for="(s, i) in steps"
            :key="s.short"
            class="gyl-node"
            :class="{ on: step === i, done: step > i }"
          >
            <span class="gyl-node-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="gyl-node-body">
              <b>{{ s.short }}</b>
              <em>{{ s.detail }}</em>
            </div>
          </div>
        </div>
      </section>

      <section class="gyd" aria-label="YOLO 模型训练">
        <div class="gyd-head">
          <b>YOLO 模型训练 · 实时指标</b>
          <em>训练中</em>
        </div>

        <div class="gyd-plot">
          <div class="gyd-legend">
            <span><i class="loss" />损失 <b>{{ lossVal }}</b></span>
            <span><i class="map" />mAP50 <b>{{ mapVal }}</b></span>
          </div>
          <svg viewBox="0 0 380 150" preserveAspectRatio="none" aria-hidden="true">
            <g class="grid">
              <path d="M6 16H374" /><path d="M6 43.5H374" /><path d="M6 71H374" /><path d="M6 98.5H374" /><path d="M6 126H374" />
            </g>
            <path class="loss" :d="lossPath" pathLength="100" :style="{ 'stroke-dashoffset': 100 - epoch }" />
            <path class="map" :d="mapPath" pathLength="100" :style="{ 'stroke-dashoffset': 100 - epoch }" />
            <line class="cursor" :x1="cursorX" :x2="cursorX" y1="10" y2="132" />
            <circle class="dot loss" :cx="cursorX" :cy="lossY" r="3.2" />
            <circle class="dot map" :cx="cursorX" :cy="mapY" r="3.2" />
          </svg>
        </div>

        <div class="gyd-x" aria-hidden="true">
          <span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100</span>
        </div>

        <div class="gyd-epoch">
          <span class="k">Epoch</span>
          <b>{{ String(epoch).padStart(3, '0') }}</b>
          <span class="tot">/ 100</span>
          <div class="bar"><i :style="{ width: epoch + '%' }" /></div>
        </div>

        <div class="gyd-foot">
          <span>精确率 <b>{{ prec }}</b></span>
          <span>召回率 <b>{{ recall }}</b></span>
          <em :class="{ on: epoch >= 90 }">best.pt 已保存</em>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const steps = [
  { short: '找图', detail: '打开文件夹，找到火焰图片' },
  { short: '建目录', detail: '新建 dataset，建 images 与 labels' },
  { short: '分数据', detail: '两边各建 train 与 val，图片分好' },
  { short: '标注', detail: '打开标注软件，逐张框选火焰、烟雾' },
  { short: '训练', detail: '标注完成，开始训练' },
  { short: '部署 RDK', detail: '放进 JXG / fire-detect → 迁移上 RDK 开发板' },
]

const step = ref(0)
let timer: number | undefined

function tick() {
  if (!isActive.value) return
  step.value = (step.value + 1) % steps.length
}

/* ---------- training panel: 100 epochs, loss falls, mAP rises ---------- */
const PX0 = 6
const PX1 = 374
const PY0 = 16
const PY1 = 126

const lossPts = [[0, 1], [0.08, 0.84], [0.16, 0.7], [0.25, 0.58], [0.35, 0.47], [0.46, 0.37], [0.58, 0.29], [0.7, 0.24], [0.82, 0.2], [0.92, 0.17], [1, 0.15]]
const mapPts = [[0, 0.06], [0.1, 0.15], [0.2, 0.28], [0.3, 0.44], [0.42, 0.59], [0.55, 0.72], [0.68, 0.83], [0.8, 0.9], [0.9, 0.93], [1, 0.94]]

const cpx = (t: number) => PX0 + t * (PX1 - PX0)
const cpy = (v: number) => PY1 - v * (PY1 - PY0)
const toPath = (pts: number[][]) =>
  pts.map(([t, v], i) => `${i ? 'L' : 'M'}${cpx(t).toFixed(1)} ${cpy(v).toFixed(1)}`).join(' ')
const interp = (pts: number[][], t: number) => {
  if (t <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, v0] = pts[i - 1]
      const [t1, v1] = pts[i]
      return v0 + (v1 - v0) * (t - t0) / (t1 - t0)
    }
  }
  return pts[pts.length - 1][1]
}

const lossPath = toPath(lossPts)
const mapPath = toPath(mapPts)

const epoch = ref(0)
let hold = 0
const p = computed(() => epoch.value / 100)
const cursorX = computed(() => cpx(p.value).toFixed(1))
const lossY = computed(() => cpy(interp(lossPts, p.value)).toFixed(1))
const mapY = computed(() => cpy(interp(mapPts, p.value)).toFixed(1))
const lossVal = computed(() => interp(lossPts, p.value).toFixed(2))
const mapVal = computed(() => interp(mapPts, p.value).toFixed(2))
const prec = computed(() => (0.92 * Math.pow(p.value, 0.6)).toFixed(2))
const recall = computed(() => (0.9 * Math.pow(p.value, 0.65)).toFixed(2))

function trainTick() {
  if (!isActive.value) return
  if (epoch.value >= 100) {
    hold += 1
    if (hold >= 60) { hold = 0; epoch.value = 0 }
    return
  }
  epoch.value += 1
}

let trainTimer: number | undefined

watch(isActive, (on) => { if (on) { step.value = 0; epoch.value = 0; hold = 0 } })
onMounted(() => {
  timer = window.setInterval(tick, 1900)
  trainTimer = window.setInterval(trainTick, 80)
})
onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
  if (trainTimer) window.clearInterval(trainTimer)
})
</script>

<style scoped>
.gyl {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 12px;
}

.gyl-kicker {
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.gyl-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gyl-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gyl-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gyl-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 22px;
  padding-top: 16px;
}


.gyl-right {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #101518;
  padding: 14px 18px;
}

/* ---------- animated workflow ---------- */
.gyl-flow {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-left: 26px;
}
.gyl-rail {
  position: absolute;
  left: 5px;
  top: 8%;
  bottom: 8%;
  width: 2px;
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.15), rgba(255, 90, 31, 0.55), rgba(255, 90, 31, 0.15));
}
.gyl-pulse {
  position: absolute;
  left: 0;
  width: 12px;
  height: 12px;
  margin-top: -6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 14px 4px rgba(255, 90, 31, 0.55);
  transition: top 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gyl-node {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  opacity: 0.5;
  transform: translateX(6px);
  transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.35s ease, background 0.35s ease;
}
.gyl-node.done { opacity: 0.78; transform: none; }
.gyl-node.on {
  opacity: 1;
  transform: none;
  border-color: rgba(255, 90, 31, 0.75);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.16), rgba(255, 90, 31, 0.02) 75%);
}
.gyl-node-no {
  flex: none;
  font: 700 0.84rem/1 var(--font-mono);
  color: var(--accent);
}
.gyl-node-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gyl-node-body b {
  font: 700 0.86rem/1.2 var(--font-display);
  color: var(--fg);
  white-space: nowrap;
}
.gyl-node-body em {
  font: 500 0.78rem/1.28 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gyl-node.on .gyl-node-body em { color: var(--fg); }
</style>

<style scoped>
/* ---------- training panel ---------- */
.gyd {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 12px 16px 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #101518;
}
.gyd-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gyd-head b {
  font: 700 0.86rem/1.2 var(--font-display);
  color: var(--fg);
}
.gyd-head em {
  font: 600 0.78rem/1 var(--font-body);
  font-style: normal;
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}

.gyd-plot {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-top: 8px;
}
.gyd-plot svg {
  flex: 1;
  width: 100%;
  min-height: 0;
  overflow: visible;
}
.gyd-plot .grid path {
  fill: none;
  stroke: #232c32;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.gyd-plot .loss,
.gyd-plot .map {
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 100;
  vector-effect: non-scaling-stroke;
}
.gyd-plot .loss { stroke: var(--accent); }
.gyd-plot .map { stroke: #39d0c3; }
.gyd-plot .cursor {
  stroke: rgba(255, 255, 255, 0.16);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.gyd-plot .dot.loss { fill: var(--accent); }
.gyd-plot .dot.map { fill: #39d0c3; }

.gyd-legend {
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  font: 600 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gyd-legend span { display: inline-flex; align-items: center; gap: 6px; }
.gyd-legend i { width: 10px; height: 2px; }
.gyd-legend i.loss { background: var(--accent); }
.gyd-legend i.map { background: #39d0c3; }
.gyd-legend b {
  font: 700 0.78rem/1 var(--font-mono);
  color: var(--fg);
  min-width: 2.2em;
}

.gyd-x {
  flex: none;
  display: flex;
  justify-content: space-between;
  padding: 2px 2px 0;
  font: 600 0.65rem/1 var(--font-mono);
  color: #6b7880;
}

.gyd-epoch {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-top: 10px;
}
.gyd-epoch .k {
  font: 600 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}
.gyd-epoch b {
  font: 700 1.16rem/1 var(--font-mono);
  color: var(--accent);
  letter-spacing: 0.02em;
}
.gyd-epoch .tot { font: 600 0.65rem/1 var(--font-mono); color: #6b7880; }
.gyd-epoch .bar {
  flex: 1;
  height: 4px;
  margin-left: 6px;
  align-self: center;
  background: #1b242a;
  overflow: hidden;
}
.gyd-epoch .bar i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.5), var(--accent));
  transition: width 0.12s linear;
}

.gyd-foot {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
}
.gyd-foot b {
  margin-left: 4px;
  font: 700 0.84rem/1.2 var(--font-mono);
  color: var(--fg);
}
.gyd-foot em {
  margin-left: auto;
  font: 600 0.78rem/1.2 var(--font-body);
  font-style: normal;
  color: var(--accent);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.gyd-foot em.on { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .gyd-epoch .bar i { transition: none; }
}
</style>
