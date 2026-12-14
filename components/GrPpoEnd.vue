<template>
  <div class="gr-pe" :class="{ 'is-active': isActive }">
    <header class="pe-head">
      <h2 class="pe-title"><span class="gr-task-no">任务四</span> · 摔倒判定与终止<span class="gr-task-dot">.</span></h2>
    </header>

    <section class="pe-cards" aria-label="三条判定规则">
      <article v-for="(c, i) in rules" :key="c.no" class="pe-card" :style="{ '--i': i }">
        <div class="pe-card-head">
          <span class="pe-no">{{ c.no }}</span>
          <span class="pe-card-title"><b>{{ c.cn }}</b><em>{{ c.en }}</em></span>
        </div>
        <p class="pe-sentence" v-html="c.sentence" />
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const rules = [
  {
    no: '01', cn: '摔倒判定', en: 'FALL',
    sentence: '直立分 &lt; 0.55，或机身低于初始高度 0.15 m → 判定摔倒',
  },
  {
    no: '02', cn: '任务终止', en: 'TERMINATE',
    sentence: '摔倒，或数值爆炸 → 立即终止当前回合',
  },
  {
    no: '03', cn: '时间截断', en: 'TIME LIMIT',
    sentence: '步数到 250 步 → 截断回合，保证每回合等长',
  },
]
</script>

<style scoped>
.gr-pe {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 18px;
  overflow: hidden;
}

/* ---------- head ---------- */
.pe-head {
  flex: none;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.pe-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }

/* ---------- three cards ---------- */
.pe-cards {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  padding: 26px 0 10px;
}

.pe-card {
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 36px 22px 26px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 3px solid var(--accent);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0));
}

.pe-card-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
}
.pe-no {
  font: 700 1.6rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.pe-card-title {
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 1;
}
.pe-card-title b {
  font: 700 1.24rem/1.15 var(--font-display);
  color: var(--fg);
  white-space: nowrap;
}
.pe-card-title em {
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}

.pe-sentence {
  margin: 0;
  max-width: none;
  font: 500 1.18rem/1.85 var(--font-body);
  color: var(--fg);
}

.gr-pe.is-active .pe-card {
  animation: pe-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.08s + var(--i) * 0.1s);
}
@keyframes pe-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .pe-card { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
