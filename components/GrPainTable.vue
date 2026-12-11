<template>
  <div class="gpt" :class="{ 'is-active': isActive }">
    <header class="gpt-head">
      <h1 class="gpt-title">四个问题，都有了答案<span>.</span></h1>
    </header>

    <div class="gpt-table" role="table">
      <div class="gpt-row gpt-thead" role="row">
        <span role="columnheader">当初的问题</span>
        <span role="columnheader">现在的做法</span>
      </div>

      <div
        v-for="(r, i) in rows"
        :key="r.q"
        class="gpt-row"
        :class="{ on: step >= i + 1 }"
        :style="{ '--i': i }"
        role="row"
      >
        <div class="gpt-q" role="cell">
          <span class="gpt-no">0{{ i + 1 }}</span>
          <b>{{ r.q }}</b>
        </div>
        <div class="gpt-a" role="cell">
          <svg class="gpt-arrow" viewBox="0 0 40 12" aria-hidden="true">
            <path d="M0 6 H30" />
            <path d="M28 1 L36 6 L28 11 Z" />
          </svg>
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

.gpt-head {
  flex: none;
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

.gpt-table {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  margin-top: 14px;
}

.gpt-row {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  align-items: center;
  border-bottom: 1px solid var(--line);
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
.gpt-thead span:last-child { padding-left: 62px; }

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
  font: 700 1.5rem/1.1 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}

.gpt-a {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-left: 20px;
}
.gpt-arrow {
  flex: none;
  width: 34px;
  height: 12px;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.3;
}
.gpt-arrow path:last-child { fill: var(--accent); stroke: none; }
.gpt-a span {
  font: 500 1.12rem/1.3 var(--font-body);
  color: var(--fg);
}

.gpt-row.on { animation: gpt-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.gpt-row:not(.on):not(.gpt-thead) { opacity: 0; }
@keyframes gpt-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gpt-row { opacity: 1 !important; animation: none !important; }
}
</style>
