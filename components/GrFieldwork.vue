<template>
  <div class="gfl" :class="{ 'is-active': isActive }">
    <p class="gfl-kicker"><i aria-hidden="true" /><b>02</b><span>火灾调研</span></p>

    <div class="gfl-body">
      <div class="gfl-grid">
        <figure
          v-for="(g, i) in photos"
          :key="g.src"
          class="gfl-cell"
          :class="{ on: i < shown }"
          :style="{ '--i': i }"
        >
          <img :src="g.src" :alt="g.cap">
        </figure>
      </div>

      <ol class="gfl-steps">
        <li v-for="(s2, i) in steps" :key="s2.no" :style="{ '--i': i }">
          <em>{{ s2.no }}</em>
          <b>{{ s2.name }}</b>
          <p>{{ s2.desc }}</p>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const photos = [
  { src: '/media/p9-1.jpg', cap: '应急管理部指导意见（政策文件）' },
  { src: '/media/p9-2.jpg', cap: '国务院「十四五」国家应急体系规划（政策文件）' },
  { src: '/media/p9-3.jpg', cap: '「十五五」消防科技创新工作指导意见（征求意见稿）' },
  { src: '/media/p9-4.jpg', cap: '全国火灾形势通报（公开数据）' },
  { src: '/media/p9-5.jpg', cap: '实验室 · 方案讨论' },
  { src: '/media/p9-6.jpg', cap: '企业走访 · 进厂' },
  { src: '/media/p9-7.jpg', cap: '企业仓库 · 物料挤占通道' },
  { src: '/media/p9-8.jpg', cap: '企业仓库 · 货架与货物' },
  { src: '/media/p9-9.jpg', cap: '车间 · 夜间作业' },
  { src: '/media/p9-10.jpg', cap: '车间 · 设备与通道' },
  { src: '/media/p9-11.jpg', cap: '车间 · 人员与通道' },
  { src: '/media/p9-12.jpg', cap: '车间 · 现场讨论' },
]

const shown = ref(0)
let timer: number | undefined

function tick() {
  if (!isActive.value) return
  if (shown.value < photos.length) shown.value += 1
}

onMounted(() => {
  if (isActive.value) shown.value = 1
  timer = window.setInterval(tick, 420)
})
onBeforeUnmount(() => { if (timer) window.clearInterval(timer) })

const steps = [
  { no: '01', name: '实地走访', desc: '走进本地服装企业仓库' },
  { no: '02', name: '数据调研', desc: '调阅市政府公开数据' },
  { no: '03', name: '文件研读', desc: '梳理相关政策与技术文件' },
]
</script>

<style scoped>
.gfl {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}

.gfl-kicker {
  max-width: none;
  width: 100%;
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}
.gfl-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gfl-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gfl-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gfl-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 0 6px;
}

/* all twelve photos live on the wall */
.gfl-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.gfl-cell {
  position: relative;
  margin: 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #12181c;
  opacity: 0;
  transform: scale(1.12);
  transition: opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.55s cubic-bezier(0.2, 0.9, 0.3, 1);
}
.gfl-cell.on {
  opacity: 1;
  transform: none;
}
.gfl-cell img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.97) contrast(1.02);
}
.gfl-cell::after {
  content: '';
  position: absolute;
  inset: 0;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  pointer-events: none;
}

/* three steps stay as a compact legend under the wall */
.gfl-steps {
  flex: none;
  margin: 0;
  padding: 12px 0 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  border-top: 1px solid var(--line);
}
.gfl-steps li {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 4px 10px;
  align-items: baseline;
}
.gfl-steps em {
  font: 700 0.8rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gfl-steps b {
  font: 700 1.02rem/1.2 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gfl-steps p {
  grid-column: 2;
  margin: 0;
  max-width: none;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.gfl.is-active .gfl-steps li {
  animation: gfl-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.12s + var(--i) * 0.1s);
}
@keyframes gfl-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gfl-cell { opacity: 1 !important; transform: none !important; }
  .gfl-steps li { animation: none !important; opacity: 1 !important; transform: none !important; }
}
.gfl.is-active .gfl-shot {
  animation: gfl-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gfl.is-active .gfl-steps li {
  animation: gfl-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.18s + var(--i) * 0.14s);
}
@keyframes gfl-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gfl-shot, .gfl-steps li { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
