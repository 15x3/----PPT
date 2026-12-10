<template>
  <div
    class="gr-sim"
    :class="{ 'is-active': isActive }"
    :data-active="active"
  >
    <header class="gr-sim-head">
      <div>
        <div class="gr-eyebrow">TASK 10 / SIM2REAL</div>
        <h2 class="gr-sim-title"><span class="gr-task-no">任务十</span> · 实机测试<span class="gr-task-dot">.</span></h2>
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
          <span class="gr-metric-no">M0{{ i + 1 }}</span>
        </div>
        <h3 class="gr-metric-name">{{ m.cn }}</h3>
        <p class="gr-metric-desc">{{ m.desc }}</p>
        <span class="gr-metric-tick" />
      </article>
    </section>


  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })

interface Metric {
  cn: string
  desc: string
}


const metrics: Metric[] = [
  { cn: '站立', desc: '机身水平 / 静态抖动' },
  { cn: '蹲下', desc: '关节行程余量' },
  { cn: '前倾', desc: '重心纵向控制' },
  { cn: '后仰', desc: '俯仰平滑 / 四足离地' },
  { cn: '行走', desc: '直线度与滑步量' },
  { cn: '转向', desc: '左右转向 / 轨迹保持' },
]


const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-sim {
  position: relative;
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr);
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
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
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
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
}
.gr-sim-spec strong {
  font: 700 0.78rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg);
}

/* ---------- five measurements ---------- */
.gr-sim-metrics {
  position: relative;
  align-self: center;
  height: 218px;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  border: 1px solid var(--line);
  background: #171e22;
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
  justify-content: center;
  padding: 16px 18px;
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
  align-items: baseline;
  justify-content: flex-end;
  color: #aab3b8;
}
.gr-metric-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.28);
}
.gr-metric-name {
  margin: 0 0 10px;
  font: 700 1.38rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-metric-desc {
  margin: 0;
  font: 500 0.86rem/1.42 var(--font-body);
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

</style>
