<template>
  <div class="gcc" :class="{ 'is-active': isActive }">
    <header class="gcc-head">
      <h2 class="gcc-title">参赛选手<span class="gcc-dot">.</span></h2>
      <p class="gcc-note">四人协同 · 一人一色</p>
    </header>

    <div class="gcc-grid">
      <article
        v-for="(m, i) in crew"
        :key="m.no"
        class="gcc-card"
        :style="{ '--c': m.color, '--i': i }"
      >
        <span class="gcc-no">{{ m.no }}</span>
        <b class="gcc-name">{{ m.name }}</b>
        <span class="gcc-role">{{ m.role }}</span>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const crew = [
  { no: '01', name: '项目经理/机械狗算法工程师', role: '路演与统筹', color: '#ff5a1f' },
  { no: '02', name: '强化学习训练工程师', role: '仿真与实机迁移', color: '#c8f135' },
  { no: '03', name: '人工智能训练师', role: '模型训练与调优', color: '#637b8b' },
  { no: '04', name: '系统集成项目管理工程师', role: '数据看板与集成', color: '#eef1f2' },
]
</script>

<style scoped>
.gcc {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 14px;
  box-sizing: border-box;
}

.gcc-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gcc-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gcc-dot { color: var(--accent); }
.gcc-note {
  margin: 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.gcc-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 16px 0 4px;
}

.gcc-card {
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 18px 24px;
  background: var(--c);
  color: #15171a;
  border: 3px solid #0b0f12;
  box-shadow: 9px 9px 0 rgba(0, 0, 0, 0.55);
  transform: rotate(-1.2deg);
  overflow: hidden;
}
.gcc-card:nth-child(2) { transform: rotate(1deg); }
.gcc-card:nth-child(3) { transform: rotate(0.9deg); }
.gcc-card:nth-child(4) { transform: rotate(-0.8deg); }

.gcc-no {
  font: 700 1.6rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  opacity: 0.7;
}
.gcc-name {
  font: 700 1.7rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
}
.gcc-role {
  font: 700 0.92rem/1.3 var(--font-body);
  letter-spacing: 0.02em;
  opacity: 0.82;
}

.gcc.is-active .gcc-card {
  animation: gcc-in 0.45s cubic-bezier(0.2, 1.1, 0.4, 1) both;
  animation-delay: calc(0.08s + var(--i) * 0.1s);
}
@keyframes gcc-in {
  from { opacity: 0; transform: translateY(14px) scale(0.96) rotate(-1.2deg); }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .gcc-card { animation: none !important; opacity: 1 !important; }
}
</style>
