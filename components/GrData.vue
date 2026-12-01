<template>
  <div class="gr-data" :class="{ 'is-active': isActive }">
    <header class="gr-data-head">
      <div class="gr-data-heading">
        <span class="gr-data-mark" aria-hidden="true" />
        <h1 class="gr-data-title">制造业大国背后的园区火情</h1>
      </div>
      <span class="gr-data-count">04 DATA POINTS / FIELD</span>
    </header>

    <div class="gr-data-body">
      <div class="gr-data-matrix">
      <div
        v-for="(d, i) in items"
        :key="d.label"
        class="gr-data-cell"
        :style="{ '--i': i }"
      >
        <div class="gr-data-top">
          <span class="gr-data-label">{{ d.label }}</span>
          <span class="gr-data-idx">0{{ i + 1 }}</span>
        </div>

        <div class="gr-data-value">
          <b class="gr-data-num">{{ shown[i] }}</b>
          <b class="gr-data-fin">{{ finalOf(d) }}</b>
          <em>{{ d.unit }}</em>
        </div>

        <div class="gr-data-meter" aria-hidden="true">
          <i :style="{ transform: `scaleX(${ratio[i]})` }" />
        </div>

        <p class="gr-data-copy">{{ d.copy }}</p>
      </div>

      <div class="gr-data-source">
        数据来源：国家消防救援局通报
      </div>
    </div>

      <aside class="gr-data-doc">
        <div class="doc-cover">
          <div class="doc-org">国务院办公厅文件</div>
          <div class="doc-rule" />
          <div class="doc-no">国办发〔2026〕6 号</div>
          <h2 class="doc-title">国务院办公厅<br>关于加强基层消防工作的意见</h2>
          <div class="doc-foot">
            <span class="doc-date">2026 年 3 月 3 日</span>
            <span class="doc-org-small">国务院办公厅</span>
          </div>
        </div>
        <div class="gr-data-doc-cap">
          <span>POLICY / 基层消防</span>
          <p>科技赋能：建设火灾风险监测预警网络，推行非现场监管</p>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { onSlideEnter, useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const items = [
  {
    label: '制造业增加值',
    unit: '年',
    value: 15,
    decimals: 0,
    copy: '连续 15 年位居全球第一，占全球比重约 30%，园区厂房体量巨大',
  },
  {
    label: '2025 年较大亡人火灾',
    unit: '起',
    value: 58,
    decimals: 0,
    copy: '全国共发生 58 起，工业园区厂房隐患点位密集',
  },
  {
    label: '初期处置不力',
    unit: '起',
    value: 43,
    decimals: 0,
    copy: '58 起中 43 起存在该问题，发现晚、处置慢，错失黄金窗口',
  },
  {
    label: '延迟报警',
    unit: '%',
    value: 63.8,
    decimals: 1,
    copy: '火灾发生 10 分钟后才报警，灾情上报不及时，辅助决策缺数据',
  },
]

const DURATION = 600
const DELAY = 180
const SCALE = 64 // bar length is 1:1 with the headline number on a 64-unit track

const vals = ref<number[]>(items.map(() => 0))

const shown = computed(() =>
  vals.value.map((v, i) => (items[i].decimals ? v.toFixed(1) : String(Math.round(v)))),
)
const finalOf = (d: (typeof items)[number]) =>
  d.decimals ? d.value.toFixed(d.decimals) : String(d.value)
const ratio = computed(() => vals.value.map(v => Math.min(1, Math.max(0, v / SCALE))))

let raf = 0
let timer = 0

const REDUCE
  = typeof matchMedia !== 'undefined'
  && matchMedia('(prefers-reduced-motion: reduce)').matches

function finish() {
  cancelAnimationFrame(raf)
  vals.value = items.map(d => d.value)
}

function start() {
  cancelAnimationFrame(raf)
  clearTimeout(timer)
  if (REDUCE) {
    finish()
    return
  }
  vals.value = items.map(() => 0)
  const t0 = performance.now() + DELAY

  const tick = () => {
    const t = Math.min(1, Math.max(0, (performance.now() - t0) / DURATION))
    const eased = 1 - (1 - t) ** 3
    vals.value = items.map(d => d.value * eased)
    if (t < 1) raf = requestAnimationFrame(tick)
  }

  raf = requestAnimationFrame(tick)
  // safety net: land on the final numbers even if rAF is throttled (background tab, print)
  timer = window.setTimeout(finish, DELAY + DURATION + 120)
}

onSlideEnter(() => start())
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(timer)
})
</script>

<style scoped>
.gr-data {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 8px;
  overflow: hidden;
}

/* ---------- header ---------- */
.gr-data-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-data-heading {
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
}
.gr-data-mark {
  width: 4px;
  height: 26px;
  flex: none;
  background: var(--accent);
}
.gr-data-title {
  margin: 0;
  font: 700 1.72rem/1.1 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gr-data-count {
  flex: none;
  padding-bottom: 2px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--fg-dim);
}

/* ---------- 2 x 2 matrix (no cards) ---------- */
.gr-data-matrix {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr auto;
  margin-top: 4px;
}
.gr-data-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  padding: 10px 30px 12px 0;
}
.gr-data-cell:nth-child(2n) {
  padding-right: 0;
  padding-left: 30px;
  border-left: 1px solid var(--line);
}
.gr-data-cell:nth-child(n + 3) {
  border-top: 1px solid var(--line);
}

.gr-data-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.gr-data-label {
  font: 600 0.6rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}
.gr-data-idx {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: rgba(238, 241, 242, 0.22);
}

.gr-data-value {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-top: 5px;
  font-family: var(--font-display);
}
.gr-data-value b {
  font: 700 3.5rem/0.95 var(--font-display);
  letter-spacing: -0.055em;
  color: var(--fg);
  font-variant-numeric: tabular-nums;
}
.gr-data-value em {
  font: 700 1rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}
.gr-data-fin {
  display: none;
}

/* bar: length 1:1 with the number, drawn on a ticked 64-unit track */
.gr-data-meter {
  position: relative;
  height: 8px;
  margin-top: 9px;
  border-bottom: 1px solid var(--line);
  background-image: linear-gradient(to right, rgba(238, 241, 242, 0.2) 1px, transparent 1px);
  background-size: 10% 4px;
  background-repeat: repeat-x;
}
.gr-data-meter i {
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
}

.gr-data-copy {
  margin: 9px 0 0;
  max-width: none;
  font: 500 0.78rem/1.5 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- source, inside the matrix at bottom right ---------- */
.gr-data-source {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 5px 0 0;
  border-top: 1px solid var(--line);
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
  text-align: right;
}
.gr-data-source::before {
  content: '';
  width: 14px;
  height: 1px;
  background: var(--accent);
}

/* ---------- body split: data matrix + policy cover ---------- */
.gr-data-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 294px;
}

/* ---------- policy document cover ---------- */
.gr-data-doc {
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: 4px 0 0 24px;
  border-left: 1px solid var(--line);
}

.doc-cover {
  position: relative;
  padding: 18px 16px 14px;
  background: #ece6d7;
  color: #1b1b1b;
  border: 1px solid #cfc6b2;
  box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.5);
}

.doc-org {
  text-align: center;
  font: 700 1.02rem/1.1 var(--font-body);
  letter-spacing: 0.08em;
  color: #b3161f;
}

.doc-rule {
  height: 2px;
  margin: 9px 0 8px;
  background: #b3161f;
}

.doc-no {
  text-align: center;
  font: 500 0.55rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #8a2a2f;
}

.doc-title {
  margin: 24px 0 0;
  text-align: center;
  font: 700 0.92rem/1.6 var(--font-body);
  letter-spacing: 0;
  color: #141414;
}

.doc-foot {
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.doc-date {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #3a3a3a;
}
.doc-org-small {
  font: 700 0.78rem/1.2 var(--font-body);
  letter-spacing: 0.1em;
  color: #b3161f;
}

.gr-data-doc-cap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gr-data-doc-cap span {
  font: 700 0.52rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-data-doc-cap p {
  margin: 0;
  font: 500 0.62rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- entrance ---------- */
.gr-data.is-active .gr-data-title,
.gr-data.is-active .gr-data-count {
  animation: gr-data-fade 0.4s ease both;
}
.gr-data.is-active .gr-data-title { animation-delay: 90ms; }
.gr-data.is-active .gr-data-count { animation-delay: 150ms; }
.gr-data.is-active .gr-data-cell {
  animation: gr-data-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(100ms + var(--i) * 60ms);
}
.gr-data.is-active .gr-data-source {
  animation: gr-data-fade 0.4s ease 480ms both;
}
.gr-data.is-active .doc-cover {
  animation: gr-data-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 300ms both;
}
.gr-data.is-active .gr-data-doc-cap {
  animation: gr-data-fade 0.4s ease 520ms both;
}

@keyframes gr-data-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-data-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ---------- print / reduced motion: completion state ---------- */
@media print {
  .gr-data-title,
  .gr-data-count,
  .gr-data-cell,
  .gr-data-source,
  .doc-cover,
  .gr-data-doc-cap {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-data-num { display: none !important; }
  .gr-data-fin { display: inline !important; }
  .gr-data-meter i { transform: scaleX(1) !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-data-title,
  .gr-data-count,
  .gr-data-cell,
  .gr-data-source,
  .doc-cover,
  .gr-data-doc-cap {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
