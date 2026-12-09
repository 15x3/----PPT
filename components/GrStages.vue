<template>
  <section class="gr-stages" :class="{ 'is-active': isActive }">
    <header class="gr-stages-head">
      <div class="gr-stages-heading">
        <div class="gr-eyebrow">WORKFLOW / FIVE STAGES</div>
        <h1 class="gr-stages-title">五步完成智能巡检系统<span>.</span></h1>
      </div>
      <div class="gr-stages-state" aria-live="polite">
        <span>DEPENDENCY / ACTIVE</span>
        <strong>STAGE 0{{ cur + 1 }} / 05</strong>
        <small>{{ stages[cur].tag }}</small>
      </div>
    </header>

    <div class="gr-stages-track">
      <template v-for="(stage, i) in stages" :key="stage.no">
        <div
          class="gr-stage-cell"
          :class="{ on: cur === i, done: cur > i, future: cur < i }"
          :style="{ '--i': i }"
        >
          <article class="gr-stage-node">
            <div class="gr-stage-node-head">
              <span class="gr-stage-no">{{ stage.no }}</span>
              <span class="gr-stage-tag">{{ stage.tag }}</span>
            </div>
            <div class="gr-stage-node-rule" aria-hidden="true" />
            <h2>{{ stage.title }}</h2>
            <div class="gr-stage-node-en">{{ stage.en }}</div>
            <span class="gr-stage-node-state">
              {{ cur === i ? 'ACTIVE' : cur > i ? 'DONE' : 'WAIT' }}
            </span>
          </article>

          <div class="gr-stage-drop" aria-hidden="true" />

          <div class="gr-stage-output">
            <span class="gr-stage-out-label">产出 <i>/</i> <b>OUTPUT</b></span>
            <strong><i aria-hidden="true" />{{ stage.out }}</strong>
          </div>
        </div>

        <div
          v-if="i < stages.length - 1"
          class="gr-stage-arrow"
          :class="{ on: cur > i }"
          :style="{ '--i': i }"
        >
          <span class="gr-stage-line" aria-hidden="true" />
        </div>
      </template>
    </div>

    <footer class="gr-stages-conclusion">
      <span class="gr-stages-conclusion-tag">CHAIN / <b>交付物</b></span>
      <strong>阶段交付物逐层累加，最终形成可演示的完整系统</strong>
      <span class="gr-stages-conclusion-meta">最终：摄像头预警，机器狗自主行进</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({
  active: { type: Number, default: 0 },
})

const isActive = useIsSlideActive()
const cur = computed(() => Math.min(4, Math.max(0, props.active)))

const stages = [
  {
    no: '01',
    tag: '网络底座',
    title: '基础环境搭建',
    en: 'NETWORK FOUNDATION',
    out: '局域网通',
  },
  {
    no: '02',
    tag: 'URDF + IK',
    title: '建模与运动控制',
    en: 'MODEL / MOTION',
    out: '数字模型可动',
  },
  {
    no: '03',
    tag: 'PPO 步态',
    title: '仿真模型算法训练',
    en: 'SIMULATION / POLICY',
    out: '策略可收敛',
  },
  {
    no: '04',
    tag: 'YOLO + 实机',
    title: '视觉感知与实机迁移',
    en: 'PERCEPTION / SIM2REAL',
    out: '检测可迁移',
  },
  {
    no: '05',
    tag: '看板联调',
    title: '数据呈现与演示',
    en: 'DASHBOARD / DEMO',
    out: '看板可演示',
  },
]
</script>

<style scoped>
.gr-stages {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 15px;
}

.gr-stages-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-stages-heading { min-width: 0; }
.gr-stages-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.045em;
}
.gr-stages-title span { color: var(--accent); }
.gr-stages-state {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding-left: 16px;
  border-left: 1px solid var(--line);
  text-align: right;
}
.gr-stages-state span {
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-stages-state strong {
  margin-top: 3px;
  font: 700 0.96rem/1 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--accent);
}
.gr-stages-state small {
  margin-top: 3px;
  font: 500 0.78rem/1 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
}

.gr-stages-track {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr) 44px) minmax(0, 1fr);
  align-items: start;
  align-content: center;
}

.gr-stage-cell {
  min-width: 0;
  opacity: 0.28;
  transition: opacity 0.24s ease;
}
.gr-stage-cell.done { opacity: 0.64; }
.gr-stage-cell.on { opacity: 1; }

.gr-stage-node {
  position: relative;
  height: 220px;
  display: flex;
  flex-direction: column;
  padding: 12px 13px 11px;
  background: #161c21;
  border: 1px solid #424e56;
  border-top: 3px solid #384249;
  box-shadow: 5px 5px 0 #000;
  transition: border-color 0.24s ease, background 0.24s ease;
}
.gr-stage-cell.done .gr-stage-node { border-top-color: #637279; }
.gr-stage-cell.on .gr-stage-node {
  background: #182025;
  border-color: #78858d;
  border-top-color: var(--accent);
}
.gr-stage-node-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  min-height: 41px;
}
.gr-stage-no {
  font: 700 1.42rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.26);
}
.gr-stage-cell.on .gr-stage-no { color: var(--accent); }
.gr-stage-tag {
  max-width: 86px;
  padding-top: 3px;
  font: 600 0.78rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  text-align: right;
}
.gr-stage-node-rule {
  width: 28px;
  height: 3px;
  margin: 12px 0 10px;
  background: #4e5b65;
}
.gr-stage-cell.on .gr-stage-node-rule { background: var(--accent); }
.gr-stage-node h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.94rem;
  font-weight: 700;
  line-height: 1.36;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.gr-stage-node-en {
  margin-top: 7px;
  font: 500 0.65rem/1.22 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}
.gr-stage-node-state {
  margin-top: auto;
  padding-top: 10px;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: rgba(238, 241, 242, 0.26);
}
.gr-stage-cell.on .gr-stage-node-state { color: var(--accent); }

.gr-stage-drop {
  width: 1px;
  height: 14px;
  margin: 0 auto;
  background: #424e56;
}
.gr-stage-cell.on .gr-stage-drop { background: var(--accent); }
.gr-stage-cell.done .gr-stage-drop { background: rgba(200, 241, 53, 0.48); }

.gr-stage-output {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}
.gr-stage-out-label {
  font: 500 0.78rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: rgba(238, 241, 242, 0.3);
}
.gr-stage-out-label i {
  font-style: normal;
  padding: 0 1px;
}
.gr-stage-out-label b {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
}
.gr-stage-output strong {
  display: flex;
  align-items: center;
  gap: 6px;
  font: 600 0.78rem/1.25 var(--font-body);
  color: var(--fg-dim);
}
.gr-stage-output strong i {
  width: 5px;
  height: 5px;
  background: #424e56;
}
.gr-stage-cell.on .gr-stage-output strong { color: var(--fg); }
.gr-stage-cell.on .gr-stage-output strong i { background: var(--accent); }
.gr-stage-cell.done .gr-stage-output strong i { background: var(--good); }

.gr-stage-arrow {
  align-self: start;
  height: 1px;
  margin-top: 110px;
  display: flex;
  align-items: center;
  opacity: 0.2;
  transition: opacity 0.24s ease;
}
.gr-stage-arrow.on { opacity: 0.8; }
.gr-stage-line {
  position: relative;
  width: 30px;
  height: 1px;
  background: #5e6c75;
}
.gr-stage-line::after {
  content: '';
  position: absolute;
  right: 0;
  top: -3px;
  width: 6px;
  height: 6px;
  border-top: 1px solid #5e6c75;
  border-right: 1px solid #5e6c75;
  transform: rotate(45deg);
}
.gr-stage-arrow.on .gr-stage-line { background: #7e8b92; }
.gr-stage-arrow.on .gr-stage-line::after {
  border-top-color: #7e8b92;
  border-right-color: #7e8b92;
}

.gr-stages-conclusion {
  flex: none;
  min-height: 38px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  margin-top: 0;
  padding: 4px 0 4px 14px;
  border-top: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.gr-stages-conclusion-tag {
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-stages-conclusion-tag b {
  font: 600 0.78rem/1 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--accent);
}
.gr-stages-conclusion strong {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-stages-conclusion-meta {
  font: 500 0.78rem/1 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-stages.is-active .gr-stage-node {
  animation: gr-stage-node-in 0.48s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(90ms + var(--i) * 90ms);
}
.gr-stages.is-active .gr-stage-drop,
.gr-stages.is-active .gr-stage-output {
  animation: gr-stage-out-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(230ms + var(--i) * 90ms);
}
.gr-stages.is-active .gr-stage-line {
  animation: gr-stage-line-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(200ms + var(--i, 0) * 90ms);
}
.gr-stages.is-active .gr-stages-conclusion {
  animation: gr-stage-foot-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 580ms;
}

@keyframes gr-stage-node-in {
  from { clip-path: inset(0 0 100% 0); transform: translateY(10px); }
  to { clip-path: inset(0 0 0 0); transform: none; }
}
@keyframes gr-stage-out-in {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-stage-line-in {
  from { transform: scaleX(0); transform-origin: left center; }
  to { transform: scaleX(1); transform-origin: left center; }
}
@keyframes gr-stage-foot-in {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-stages.is-active .gr-stage-node,
  .gr-stages.is-active .gr-stage-drop,
  .gr-stages.is-active .gr-stage-output,
  .gr-stages.is-active .gr-stage-line,
  .gr-stages.is-active .gr-stages-conclusion {
    animation: none !important;
  }
}

@media print {
  .gr-stages.is-active .gr-stage-node,
  .gr-stages.is-active .gr-stage-drop,
  .gr-stages.is-active .gr-stage-output,
  .gr-stages.is-active .gr-stage-line,
  .gr-stages.is-active .gr-stages-conclusion {
    animation: none !important;
    transform: none !important;
    clip-path: none !important;
    opacity: 1 !important;
  }
  .gr-stage-cell { opacity: 1 !important; }
  .gr-stage-arrow { opacity: 0.8 !important; }
}
</style>
