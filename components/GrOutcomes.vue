<template>
  <div class="gr-outcomes" :class="{ 'is-active': isActive }">
    <header class="gr-oc-head">
      <div class="gr-eyebrow">THREE OUTCOMES / 全链条成果</div>
      <h1 class="gr-oc-title">
        技能与素养<span class="gr-oc-sep">·</span>仿真与实机<span class="gr-oc-sep">·</span>感知与决策
      </h1>
      <div class="gr-sub">THREE GAINS</div>
    </header>

    <div class="gr-oc-grid">
      <article
        v-for="(c, i) in cols"
        :key="c.no"
        class="gr-oc-col"
        :style="{ '--i': i }"
      >
        <div class="gr-oc-top">
          <span class="gr-oc-no">{{ c.no }}</span>
          <span class="gr-oc-tag">{{ c.tag }}</span>
        </div>
        <h2 class="gr-oc-name">{{ c.title }}</h2>
        <div v-if="c.badges" class="gr-oc-badges">
          <span v-for="b in c.badges" :key="b">{{ b }}</span>
        </div>
        <ul class="gr-oc-evid">
          <li v-for="e in c.items" :key="e">{{ e }}</li>
        </ul>
      </article>
    </div>

    <footer class="gr-oc-foot">
      <span class="gr-oc-note"><i />从建模到部署全链条跑通，形成可复用的方法而非一次性演示</span>
      <span>SKILLS / SIM2REAL / PERCEPTION</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const cols = [
  {
    no: '01',
    tag: 'SKILLS',
    title: '技能与素养双提升',
    items: [
      '完成 URDF 建模、IK 求解、PPO 训练到实机部署全链条',
      '掌握 MuJoCo 仿真、强化学习、目标检测、ROS2',
    ],
  },
  {
    no: '02',
    tag: 'SIM 2 REAL',
    title: '仿真与实机双打通',
    items: [
      '仿真里学会走，实机可复现',
      'Sim2Real 修正闭环',
    ],
  },
  {
    no: '03',
    tag: 'PERCEPTION',
    title: '感知与决策双融合',
    items: [
      '摄像头 + 机器狗双视角',
      '检测—告警—巡检—处置一屏闭环',
    ],
    badges: ['mAP@0.5 92.6%', '告警 1.8 秒'],
  },
]
</script>

<style scoped>
.gr-outcomes {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px 56px 18px;
}

/* ---------- head ---------- */
.gr-oc-head {
  flex: none;
}
.gr-oc-title {
  margin: 7px 0 6px;
  font: 700 1.95rem/1.1 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-oc-sep {
  padding: 0 0.22em;
  color: var(--accent);
}
.gr-oc-head .gr-sub {
  font-size: 0.65rem;
  letter-spacing: 0.12em;
}

/* ---------- three hard columns ---------- */
.gr-oc-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 14px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.gr-oc-col {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 13px 24px 15px 0;
  overflow: hidden;
}
.gr-oc-col + .gr-oc-col {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}
.gr-oc-col:last-child {
  padding-right: 0;
}
.gr-oc-col:first-child {
  padding-right: 24px;
}

.gr-oc-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.gr-oc-no {
  font: 700 2.45rem/1 var(--font-mono);
  letter-spacing: -0.08em;
  color: rgba(255, 255, 255, 0.055);
  -webkit-text-stroke: 1px #505d66;
}
.gr-oc-tag {
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-oc-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: -4px 0 10px;
}
.gr-oc-badges span {
  padding: 4px 8px;
  border: 1px solid var(--accent);
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--accent);
  white-space: nowrap;
}

.gr-oc-name {
  margin: 2px 0 12px;
  font: 700 1.28rem/1.22 var(--font-display);
  letter-spacing: -0.025em;
}

.gr-oc-evid {
  margin: 0;
  padding: 0;
  list-style: none;
}
.gr-oc-evid li {
  padding: 10px 0 0;
  border-top: 1px solid var(--line);
  font: 500 0.8rem/1.45 var(--font-body);
  color: #c6ced3;
}
.gr-oc-evid li + li {
  margin-top: 10px;
  color: var(--fg-dim);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.6;
  letter-spacing: 0.015em;
}

/* ---------- foot ---------- */
.gr-oc-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 9px;
  font: 500 0.65rem/1.4 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-oc-note {
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}
.gr-oc-note {
  display: flex;
  align-items: center;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gr-oc-note i {
  flex: none;
  width: 5px;
  height: 5px;
  margin-right: 9px;
  background: var(--accent);
}
.gr-oc-foot > span:last-child {
  flex: none;
  color: rgba(255, 255, 255, 0.26);
}

/* ---------- entrance ---------- */
.gr-outcomes.is-active .gr-oc-col {
  animation: gr-oc-in 0.52s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(90ms + var(--i) * 95ms);
}
@keyframes gr-oc-in {
  from {
    opacity: 0;
    transform: translateY(14px);
    clip-path: inset(0 0 100% 0);
  }
  to {
    opacity: 1;
    transform: none;
    clip-path: inset(0 0 0 0);
  }
}

@media print {
  .gr-outcomes.is-active .gr-oc-col {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-outcomes.is-active .gr-oc-col {
    animation: none !important;
  }
}
</style>
