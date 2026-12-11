<template>
  <div class="gin" :class="{ 'is-active': isActive }">
    <header class="gin-head">
      <h1 class="gin-title">三大创新<span>.</span></h1>
      <p class="gin-note">感知 · 验证 · 整合</p>
    </header>

    <div class="gin-grid">
      <article v-for="(c, i) in cards" :key="c.no" class="gin-card" :style="{ '--i': i }">
        <div class="gin-no">{{ c.no }}</div>
        <h2>{{ c.title }}</h2>
        <p>{{ c.desc }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const cards = [
  {
    no: '01',
    title: '多模态感知融合',
    desc: '融合视觉识别与多传感器信息，为厂区火灾风险发现和现场环境判断提供多维感知支撑。',
  },
  {
    no: '02',
    title: '仿真与真机协同验证',
    desc: '借助 MuJoCo 仿真环境开展训练与验证，推进模型在 PuppyPi 平台的实机测试，探索从仿真到实际应用的衔接。',
  },
  {
    no: '03',
    title: '面向救援任务的技能整合',
    desc: '把感知、运动控制与任务流程整合到机器狗平台，面向巡检、环境观察与辅助救援做系统化探索。',
  },
]
</script>

<style scoped>
.gin {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 16px;
  box-sizing: border-box;
}

.gin-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gin-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gin-title span { color: var(--accent); }
.gin-note {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.gin-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
}
.gin-card {
  display: flex;
  flex-direction: column;
  padding: 26px 26px 20px;
  border-right: 1px solid var(--line);
}
.gin-card:last-child { border-right: 0; }
.gin-card:first-child { padding-left: 0; }

.gin-no {
  font: 700 1.6rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.gin-card h2 {
  margin: 26px 0 0;
  min-height: 2.6em;
  font: 700 1.28rem/1.25 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gin-card p {
  margin: 14px 0 0;
  font: 500 0.88rem/1.65 var(--font-body);
  color: var(--fg-dim);
}

.gin.is-active .gin-card {
  animation: gin-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.1s * var(--i));
}
@keyframes gin-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gin-card { animation: none !important; }
}
</style>
