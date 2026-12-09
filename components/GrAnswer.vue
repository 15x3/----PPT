<template>
  <div class="gr-answer" :class="{ 'is-active': isActive }">
    <header class="gr-an-head">
      <div>
        <div class="gr-eyebrow">PAIN POINTS REVISITED / 三块石头</div>
        <h1 class="gr-an-title">三块石头，如何<em>搬开</em></h1>
      </div>
      <div class="gr-an-headmeta">
        <span>03 BLOCKERS</span>
        <span>03 VERIFIED ANSWERS</span>
      </div>
    </header>

    <div class="gr-an-rows">
      <div
        v-for="(r, i) in rows"
        :key="r.q"
        class="gr-an-row"
        :style="{ '--i': i }"
      >
        <div class="gr-an-problem">
          <div class="gr-an-q">
            <span class="gr-an-no">0{{ i + 1 }}</span>
            <h2>{{ r.q.slice(0, -1) }}<em>{{ r.q.slice(-1) }}</em></h2>
          </div>
          <p class="gr-an-why">{{ r.why }}</p>
        </div>

        <svg class="gr-an-arrow" viewBox="0 0 92 16" aria-hidden="true">
          <line x1="0" y1="8" x2="77" y2="8" />
          <path d="M77 3 L87 8 L77 13 Z" />
        </svg>

        <div class="gr-an-answer">
          <h3>{{ r.a }}</h3>
          <div class="gr-an-check"><i />对应成果已在展演中逐项验证</div>
        </div>
      </div>
    </div>

    <footer class="gr-an-foot">
      <span>当初的三个问题，如今各有一个可验证的答案</span>
      <span>03 / 03 ANSWERED</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const rows = [
  {
    q: '覆盖难',
    why: '高温浓烟与坍塌风险，人员无法靠近核心区',
    a: '四足平台进了人工不敢进的区域',
  },
  {
    q: '通行难',
    why: '传统控制依赖专家经验，跨障通过性不足',
    a: '强化学习迈过了专家经验的门槛',
  },
  {
    q: '汇聚难',
    why: '断路断网断电，指挥端缺少实时数据',
    a: '一块看板装下了整个巡检现场',
  },
]
</script>

<style scoped>
.gr-answer {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 18px 56px 14px;
}

/* ---------- head ---------- */
.gr-an-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 12px;
}
.gr-an-title {
  margin: 6px 0 0;
  font: 700 2rem/1.05 var(--font-display);
  letter-spacing: -0.04em;
}
.gr-an-title em {
  font-style: normal;
  color: var(--accent);
}
.gr-an-headmeta {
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
.gr-an-headmeta span:first-child {
  color: var(--accent);
}

/* ---------- rows ---------- */
.gr-an-rows {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.gr-an-row {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 2.5fr 92px 5.3fr;
  align-items: center;
  gap: 20px;
  padding: 6px 0;
  border-bottom: 1px solid var(--line);
}
.gr-an-problem {
  min-width: 0;
}
.gr-an-q {
  display: flex;
  align-items: baseline;
  gap: 11px;
}
.gr-an-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-an-q h2 {
  margin: 0;
  font: 700 1.48rem/1.1 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-an-q h2 em {
  font-style: normal;
  color: var(--accent);
}
.gr-an-why {
  margin: 7px 0 0;
  max-width: 262px;
  font: 500 0.78rem/1.55 var(--font-body);
  color: var(--fg-dim);
}

/* arrow between problem and answer */
.gr-an-arrow {
  width: 100%;
  height: 16px;
  overflow: visible;
}
.gr-an-arrow line {
  stroke: var(--accent);
  stroke-width: 1.4;
}
.gr-an-arrow path {
  fill: var(--accent);
}

/* answer side — no card, just type */
.gr-an-answer {
  min-width: 0;
}
.gr-an-answer h3 {
  margin: 0;
  font: 700 1.3rem/1.18 var(--font-display);
  letter-spacing: -0.02em;
}
.gr-an-check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-an-check i {
  flex: none;
  width: 5px;
  height: 5px;
  background: var(--good);
}

/* ---------- foot ---------- */
.gr-an-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 9px;
  font: 500 0.65rem/1.4 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}
.gr-an-foot span:first-child { font-size: 0.78rem; letter-spacing: 0.02em; }
.gr-an-foot span:last-child {
  color: rgba(255, 255, 255, 0.26);
  white-space: nowrap;
}

/* ---------- entrance ---------- */
.gr-answer.is-active .gr-an-row {
  animation: gr-an-in 0.46s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(80ms + var(--i) * 100ms);
}
.gr-answer.is-active .gr-an-arrow {
  animation: gr-an-draw 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(220ms + var(--i) * 100ms);
}
@keyframes gr-an-in {
  from {
    opacity: 0;
    transform: translateX(-12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes gr-an-draw {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}

@media print {
  .gr-answer.is-active .gr-an-row,
  .gr-answer.is-active .gr-an-arrow {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-answer.is-active .gr-an-row,
  .gr-answer.is-active .gr-an-arrow {
    animation: none !important;
  }
}
</style>
