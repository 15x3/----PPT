<template>
  <div class="gin" :class="{ 'is-active': isActive }">
    <header class="gin-head">
      <h1 class="gin-title">三大创新</h1>
    </header>

    <div class="gin-grid">
      <article v-for="(c, i) in cards" :key="c.no" class="gin-card" :style="{ '--i': i }">
        <div class="gin-no">{{ c.no }}</div>
        <h2>{{ c.title }}</h2>
        <ul class="gin-list">
          <li v-for="it in c.items" :key="it">{{ it }}</li>
        </ul>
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
    items: [
      '融合视觉识别与多传感器信息',
      '为火灾风险发现与现场判断提供多维感知支撑',
    ],
  },
  {
    no: '02',
    title: '仿真与真机协同验证',
    items: [
      'MuJoCo 仿真环境开展训练与验证',
      '推进 PuppyPi 平台实机测试，衔接到实际应用',
    ],
  },
  {
    no: '03',
    title: '面向救援任务的技能整合',
    items: [
      '感知、运动控制与任务流程整合到机器狗平台',
      '面向巡检、环境观察与辅助救援系统化探索',
    ],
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
  font: 700 1.75rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.gin-card h2 {
  margin: 18px 0 0;
  min-height: 2.6em;
  font: 700 1.42rem/1.25 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gin-list {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.gin-list li {
  position: relative;
  padding-left: 16px;
  font: 500 1.02rem/1.55 var(--font-body);
  color: var(--fg-dim);
}
.gin-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 7px;
  height: 7px;
  background: var(--accent);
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
