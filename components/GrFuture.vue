<template>
  <div class="gr-future" :class="{ 'is-active': isActive }" :data-cur="cur">
    <header class="gr-fu-head">
      <div>
        <div class="gr-eyebrow">THREE-STEP OUTLOOK / 下一步</div>
        <h1 class="gr-fu-title">
          从「<span class="past">看得见</span>」走向「<span class="now">管得住</span>」
        </h1>
      </div>
      <div class="gr-fu-headmeta">
        <span>ROADMAP</span>
        <span>03 STEPS</span>
      </div>
    </header>

    <p class="gr-fu-limit">
      <i aria-hidden="true" />现存局限：浓烟、漏电等火情前兆暂无法准确识别；目前只能预警，无法直接干涉火情
    </p>

    <div class="gr-fu-track">
      <div class="gr-fu-inner">
        <div class="gr-fu-rail" aria-hidden="true">
          <i :style="{ width: fill }" />
        </div>

        <div class="gr-fu-cols">
          <div
            v-for="(s, i) in steps"
            :key="s.no"
            class="gr-fu-step"
            :class="{ done: i + 1 < cur, cur: i + 1 === cur }"
            :style="{ '--i': i }"
          >
            <span class="gr-fu-node" aria-hidden="true" />
            <div class="gr-fu-stepno">STEP {{ s.no }}</div>
            <h2>{{ s.title }}</h2>
            <p>{{ s.desc }}</p>
          </div>
        </div>
      </div>

      <div class="gr-fu-hint">
        <span><b>0{{ cur }}</b> / 03</span>
      </div>
    </div>

    <footer class="gr-fu-foot">
      <span>扩展感知类别 → 打通处置链路 → 沉淀隐患数据</span>
      <span>三步走</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const cur = computed(() => Math.min(props.active + 1, 3))
const fill = computed(() => `${((cur.value - 1) / 2) * 100}%`)

const steps = [
  { no: '01', title: '看得更多', desc: '扩展烟雾、人员入侵等检测类别' },
  { no: '02', title: '处置更快', desc: '接入园区消防联动系统，告警直达值守终端' },
  { no: '03', title: '管理更准', desc: '自主巡检 + 热力图，指导预防' },
]
</script>

<style scoped>
.gr-future {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px 56px 16px;
}

/* ---------- head ---------- */
.gr-fu-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 12px;
}
.gr-fu-title {
  margin: 6px 0 0;
  font: 700 2rem/1.05 var(--font-display);
  letter-spacing: -0.04em;
}
.gr-fu-title .past {
  color: var(--fg-dim);
}
.gr-fu-title .now {
  color: var(--accent);
}
.gr-fu-headmeta {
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
.gr-fu-headmeta span:first-child {
  color: var(--accent);
}

/* ---------- timeline ---------- */
.gr-fu-limit {
  flex: none;
  max-width: none;
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 10px 0 0;
  font: 500 0.82rem/1.4 var(--font-body);
  color: var(--fg-dim);
}
.gr-fu-limit i {
  width: 6px;
  height: 6px;
  background: var(--accent);
}

.gr-fu-track {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
}
.gr-fu-inner {
  position: relative;
  width: 100%;
}

.gr-fu-rail {
  position: absolute;
  top: 5px;
  left: 16.6667%;
  right: 16.6667%;
  height: 1px;
  background: var(--line);
}
.gr-fu-rail i {
  position: absolute;
  left: 0;
  top: -1px;
  height: 3px;
  background: var(--accent);
  transition: width 0.34s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gr-fu-cols {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
.gr-fu-step {
  position: relative;
  padding: 40px 24px 0;
  text-align: center;
  opacity: 0.28;
  transition: opacity 0.3s ease;
}
.gr-fu-step.done {
  opacity: 0.62;
}
.gr-fu-step.cur {
  opacity: 1;
}
.gr-fu-step::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 12px;
  width: 1px;
  height: 26px;
  background: var(--line);
}
.gr-fu-step.cur::before {
  background: var(--accent);
}

.gr-fu-node {
  position: absolute;
  left: 50%;
  top: 0;
  width: 11px;
  height: 11px;
  margin-left: -5.5px;
  background: var(--ink);
  border: 1px solid #4d5a63;
  transition: background 0.26s ease, border-color 0.26s ease, transform 0.26s ease;
}
.gr-fu-step.done .gr-fu-node {
  background: #6a3117;
  background: color-mix(in oklab, var(--accent) 38%, var(--ink));
  border-color: var(--accent);
}
.gr-fu-step.cur .gr-fu-node {
  background: var(--accent);
  border-color: var(--accent);
  transform: translateX(0) scale(1.35);
}

.gr-fu-stepno {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.2em;
  color: var(--fg-dim);
}
.gr-fu-step.cur .gr-fu-stepno {
  color: var(--accent);
}
.gr-fu-step h2 {
  margin: 9px 0 8px;
  font: 700 1.45rem/1.16 var(--font-display);
  letter-spacing: -0.025em;
}
.gr-fu-step p {
  margin: 0 auto;
  max-width: 236px;
  font: 500 0.78rem/1.55 var(--font-body);
  color: var(--fg-dim);
}
.gr-fu-step.cur p {
  color: #c6ced3;
}

.gr-fu-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.24);
}
.gr-fu-hint b {
  color: var(--accent);
  font-weight: 700;
}

/* ---------- foot ---------- */
.gr-fu-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-fu-foot span:last-child {
  color: rgba(255, 255, 255, 0.26);
  white-space: nowrap;
}

/* ---------- entrance ---------- */
.gr-future.is-active .gr-fu-inner {
  animation: gr-fu-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes gr-fu-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .gr-future.is-active .gr-fu-inner {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-fu-step {
    opacity: 1 !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-future.is-active .gr-fu-inner {
    animation: none !important;
  }
  .gr-fu-rail i,
  .gr-fu-step,
  .gr-fu-node {
    transition: none !important;
  }
}
</style>
