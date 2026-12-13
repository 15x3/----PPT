<template>
  <div class="gpt" :class="{ 'is-active': isActive }">
    <header class="gpt-head">
      <h1 class="gpt-title">四个问题，都有了答案<span>.</span></h1>
      <div class="gpt-meter" aria-hidden="true">
        <i v-for="n in rows.length" :key="n" :class="{ on: step >= n, cur: step === n }" />
      </div>
    </header>

    <div class="gpt-table" role="table">
      <div class="gpt-row gpt-thead" role="row">
        <span role="columnheader">当初的问题</span>
        <span aria-hidden="true" />
        <span role="columnheader">现在的做法</span>
      </div>

      <div
        v-for="(r, i) in rows"
        :key="r.q"
        class="gpt-row"
        :class="{ on: step >= i + 1, cur: step === i + 1 }"
        :style="{ '--i': i }"
        role="row"
      >
        <div class="gpt-q" role="cell">
          <span class="gpt-no">0{{ i + 1 }}</span>
          <b>{{ r.q }}</b>
        </div>

        <div class="gpt-link" aria-hidden="true">
          <svg viewBox="0 0 150 16" preserveAspectRatio="none">
            <path class="gpt-line" d="M2 8 H125" pathLength="1" />
            <path class="gpt-tip" d="M123 3 L137 8 L123 13 Z" />
            <circle class="gpt-ember" cx="2" cy="8" r="2.4" />
          </svg>
        </div>

        <div class="gpt-a" role="cell">
          <span>{{ r.a }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $clicks } = useSlideContext()
const step = computed(() => Number($clicks.value ?? 0) + 1)

const rows = [
  { q: '进不去', a: '用机器替代人工进入危险区域' },
  { q: '看不见', a: '多模态边缘检测火源' },
  { q: '靠不进', a: '机械狗可学习复杂地形步态' },
  { q: '传不出', a: '内网整合数据流' },
]
</script>

<style scoped>
.gpt {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 16px;
  box-sizing: border-box;
}

/* ---------- head ---------- */
.gpt-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gpt-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gpt-title span { color: var(--accent); }

/* progress meter: one tick per answered question */
.gpt-meter {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 4px;
}
.gpt-meter i {
  width: 22px;
  height: 4px;
  background: #2a3339;
  transition: background 0.4s ease;
}
.gpt-meter i.on { background: var(--accent); }
.gpt-meter i.cur { animation: gpt-tick 1.6s ease-in-out infinite; }
@keyframes gpt-tick {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

/* ---------- table ---------- */
.gpt-table {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  margin-top: 12px;
}

.gpt-row {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 220px 150px minmax(0, 1fr);
  align-items: center;
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}
.gpt-row:last-child { border-bottom: 0; }

.gpt-thead {
  flex: none;
  height: 34px;
  border-bottom: 1px solid #2c353c;
}
.gpt-thead span {
  font: 700 0.8rem/1 var(--font-body);
  letter-spacing: 0.14em;
  color: #8a959c;
}
.gpt-thead span:last-child { padding-left: 8px; }

/* the current row carries a warm wash that settles once the answer lands */
.gpt-row.cur {
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.09), rgba(255, 90, 31, 0) 62%);
}

/* left accent bar grows with the row */
.gpt-row::before {
  content: '';
  position: absolute;
  left: 0;
  top: 18%;
  bottom: 18%;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: 50% 50%;
}
.gpt-row.on::before {
  animation: gpt-bar 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
/* a single light sweep crosses the row as it lands */
.gpt-row::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 38%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.055), transparent);
  transform: translateX(-110%);
  pointer-events: none;
}
.gpt-row.on::after {
  animation: gpt-sheen 0.95s cubic-bezier(0.3, 0, 0.3, 1) 0.12s both;
}

@keyframes gpt-bar {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
@keyframes gpt-sheen {
  from { transform: translateX(-110%); }
  to { transform: translateX(300%); }
}

/* ---------- problem cell ---------- */
.gpt-q {
  display: flex;
  align-items: baseline;
  gap: 14px;
}
.gpt-no {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gpt-q b {
  font: 700 1.62rem/1.1 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gpt-row.on .gpt-q {
  animation: gpt-q 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.04s both;
}
@keyframes gpt-q {
  from { opacity: 0; transform: translateX(-14px); }
  to { opacity: 1; transform: none; }
}

/* ---------- connector ---------- */
.gpt-link {
  position: relative;
  height: 16px;
}
.gpt-link svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.gpt-line {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.3;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.gpt-tip { fill: var(--accent); opacity: 0; }
.gpt-ember { fill: #ffb394; opacity: 0; }

.gpt-row.on .gpt-line {
  animation: gpt-draw 0.5s cubic-bezier(0.3, 0, 0.3, 1) 0.2s both;
}
.gpt-row.on .gpt-tip {
  animation: gpt-tip 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.2) 0.58s both;
}
/* the live row keeps a spark running from problem to answer */
.gpt-row.cur .gpt-ember {
  animation: gpt-run 1.9s cubic-bezier(0.4, 0, 0.6, 1) 0.8s infinite;
}
@keyframes gpt-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes gpt-tip {
  from { opacity: 0; transform: translateX(-6px); }
  to { opacity: 1; transform: none; }
}
@keyframes gpt-run {
  0% { opacity: 0; transform: translateX(0); }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { opacity: 0; transform: translateX(122px); }
}

/* ---------- answer cell ---------- */
.gpt-a {
  min-width: 0;
  padding-left: 8px;
}
.gpt-a span {
  display: block;
  font: 500 1.14rem/1.35 var(--font-body);
  color: var(--fg);
  clip-path: inset(0 100% 0 0);
}
.gpt-row.on .gpt-a span {
  animation: gpt-wipe 0.6s cubic-bezier(0.3, 0, 0.2, 1) 0.5s both;
}
@keyframes gpt-wipe {
  from { clip-path: inset(0 100% 0 0); transform: translateX(-8px); }
  to { clip-path: inset(0 -8px 0 0); transform: none; }
}

/* ---------- states ---------- */
.gpt-row:not(.on):not(.gpt-thead) { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .gpt-row,
  .gpt-row::before,
  .gpt-row::after,
  .gpt-row.on .gpt-q,
  .gpt-row.on .gpt-line,
  .gpt-row.on .gpt-tip,
  .gpt-row.on .gpt-a span {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
    stroke-dashoffset: 0 !important;
  }
  .gpt-row::after,
  .gpt-row.cur .gpt-ember { animation: none !important; opacity: 0 !important; }
}
</style>
