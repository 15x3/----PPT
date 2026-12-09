<template>
  <section class="gr-frame" :class="{ 'is-active': isActive }">
    <header class="gr-frame-head">
      <div class="gr-frame-heading">
        <div class="gr-eyebrow">FRAME PIPELINE / FOUR STEPS</div>
        <h1 class="gr-frame-title">跟着一帧画面走一遍<span>.</span></h1>
        <p class="gr-frame-sub">机器狗与厂区固定摄像头拍下画面，四步完成一次火情处置闭环</p>
      </div>
      <div class="gr-frame-state" aria-live="polite">
        <span>ACTIVE STEP / 0{{ cur + 1 }}</span>
        <strong>{{ steps[cur].cn }}</strong>
        <small>CLICK TO ADVANCE</small>
      </div>
    </header>

    <div class="gr-frame-pipeline" role="img" aria-label="从开始到结束的四步火情处置流程">
      <div class="gr-frame-terminal gr-frame-start" :style="{ '--i': 0 }">
        <span>START</span>
        <strong>开始</strong>
        <small>视频帧输入</small>
      </div>

      <template v-for="(step, i) in steps" :key="step.no">
        <div
          class="gr-frame-arrow"
          :class="{ on: arrowOn(i) }"
          :style="{ '--i': i }"
          :aria-hidden="!arrowLabels[i]"
        >
          <span v-if="arrowLabels[i]" class="gr-frame-arrow-label">{{ arrowLabels[i] }}</span>
          <span class="gr-frame-line" aria-hidden="true" />
        </div>

        <article
          class="gr-frame-node"
          :class="{ on: cur === i }"
          :style="{ '--i': i }"
        >
          <div class="gr-frame-node-top">
            <span class="gr-frame-node-no">{{ step.no }}</span>
            <span class="gr-frame-node-en">{{ step.en }}</span>
          </div>
          <h2>{{ step.cn }}</h2>
          <div class="gr-frame-node-rule" aria-hidden="true" />
          <h3>{{ step.head }}</h3>
          <p>{{ step.desc }}</p>
          <span class="gr-frame-node-state">
            {{ cur === i ? 'RUNNING' : cur > i ? 'PASSED' : 'QUEUED' }}
          </span>
        </article>
      </template>

      <div class="gr-frame-arrow gr-frame-arrow-end" :class="{ on: arrowOn(4) }" :style="{ '--i': 4 }">
        <span class="gr-frame-line" aria-hidden="true" />
      </div>

      <div class="gr-frame-terminal gr-frame-end" :class="{ on: cur === 3 }" :style="{ '--i': 4 }">
        <span>END</span>
        <strong>结束</strong>
        <small>处置闭环</small>
      </div>
    </div>

    <footer class="gr-frame-conclusion">
      <span class="gr-frame-conclusion-tag">链路结论 / FLOW RESULT</span>
      <strong>从像素到决策，不靠人工盯屏</strong>
      <span class="gr-frame-conclusion-meta">PIXEL → DECISION / AUTO FLOW</span>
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
const cur = computed(() => Math.min(3, Math.max(0, props.active)))

const steps = [
  {
    no: '01',
    cn: '采集',
    en: 'CAPTURE',
    head: 'ROS2 发布视频流',
    desc: '固定摄像头与机器狗摄像头同时取景',
  },
  {
    no: '02',
    cn: '识别',
    en: 'DETECT',
    head: '逐帧推理',
    desc: '边缘端输出检测框与置信度，发布检测流',
  },
  {
    no: '03',
    cn: '汇聚',
    en: 'FUSE',
    head: '检测框叠加画面',
    desc: '看板订阅视频流与检测流，实时叠加',
  },
  {
    no: '04',
    cn: '处置',
    en: 'RESPOND',
    head: '看板提示并派狗',
    desc: '确认火情后派出机器狗二次检测与预警',
  },
]

const arrowLabels = ['', '视频流', '检测流', '告警']

function arrowOn(index: number) {
  return index === 4 ? cur.value === 3 : index <= cur.value
}
</script>

<style scoped>
.gr-frame {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 15px;
}

.gr-frame-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-frame-heading { min-width: 0; }
.gr-frame-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-size: 2.05rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.gr-frame-title span { color: var(--accent); }
.gr-frame-sub {
  margin: 5px 0 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

.gr-frame-state {
  flex: none;
  display: grid;
  grid-template-columns: auto auto;
  align-items: baseline;
  gap: 0 12px;
  padding-left: 16px;
  border-left: 1px solid var(--line);
  text-align: right;
}
.gr-frame-state span {
  grid-column: 1 / -1;
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-frame-state strong {
  grid-column: 1 / -1;
  margin-top: 4px;
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--accent);
}
.gr-frame-state small {
  grid-column: 1 / -1;
  margin-top: 3px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: rgba(238, 241, 242, 0.32);
}

.gr-frame-pipeline {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 82px 48px repeat(4, minmax(0, 1fr) 48px) 82px;
  align-items: center;
}

.gr-frame-terminal {
  min-width: 0;
  min-height: 96px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 9px 8px;
  background: #161b1f;
  border: 1px solid #424e56;
  box-shadow: 4px 4px 0 #000;
  transition: border-color 0.24s ease, opacity 0.24s ease;
}
.gr-frame-terminal span {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-frame-terminal strong {
  margin-top: 7px;
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-weight: 700;
}
.gr-frame-terminal small {
  margin-top: 4px;
  font: 500 0.6rem/1.35 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-frame-start { border-top: 3px solid #637279; }
.gr-frame-end {
  opacity: 0.34;
  border-top: 3px solid #384249;
}
.gr-frame-end.on {
  opacity: 1;
  border-color: #637279;
  border-top-color: var(--accent);
}

.gr-frame-node {
  position: relative;
  min-width: 0;
  height: 330px;
  display: flex;
  flex-direction: column;
  padding: 13px 14px 12px;
  background: #161c21;
  border: 1px solid #424e56;
  border-top: 3px solid #4e5b65;
  box-shadow: 5px 5px 0 #000;
  opacity: 0.3;
  transition: opacity 0.24s ease, border-color 0.24s ease, background 0.24s ease;
}
.gr-frame-node.on {
  opacity: 1;
  border-color: #78858d;
  border-top-color: var(--accent);
  background: #182025;
}
.gr-frame-node-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}
.gr-frame-node-no {
  font: 700 1.42rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.28);
}
.gr-frame-node.on .gr-frame-node-no { color: var(--accent); }
.gr-frame-node-en {
  padding-top: 3px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  text-align: right;
}
.gr-frame-node h2 {
  margin: 17px 0 0;
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.gr-frame-node-rule {
  width: 28px;
  height: 3px;
  margin: 10px 0 11px;
  background: #4e5b65;
}
.gr-frame-node.on .gr-frame-node-rule { background: var(--accent); }
.gr-frame-node h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.01em;
}
.gr-frame-node p {
  margin: 6px 0 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg-dim);
}
.gr-frame-node-state {
  margin-top: auto;
  padding-top: 12px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: rgba(238, 241, 242, 0.3);
}
.gr-frame-node.on .gr-frame-node-state { color: var(--accent); }

.gr-frame-arrow {
  align-self: center;
  height: 330px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  opacity: 0.28;
  transition: opacity 0.24s ease;
}
.gr-frame-arrow.on { opacity: 1; }
.gr-frame-arrow-label {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.03em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-frame-arrow.on .gr-frame-arrow-label { color: var(--accent); }
.gr-frame-line {
  position: relative;
  width: 32px;
  height: 1px;
  background: #5e6c75;
}
.gr-frame-line::after {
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
.gr-frame-arrow.on .gr-frame-line { background: var(--accent); }
.gr-frame-arrow.on .gr-frame-line::after {
  border-top-color: var(--accent);
  border-right-color: var(--accent);
}
.gr-frame-arrow-end { grid-column: auto; }

.gr-frame-conclusion {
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
.gr-frame-conclusion-tag {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-frame-conclusion strong {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-frame-conclusion-meta {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.11em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-frame.is-active .gr-frame-terminal,
.gr-frame.is-active .gr-frame-node {
  animation: gr-frame-enter 0.48s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(90ms + var(--i, 0) * 100ms);
}
.gr-frame.is-active .gr-frame-start {
  animation-delay: 60ms;
}
.gr-frame.is-active .gr-frame-end {
  animation-delay: 530ms;
}
.gr-frame.is-active .gr-frame-line {
  animation: gr-frame-line-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(220ms + var(--i, 0) * 100ms);
}
.gr-frame.is-active .gr-frame-conclusion {
  animation: gr-frame-foot-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 620ms;
}

@keyframes gr-frame-enter {
  from { clip-path: inset(0 0 100% 0); transform: translateY(10px); }
  to { clip-path: inset(0 0 0 0); transform: none; }
}
@keyframes gr-frame-line-in {
  from { transform: scaleX(0); transform-origin: left center; }
  to { transform: scaleX(1); transform-origin: left center; }
}
@keyframes gr-frame-foot-in {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-frame.is-active .gr-frame-terminal,
  .gr-frame.is-active .gr-frame-node,
  .gr-frame.is-active .gr-frame-line,
  .gr-frame.is-active .gr-frame-conclusion {
    animation: none !important;
  }
}

@media print {
  .gr-frame.is-active .gr-frame-terminal,
  .gr-frame.is-active .gr-frame-node,
  .gr-frame.is-active .gr-frame-line,
  .gr-frame.is-active .gr-frame-conclusion {
    animation: none !important;
    transform: none !important;
    clip-path: none !important;
  }
  .gr-frame-node,
  .gr-frame-arrow,
  .gr-frame-end {
    opacity: 1 !important;
  }
}
</style>
