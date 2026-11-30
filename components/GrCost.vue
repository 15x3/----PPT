<template>
  <section class="gr-cost" :class="{ 'is-active': isActive }">
    <header class="gr-cost-head">
      <div>
        <div class="gr-eyebrow">COST MODEL / FIELD ECONOMICS</div>
        <h1 class="gr-cost-title">一笔测算<span>.</span></h1>
      </div>
      <p class="gr-cost-sub">中型园区 · 四足智能巡检替代人工夜间两轮巡检</p>
    </header>

    <div class="gr-cost-main">
      <div class="gr-cost-derive">
        <div class="gr-cost-derive-label">DERIVATION / 三步推导</div>
        <div
          v-for="(step, i) in steps"
          :key="step.title"
          class="gr-cost-step-wrap"
        >
          <div class="gr-cost-step" :style="{ '--d': `${120 + i * 300}ms` }">
            <span class="gr-cost-step-no">0{{ i + 1 }}</span>
            <div class="gr-cost-step-copy">
              <span class="gr-cost-step-kicker">{{ step.kicker }}</span>
              <h2>{{ step.title }}</h2>
              <p>{{ step.desc }}</p>
            </div>
          </div>
          <div
            v-if="i < steps.length - 1"
            class="gr-cost-connector"
            :style="{ '--d': `${280 + i * 300}ms` }"
          >
            <span class="gr-cost-connector-line" aria-hidden="true" />
            <span>{{ connectors[i] }}</span>
          </div>
        </div>
      </div>

      <div class="gr-cost-figure">
        <div class="gr-cost-figure-head">
          <span>年节省</span>
          <span>ANNUAL SAVING</span>
        </div>
        <div class="gr-cost-number" aria-label="每年节省 12 万元">{{ display }}</div>
        <div class="gr-cost-unit"><b>万元</b><i>/</i><b>年</b></div>
        <div class="gr-cost-rule" aria-hidden="true" />
        <p class="gr-cost-figure-copy">
          中型园区以四足智能巡检<br>
          替代人工夜间两轮巡检的年节省
        </p>
        <span class="gr-cost-model">MODEL / 12W PER YEAR</span>
      </div>

      <aside class="gr-cost-policy">
        <div class="gr-cost-policy-label">POLICY / 国务院安委会</div>
        <span class="gr-cost-quote-mark" aria-hidden="true">“</span>
        <blockquote>
          机械化换人<br>
          自动化减人
        </blockquote>
        <div class="gr-cost-policy-rule" aria-hidden="true" />
        <p class="gr-cost-policy-source">《安全生产治本攻坚三年行动方案》</p>
        <p class="gr-cost-policy-note">今年正是这项三年行动的收官之年</p>
        <span class="gr-cost-policy-code">POLICY REFERENCE / 03-YEAR ACTION</span>
      </aside>
    </div>

    <footer class="gr-cost-conclusion">
      <span class="gr-cost-conclusion-tag">结论 / CONCLUSION</span>
      <strong>政策牵引 + 成本可行，项目落地有了双重支撑</strong>
      <span class="gr-cost-conclusion-meta">12W / YEAR</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { onSlideEnter, useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const steps = [
  {
    kicker: 'CURRENT / 现状',
    title: '人工夜巡 2 轮 / 夜',
    desc: '× 全年人力成本',
  },
  {
    kicker: 'SHIFT / 替代',
    title: '四足智能巡检替代',
    desc: '机器狗承担夜间巡检',
  },
  {
    kicker: 'RESULT / 结果',
    title: '年节省 12 万元',
    desc: '中型园区口径 / 年度差额',
  },
]

const connectors = ['REPLACE', 'NET SAVING']

const REDUCE = typeof matchMedia !== 'undefined'
  && matchMedia('(prefers-reduced-motion: reduce)').matches

const count = ref(12)
const display = computed(() => String(count.value).padStart(2, '0'))

let raf = 0
let timer: ReturnType<typeof setTimeout> | null = null

function stop() {
  cancelAnimationFrame(raf)
  raf = 0
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function start() {
  stop()

  if (REDUCE) {
    count.value = 12
    return
  }

  count.value = 0
  timer = setTimeout(() => {
    timer = null
    const startedAt = performance.now()
    const duration = 900

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      count.value = Math.round(eased * 12)

      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
      else {
        count.value = 12
        raf = 0
      }
    }

    raf = requestAnimationFrame(tick)
  }, 360)
}

onSlideEnter(() => start())
onBeforeUnmount(() => stop())
</script>

<style scoped>
.gr-cost {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 17px;
}

.gr-cost-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-cost-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-size: 2.08rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.gr-cost-title span { color: var(--accent); }
.gr-cost-sub {
  margin: 0 0 3px;
  max-width: 470px;
  font: 500 0.64rem/1.5 var(--font-mono);
  letter-spacing: 0.08em;
  text-align: right;
  color: var(--fg-dim);
}

.gr-cost-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.02fr 0.86fr 0.98fr;
  gap: 24px;
  padding-top: 12px;
}

.gr-cost-derive {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.gr-cost-derive-label {
  margin-bottom: 10px;
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}
.gr-cost-step-wrap { min-width: 0; }
.gr-cost-step {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 8px;
  padding: 10px 0 10px 12px;
  border-left: 2px solid #3b464d;
}
.gr-cost-step-no {
  padding-top: 3px;
  font: 700 0.62rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--accent);
}
.gr-cost-step-kicker {
  display: block;
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-cost-step h2 {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.02em;
}
.gr-cost-step p {
  margin: 3px 0 0;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
}

.gr-cost-connector {
  height: 25px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding-left: 17px;
  opacity: 0;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: rgba(255, 90, 31, 0.72);
}
.gr-cost-connector-line {
  position: relative;
  width: 18px;
  height: 1px;
  background: #56636b;
}
.gr-cost-connector-line::after {
  content: '';
  position: absolute;
  right: 0;
  top: -3px;
  width: 6px;
  height: 6px;
  border-top: 1px solid var(--accent);
  border-right: 1px solid var(--accent);
  transform: rotate(45deg);
}

.gr-cost-figure {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-left: 24px;
  border-left: 1px solid var(--line);
}
.gr-cost-figure-head {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-cost-figure-head span:first-child { color: var(--accent); }
.gr-cost-number {
  min-width: 2ch;
  margin-top: 2px;
  font-family: var(--font-display);
  font-size: 10.2rem;
  font-weight: 700;
  line-height: 0.82;
  letter-spacing: -0.1em;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  text-shadow: 5px 5px 0 #2a1008;
}
.gr-cost-unit {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: 5px;
  font-family: var(--font-display);
}
.gr-cost-unit b {
  font-size: 1.24rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-cost-unit i {
  font-style: normal;
  font-size: 0.88rem;
  color: var(--accent);
}
.gr-cost-rule {
  width: 66px;
  height: 3px;
  margin: 13px 0 11px;
  background: var(--accent);
}
.gr-cost-figure-copy {
  margin: 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg-dim);
}
.gr-cost-model {
  margin-top: 12px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.15em;
  color: rgba(238, 241, 242, 0.35);
}

.gr-cost-policy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 22px;
  border-left: 3px solid var(--accent);
}
.gr-cost-policy-label {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-cost-quote-mark {
  height: 44px;
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 4.4rem;
  font-weight: 700;
  line-height: 0.95;
  color: rgba(255, 90, 31, 0.48);
}
.gr-cost-policy blockquote {
  margin: 8px 0 0;
  font-family: var(--font-display);
  font-size: 1.62rem;
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
}
.gr-cost-policy-rule {
  width: 48px;
  height: 3px;
  margin: 14px 0 12px;
  background: #46525b;
}
.gr-cost-policy-source {
  margin: 0;
  font: 600 0.82rem/1.55 var(--font-body);
  color: var(--fg);
}
.gr-cost-policy-note {
  margin: 7px 0 0;
  font: 500 0.78rem/1.5 var(--font-body);
  color: var(--fg-dim);
}
.gr-cost-policy-code {
  margin-top: 15px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.13em;
  color: rgba(238, 241, 242, 0.32);
}

.gr-cost-conclusion {
  flex: none;
  min-height: 42px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  margin-top: 12px;
  padding: 6px 0 6px 14px;
  border-top: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.gr-cost-conclusion-tag {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-cost-conclusion strong {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-cost-conclusion-meta {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-cost.is-active .gr-cost-step {
  animation: gr-cost-step-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: var(--d);
}
.gr-cost.is-active .gr-cost-connector {
  animation: gr-cost-connector-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: var(--d);
}
.gr-cost.is-active .gr-cost-figure {
  animation: gr-cost-figure-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 220ms;
}
.gr-cost.is-active .gr-cost-policy {
  animation: gr-cost-policy-in 0.48s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 660ms;
}
.gr-cost.is-active .gr-cost-conclusion {
  animation: gr-cost-conclusion-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 900ms;
}

@keyframes gr-cost-step-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-cost-connector-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-cost-figure-in {
  from { opacity: 0; clip-path: inset(0 0 100% 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes gr-cost-policy-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-cost-conclusion-in {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-cost.is-active .gr-cost-step,
  .gr-cost.is-active .gr-cost-connector,
  .gr-cost.is-active .gr-cost-figure,
  .gr-cost.is-active .gr-cost-policy,
  .gr-cost.is-active .gr-cost-conclusion {
    animation: none !important;
  }
  .gr-cost-connector { opacity: 1; }
}

@media print {
  .gr-cost.is-active .gr-cost-step,
  .gr-cost.is-active .gr-cost-connector,
  .gr-cost.is-active .gr-cost-figure,
  .gr-cost.is-active .gr-cost-policy,
  .gr-cost.is-active .gr-cost-conclusion {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
