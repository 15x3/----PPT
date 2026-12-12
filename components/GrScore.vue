<template>
  <div class="gr-score" :class="{ 'is-active': isActive }">
    <header class="gr-score-head">
      <h1 class="gr-score-title">一组数据看落地<span>.</span></h1>
      <p class="gr-score-note">仿真 + 实机 · 全流程记录</p>
    </header>

    <div class="gr-score-grid">
      <article v-for="(m, i) in metrics" :key="m.k" class="gr-score-cell" :style="{ '--i': i }">
        <div class="gr-score-v">{{ m.v }}<i>{{ m.u }}</i></div>
        <div class="gr-score-k">{{ m.k }}</div>
        <div class="gr-score-d">{{ m.d }}</div>
      </article>
    </div>

    <footer class="gr-score-foot">
      <i />
      <span>数据来源：仿真训练日志、实测里程记录、火焰告警演练记录</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const metrics = [
  { k: '仿真训练', d: '累计强化学习规模', v: '100', u: '万步' },
  { k: '实机巡测', d: '真实地面累计里程', v: '2', u: '公里+' },
  { k: '火焰告警演练', d: '全流程演练次数', v: '20', u: '次' },
  { k: '演练成功率', d: '告警与返航全部通过', v: '100', u: '%' },
]
</script>

<style scoped>
.gr-score {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 16px;
  box-sizing: border-box;
}

.gr-score-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-score-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gr-score-title span { color: var(--accent); }
.gr-score-note {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-score-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: center;
  padding: 8px 0;
}
.gr-score-cell {
  min-width: 0;
  padding: 10px 22px 10px 0;
  border-right: 1px solid var(--line);
}
.gr-score-cell:last-child { border-right: 0; }
.gr-score-cell + .gr-score-cell { padding-left: 26px; }

.gr-score-v {
  font: 700 3.6rem/1 var(--font-display);
  letter-spacing: -0.05em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-score-v i {
  margin-left: 4px;
  font: 700 1.05rem/1 var(--font-body);
  font-style: normal;
  letter-spacing: 0;
  color: var(--accent);
}
.gr-score-k {
  margin-top: 16px;
  font: 700 1.02rem/1.2 var(--font-body);
  color: var(--fg);
}
.gr-score-d {
  margin-top: 6px;
  font: 500 0.8rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.gr-score-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 9px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 500 0.78rem/1.4 var(--font-body);
  color: #6f7b82;
}
.gr-score-foot i {
  width: 6px;
  height: 6px;
  background: var(--accent);
}

.gr-score.is-active .gr-score-cell {
  animation: gr-score-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.06s * var(--i));
}
@keyframes gr-score-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-score-cell { animation: none !important; }
}
</style>
