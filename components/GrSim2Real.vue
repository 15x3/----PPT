<template>
  <div
    class="gr-sim"
    :class="{ 'is-active': isActive }"
    :data-active="active"
  >
    <header class="gr-sim-head">
      <div>
        <div class="gr-eyebrow">TASK 09 / SIM2REAL</div>
        <h2 class="gr-sim-title">任务九 · Sim to Real 实机测试与修正<span>.</span></h2>
      </div>
      <div class="gr-sim-spec">
        <span>FEEDBACK PARAMS</span>
        <strong>零位 / 增益 / 摩擦 / 限位</strong>
      </div>
    </header>

    <section class="gr-sim-metrics" aria-label="五项功能量测">
      <article
        v-for="(m, i) in metrics"
        :key="m.cn"
        class="gr-metric"
        :style="{ '--i': i }"
      >
        <div class="gr-metric-top">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" aria-hidden="true">
            <template v-if="m.icon === 'stand'">
              <rect x="12.5" y="3.5" width="7" height="7" />
              <path d="M16 10.5V19M16 19l-5 8M16 19l5 8M7 27h18" />
              <path d="M9 13h3M20 13h3" opacity=".45" />
            </template>
            <template v-else-if="m.icon === 'squat'">
              <rect x="5" y="7" width="7" height="6" />
              <path d="M12 10h7v6l7 6M19 16h7M7 27h18M9 17v10M23 22v5" />
              <path d="M5 20h4" opacity=".45" />
            </template>
            <template v-else-if="m.icon === 'forward'">
              <path d="M9 4v24" stroke-dasharray="2 3" opacity=".45" />
              <rect x="12" y="5" width="6" height="6" />
              <path d="M15 11l6 16M21 27h6M24 7h5m-2.5-2.5L29 7l-2.5 2.5" />
            </template>
            <template v-else-if="m.icon === 'back'">
              <path d="M23 4v24" stroke-dasharray="2 3" opacity=".45" />
              <rect x="14" y="5" width="6" height="6" />
              <path d="M17 11l-6 16M11 27H5M8 7H3m2.5-2.5L3 7l2.5 2.5" />
            </template>
            <template v-else>
              <path d="M4 26h24" stroke-dasharray="2 3" opacity=".45" />
              <path d="M6 22l7-5M14 22l7-5M21 15l6-4" />
              <path d="M4 10h8m-3-3-3 3 3 3" opacity=".6" />
            </template>
          </svg>
          <span class="gr-metric-no">M0{{ i + 1 }}</span>
        </div>
        <h3 class="gr-metric-name">{{ m.cn }}</h3>
        <p class="gr-metric-desc">{{ m.desc }}</p>
        <span class="gr-metric-tick" />
      </article>
    </section>

    <section class="gr-loop">
      <div class="gr-loop-head">
        <div class="gr-loop-title">修正闭环</div>
        <div class="gr-loop-note">SIM VERIFY / MEASURE / WRITE BACK</div>
      </div>

      <div class="gr-steps">
        <div
          v-for="(s, i) in steps"
          :key="s.cn"
          class="gr-step"
          :class="{ on: active >= i + 1, 'next-on': active >= i + 2 }"
        >
          <span class="gr-step-no">0{{ i + 1 }}</span>
          <div class="gr-step-body">
            <div class="gr-step-cn">{{ s.cn }}</div>
            <div class="gr-step-desc">{{ s.desc }}</div>
          </div>
          <span class="gr-step-led" />
        </div>
      </div>

      <div class="gr-return">
        <svg viewBox="0 0 868 30" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="gr-sim-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#ff5a1f" />
            </marker>
          </defs>
          <path class="gr-return-base" d="M733 0 V18 H135 V2" />
          <path
            class="gr-return-flow"
            :class="{ on: active >= 4 }"
            d="M733 0 V18 H135 V2"
            marker-end="url(#gr-sim-arrow)"
          />
        </svg>
        <span class="gr-return-label" :class="{ on: active >= 4 }">闭环 / LOOP</span>
      </div>
    </section>

    <footer class="gr-sim-foot">
      <b>SIM2REAL</b>
      <i />
      <span>仿真验证 — 实机测量 — 参数回填，修正闭环正式跑通</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })

interface Metric {
  cn: string
  desc: string
  icon: string
}

interface Step {
  cn: string
  desc: string
}

const metrics: Metric[] = [
  { cn: '站立', desc: '机身水平 / 静态抖动', icon: 'stand' },
  { cn: '蹲下', desc: '关节行程余量', icon: 'squat' },
  { cn: '前倾', desc: '重心纵向控制', icon: 'forward' },
  { cn: '后仰', desc: '俯仰平滑 / 四足离地', icon: 'back' },
  { cn: '行走', desc: '直线度与滑步量', icon: 'walk' },
]

const steps: Step[] = [
  { cn: '仿真验证', desc: '步态在 MuJoCo 中通过' },
  { cn: '实机测量', desc: '五项功能量到实数' },
  { cn: '参数回填', desc: '零位 / 增益 / 摩擦 / 限位' },
]

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-sim {
  position: relative;
  display: grid;
  grid-template-rows: 54px 120px minmax(0, 1fr) 26px;
  gap: 10px;
  height: 100%;
  padding: 18px 56px 12px;
}

/* ---------- head ---------- */
.gr-sim-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 8px;
}
.gr-sim-title {
  margin: 3px 0 0;
  font: 700 1.95rem/1 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-sim-title span { color: var(--accent); }
.gr-sim-spec {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  padding-bottom: 2px;
  white-space: nowrap;
}
.gr-sim-spec span {
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
}
.gr-sim-spec strong {
  font: 700 0.72rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg);
}

/* ---------- five measurements ---------- */
.gr-sim-metrics {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  border: 1px solid var(--line);
  background: #0b0e10;
  overflow: hidden;
}
.gr-sim-metrics::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  width: 1px;
  background: rgba(255, 90, 31, 0.65);
  opacity: 0;
  pointer-events: none;
}
.gr-sim.is-active .gr-sim-metrics::after {
  animation: gr-scan 1.15s cubic-bezier(0.2, 0.8, 0.2, 1) 220ms both;
}
@keyframes gr-scan {
  0% { opacity: 0; transform: translateX(0); }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { opacity: 0; transform: translateX(867px); }
}

.gr-metric {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 12px 13px 10px;
  border-right: 1px solid var(--line);
  min-width: 0;
}
.gr-metric:last-child { border-right: 0; }
.gr-sim.is-active .gr-metric {
  animation: gr-metric-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(60ms + var(--i) * 70ms);
}
@keyframes gr-metric-in {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: none; }
}

.gr-metric-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  color: #aab3b8;
}
.gr-metric-top svg {
  width: 26px;
  height: 26px;
  display: block;
}
.gr-metric-no {
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.28);
}
.gr-metric-name {
  margin: 8px 0 4px;
  font: 700 1.12rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-metric-desc {
  margin: 0;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gr-metric-tick {
  position: absolute;
  left: 13px;
  bottom: 0;
  width: 22px;
  height: 2px;
  background: var(--line);
  transition: background 0.25s ease, width 0.25s ease;
}
.gr-metric:first-child .gr-metric-tick {
  width: 34px;
  background: var(--accent);
}

/* ---------- correction loop ---------- */
.gr-loop {
  display: grid;
  grid-template-rows: 20px minmax(0, 1fr) 30px;
  min-height: 0;
}
.gr-loop-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
}
.gr-loop-title {
  font: 700 1.05rem/1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-loop-title::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  background: var(--accent);
  vertical-align: 1px;
}
.gr-loop-note {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}

.gr-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  align-items: stretch;
  min-height: 0;
}
.gr-step {
  position: relative;
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
  padding: 11px 13px;
  border: 1px solid var(--line);
  background: #0b0e10;
  opacity: 0.5;
  transition: opacity 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.gr-step.on {
  opacity: 1;
  border-color: rgba(255, 90, 31, 0.62);
  background: #100d0b;
}
.gr-step::after {
  content: '';
  position: absolute;
  right: -22px;
  top: 50%;
  width: 11px;
  height: 1px;
  background: var(--line);
  transition: background 0.25s ease;
}
.gr-step::before {
  content: '';
  position: absolute;
  right: -12px;
  top: calc(50% - 3px);
  border-left: 5px solid var(--line);
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
  transition: border-left-color 0.25s ease;
}
.gr-step:last-child::after,
.gr-step:last-child::before { display: none; }
.gr-step.next-on::after { background: var(--accent); }
.gr-step.next-on::before { border-left-color: var(--accent); }

.gr-step-no {
  font: 700 0.8rem/1.3 var(--font-mono);
  color: var(--fg-dim);
}
.gr-step.on .gr-step-no { color: var(--accent); }
.gr-step-cn {
  font: 700 1rem/1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-step-desc {
  margin-top: 7px;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
  transition: color 0.25s ease;
}
.gr-step.on .gr-step-desc { color: var(--fg); }
.gr-step-led {
  position: absolute;
  right: 10px;
  top: 10px;
  width: 5px;
  height: 5px;
  background: var(--line);
  transition: background 0.25s ease;
}
.gr-step.on .gr-step-led { background: var(--good); }

.gr-return {
  position: relative;
  min-height: 0;
}
.gr-return svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.gr-return-base,
.gr-return-flow {
  fill: none;
  stroke-width: 1;
}
.gr-return-base {
  stroke: var(--line);
  stroke-dasharray: 3 5;
}
.gr-return-flow {
  stroke: var(--accent);
  stroke-dasharray: 3 5;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.gr-return-flow.on { opacity: 1; }
.gr-return-label {
  position: absolute;
  right: 62px;
  top: 3px;
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: rgba(139, 149, 156, 0.55);
  transition: color 0.25s ease;
}
.gr-return-label.on { color: var(--accent); }

/* ---------- foot ---------- */
.gr-sim-foot {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
  font: 500 0.66rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
}
.gr-sim-foot b {
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-sim-foot i {
  flex: none;
  width: 4px;
  height: 4px;
  background: var(--line);
}

@media print {
  .gr-metric,
  .gr-step {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-sim-metrics::after { display: none !important; }
  .gr-return-flow { opacity: 1 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-sim.is-active .gr-metric,
  .gr-sim.is-active .gr-sim-metrics::after {
    animation: none !important;
  }
}
</style>
