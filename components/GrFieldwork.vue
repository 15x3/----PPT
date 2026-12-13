<template>
  <div class="gfl" :class="{ 'is-active': isActive }">
    <p class="gfl-kicker"><i aria-hidden="true" /><b>03</b><span>实地调研</span></p>

    <div class="gfl-body">
      <section class="gfl-gallery" aria-label="实地调研影像">
        <div class="gfl-stage">
          <img
            v-for="(g, i) in photos"
            :key="g.src"
            class="gfl-frame"
            :class="{ on: i === idx, past: i < idx }"
            :src="g.src"
            :alt="g.cap"
          />
          <span class="gfl-tag">{{ photos[idx] ? photos[idx].cap : '' }}</span>
        </div>

      </section>

      <ol class="gfl-steps">
        <li v-for="(s, i) in steps" :key="s.no" :style="{ '--i': i }">
          <em>{{ s.no }}</em>
          <div>
            <b>{{ s.name }}</b>
            <p>{{ s.desc }}</p>
          </div>
        </li>
      </ol>
    </div>

    <div class="gfl-wall" aria-hidden="true">
      <img
        v-for="(g, i) in photos"
        :key="`w-${g.src}`"
        class="gfl-thumb"
        :class="{ on: i < idx }"
        :src="g.src"
        alt=""
      />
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

const idx = ref(0)
let timer: number | undefined

function tick() {
  if (!isActive.value) return
  if (idx.value < photos.length - 1) idx.value += 1
}

onMounted(() => { timer = window.setInterval(tick, 2200) })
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
  display: grid;
  grid-template-columns: 448px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 36px;
  padding: 20px 0 22px;
}

.gfl-gallery {
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.gfl-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #12181c;
}
.gfl-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #0e1418;
  opacity: 0;
  transform: scale(1.06);
  transition: opacity 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  filter: saturate(0.98) contrast(1.02);
}
.gfl-frame.on { opacity: 1; transform: none; }
.gfl-frame.past { opacity: 0; }

.gfl-tag {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  padding: 5px 9px;
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--ink);
  background: var(--accent);
}

/* the wall of thumbnails the finished frames shrink into */
.gfl-wall {
  flex: none;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-rows: 46px;
  gap: 4px;
  margin-top: 10px;
}
.gfl-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0.12;
  filter: saturate(0.6) brightness(0.7);
  transform: scale(0.86);
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.2, 1.2, 0.4, 1), filter 0.5s ease;
}
.gfl-thumb.on {
  opacity: 0.86;
  transform: none;
  filter: saturate(0.95) brightness(0.95);
}

.gfl-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
}
.gfl-steps li {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  gap: 14px;
  align-items: baseline;
  padding: 16px 0 14px;
  border-top: 1px solid var(--line);
}
.gfl-steps li:last-child { border-bottom: 1px solid var(--line); }
.gfl-steps em {
  font: 700 0.9rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gfl-steps b {
  display: block;
  font: 700 1.15rem/1.2 var(--font-body);
  color: var(--fg);
}
.gfl-steps p {
  margin: 6px 0 0;
  font: 500 0.82rem/1.45 var(--font-body);
  color: var(--fg-dim);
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
