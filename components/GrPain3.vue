<template>
  <div class="gr-pain3" :class="{ 'is-active': isActive }">
    <header class="gr-pain3-head">
      <h1 class="gr-pain3-title">必须搬开的三块石头</h1>
      <span class="gr-pain3-head-en">PAIN 01 — 03</span>
    </header>

    <div class="gr-pain3-rows">
      <div
        v-for="(p, i) in pains"
        :key="p.name"
        class="gr-pain3-row"
        :style="{ '--i': i }"
      >
        <span class="gr-pain3-no">0{{ i + 1 }}</span>

        <div class="gr-pain3-name">
          <b>{{ p.name }}</b>
          <span>{{ p.en }}</span>
        </div>

        <div class="gr-pain3-proof">
          <p class="gr-pain3-lead">{{ p.lead }}</p>
          <p class="gr-pain3-detail">{{ p.detail }}</p>
        </div>

        <svg class="gr-pain3-arrow" width="30" height="8" viewBox="0 0 30 8" aria-hidden="true">
          <line x1="0" y1="4" x2="25" y2="4" />
          <polyline points="22,1 28,4 22,7" />
        </svg>

        <div class="gr-pain3-req">{{ p.req }}</div>
      </div>
    </div>

    <footer class="gr-pain3-foot">
      <p>三块石头指向同一个答案：让人退到安全区，让机器进到危险区</p>
      <span>RISK → BLIND SPOT → COST</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const pains = [
  {
    name: '人员风险',
    en: 'PERSONNEL RISK',
    lead: '消防员伤亡风险与救援力量短缺双重承压',
    detail: '高温、强热辐射、浓烟与坍塌风险，让车辆和人员无法靠近核心区',
    req: '让机器进危险区',
  },
  {
    name: '指挥盲区',
    en: 'COMMAND BLIND SPOT',
    lead: '断路断网断电，指挥端近乎盲猜',
    detail: '高浓度烟尘遮挡视线，内部态势、人员位置、火势走向缺少实时数据',
    req: '让链路自动回传',
  },
  {
    name: '巡检成本',
    en: 'PATROL COST',
    lead: '人工夜间巡检成本高、覆盖难',
    detail: '夜间两轮巡检依赖人力，隐患点位难以全覆盖，漏检风险长期存在',
    req: '让一台设备覆盖多岗',
  },
]
</script>

<style scoped>
.gr-pain3 {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 8px;
  overflow: hidden;
}

/* ---------- header: no accent here ---------- */
.gr-pain3-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-pain3-title {
  margin: 0;
  font: 700 1.8rem/1.1 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gr-pain3-head-en {
  flex: none;
  padding-bottom: 3px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--fg-dim);
}

/* ---------- three horizontal rows ---------- */
.gr-pain3-rows {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.gr-pain3-row {
  flex: 1;
  display: grid;
  grid-template-columns: 44px 150px minmax(0, 1fr) 40px 164px;
  align-items: center;
  gap: 14px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
}

.gr-pain3-no {
  font: 700 0.82rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--accent);
}

.gr-pain3-name {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.gr-pain3-name b {
  font: 700 1.22rem/1.2 var(--font-display);
  letter-spacing: -0.025em;
  color: var(--fg);
}
.gr-pain3-name span {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.13em;
  color: var(--fg-dim);
}

.gr-pain3-proof {
  min-width: 0;
}
.gr-pain3-lead {
  margin: 0;
  font: 600 0.8rem/1.45 var(--font-body);
  color: var(--fg);
}
.gr-pain3-detail {
  margin: 3px 0 0;
  font: 500 0.78rem/1.5 var(--font-body);
  color: var(--fg-dim);
}

.gr-pain3-arrow {
  justify-self: center;
  color: var(--accent);
  overflow: visible;
}
.gr-pain3-arrow line,
.gr-pain3-arrow polyline {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
}

.gr-pain3-req {
  font: 700 0.92rem/1.35 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}

/* ---------- footer ---------- */
.gr-pain3-foot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding: 13px 0 2px;
  border-top: 1px solid var(--line);
}
.gr-pain3-foot p {
  margin: 0;
  max-width: none;
  font: 600 0.84rem/1.4 var(--font-body);
  color: var(--fg);
}
.gr-pain3-foot span {
  flex: none;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}

/* ---------- entrance: rows slide in from the left ---------- */
.gr-pain3.is-active .gr-pain3-title,
.gr-pain3.is-active .gr-pain3-head-en {
  animation: gr-pain3-fade 0.4s ease both;
}
.gr-pain3.is-active .gr-pain3-title { animation-delay: 90ms; }
.gr-pain3.is-active .gr-pain3-head-en { animation-delay: 150ms; }
.gr-pain3.is-active .gr-pain3-row {
  animation: gr-pain3-slide 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(170ms + var(--i) * 110ms);
}
.gr-pain3.is-active .gr-pain3-foot {
  animation: gr-pain3-fade 0.4s ease 560ms both;
}

@keyframes gr-pain3-slide {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-pain3-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ---------- print / reduced motion: completion state ---------- */
@media print {
  .gr-pain3-title,
  .gr-pain3-head-en,
  .gr-pain3-row,
  .gr-pain3-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-pain3-title,
  .gr-pain3-head-en,
  .gr-pain3-row,
  .gr-pain3-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
