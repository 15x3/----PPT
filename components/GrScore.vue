<template>
  <div class="gr-score" :class="{ 'is-active': isActive }">
    <header class="gr-sc-head">
      <div>
        <div class="gr-eyebrow">QUANTIFIED RESULTS / 量化成绩</div>
        <h1 class="gr-sc-title">项目落地成绩单</h1>
      </div>
      <div class="gr-sc-meta">
        <span>08 METRICS</span>
        <span>2 × 4 / 仿真 + 实机</span>
      </div>
    </header>

    <div class="gr-sc-grid">
      <div
        v-for="(m, i) in metrics"
        :key="m.label"
        class="gr-sc-cell"
        :style="{ '--i': i }"
        :aria-label="`${m.value}${m.unit} ${m.label} ${m.note}`"
      >
        <div class="gr-sc-num" aria-hidden="true">
          <span class="gr-sc-final">{{ fmt(m.value, m.dec) }}</span>
          <span class="gr-sc-live">{{ values[i] }}</span>
          <em>{{ m.unit }}</em>
        </div>
        <div class="gr-sc-label">{{ m.label }}</div>
        <div class="gr-sc-note">{{ m.note }}</div>
      </div>
    </div>

    <p class="gr-sc-foot">
      <i />注：带示例标记的数值为展演占位，赛前请替换为实测数据
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const metrics = [
  { value: 92.6, dec: 1, unit: '%', label: 'mAP@0.5', note: '火焰检测精度' },
  { value: 1.8, dec: 1, unit: '秒', label: '全链路告警', note: '火焰出现到看板提示' },
  { value: 100, dec: 0, unit: '万步', label: '仿真训练', note: '累计强化学习规模' },
  { value: 2, dec: 0, unit: '公里+', label: '实机巡测', note: '真实地面累计里程' },
  { value: 20, dec: 0, unit: '次', label: '火焰告警演练', note: '全流程演练次数' },
  { value: 100, dec: 0, unit: '%', label: '演练成功率', note: '告警与返航全部通过' },
  { value: 3000, dec: 0, unit: '+ 张', label: '采集标注图像', note: '火焰数据集规模' },
  { value: 10, dec: 0, unit: '+ 份', label: '技术文档', note: '可复用交付物' },
]

const fmt = (v: number, dec: number) =>
  dec > 0 ? v.toFixed(dec) : String(Math.round(v))

const values = ref<string[]>(metrics.map(m => fmt(m.value, m.dec)))

let raf = 0
let startAt = 0
let snapTimer: ReturnType<typeof setTimeout> | null = null
const DURATION = 950
const STAGGER = 65

function snap() {
  cancelAnimationFrame(raf)
  if (snapTimer) {
    clearTimeout(snapTimer)
    snapTimer = null
  }
  values.value = metrics.map(m => fmt(m.value, m.dec))
}

function tick(now: number) {
  if (!startAt) startAt = now
  const elapsed = now - startAt
  let running = false

  values.value = metrics.map((m, i) => {
    const p = Math.min(1, Math.max(0, (elapsed - i * STAGGER) / DURATION))
    if (p < 1) running = true
    const eased = 1 - Math.pow(1 - p, 3)
    return fmt(m.value * eased, m.dec)
  })

  if (running) raf = requestAnimationFrame(tick)
}

function play() {
  cancelAnimationFrame(raf)
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    snap()
    return
  }
  values.value = metrics.map(m => fmt(0, m.dec))
  startAt = 0
  raf = requestAnimationFrame(tick)
  // rAF can be throttled in background tabs; guarantee the final figures anyway
  snapTimer = setTimeout(snap, DURATION + STAGGER * metrics.length + 250)
}

const beforePrint = () => snap()

if (typeof window !== 'undefined') {
  window.addEventListener('beforeprint', beforePrint)
}

watch(isActive, (on) => (on ? play() : snap()), { immediate: true })

onUnmounted(() => {
  cancelAnimationFrame(raf)
  if (typeof window !== 'undefined') {
    window.removeEventListener('beforeprint', beforePrint)
  }
})
</script>

<style scoped>
.gr-score {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px 56px 16px;
}

/* ---------- head ---------- */
.gr-sc-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.gr-sc-title {
  margin: 6px 0 0;
  font: 700 2rem/1.04 var(--font-display);
  letter-spacing: -0.04em;
}
.gr-sc-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  padding-bottom: 2px;
  font: 500 0.65rem/1.4 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  text-align: right;
}
.gr-sc-meta span:last-child {
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}
.gr-sc-meta span:first-child {
  color: var(--accent);
}

/* ---------- 2 × 4 matrix ---------- */
.gr-sc-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);
  margin-top: 13px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.gr-sc-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 4px 20px;
  overflow: hidden;
}
.gr-sc-cell:not(:nth-child(4n + 1)) {
  border-left: 1px solid var(--line);
}
.gr-sc-cell:nth-child(n + 5) {
  border-top: 1px solid var(--line);
}

.gr-sc-num {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font: 700 3.1rem/0.94 var(--font-mono);
  letter-spacing: -0.055em;
  font-variant-numeric: tabular-nums;
  color: var(--fg);
}
.gr-sc-num em {
  font-style: normal;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--accent);
  transform: translateY(-2px);
}
/* the live value only exists while the slide is on screen;
   the static value keeps thumbnails / print / export at the final number */
.gr-sc-live {
  display: none;
}
.gr-score.is-active .gr-sc-final {
  display: none;
}
.gr-score.is-active .gr-sc-live {
  display: inline;
}
.gr-sc-label {
  margin-top: 11px;
  font: 700 1.02rem/1.14 var(--font-display);
  letter-spacing: -0.015em;
}
.gr-sc-note {
  margin-top: 4px;
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- foot ---------- */
.gr-sc-foot {
  flex: none;
  display: flex;
  align-items: center;
  margin: 9px 0 0;
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-sc-foot i {
  flex: none;
  width: 5px;
  height: 5px;
  margin-right: 9px;
  background: var(--accent);
}

/* ---------- entrance ---------- */
.gr-score.is-active .gr-sc-cell {
  animation: gr-sc-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(70ms + var(--i) * 45ms);
}
@keyframes gr-sc-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .gr-score.is-active .gr-sc-cell {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-score.is-active .gr-sc-final {
    display: inline !important;
  }
  .gr-score.is-active .gr-sc-live {
    display: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-score.is-active .gr-sc-cell {
    animation: none !important;
  }
}
</style>
