<template>
  <div class="gyc" :class="{ 'is-active': isActive }">
    <p class="gyc-kicker"><i aria-hidden="true" /><b>01</b><span>数据采集与清洗</span></p>

    <div class="gyc-body">
      <section class="gyc-left">
        <div class="gyc-block">
          <div class="gyc-h"><b>采集</b><em>COLLECT</em></div>
          <ul class="gyc-list">
            <li>实景实拍采集</li>
            <li>合规公开火灾素材</li>
            <li>火灾开源数据集</li>
          </ul>
        </div>
        <div class="gyc-block">
          <div class="gyc-h"><b>清洗</b><em>CLEAN</em></div>
          <p class="gyc-p">
            筛选原始样本，剔除模糊、曝光异常、重复与无效图片，移除版权风险素材。
          </p>
        </div>
      </section>

      <section class="gyc-right" aria-label="采集与清洗示意">
        <div class="gyc-grid">
          <figure
            v-for="(p, i) in photos"
            :key="p.src"
            class="gyc-cell"
            :class="{
              on: shown > i,
              bad: badSet.includes(i) && step >= 8,
            }"
            :style="{ '--i': i }"
          >
            <img :src="p.src" :alt="p.cap" />
            <span class="gyc-x" aria-hidden="true" />
          </figure>

          <div class="gyc-cell gyc-sum" :class="{ on: step >= 7 }">
            <b>清洗完成</b>
            <em>剩余样本进入 dataset</em>
          </div>
        </div>
        <div class="gyc-cap">
          <span>采集原始素材</span>
          <i aria-hidden="true" />
          <span>剔除模糊 / 重复 / 侵权 → 进入数据集</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const photos = [
  { src: '/media/p28-1.jpg', cap: '训练过程' },
  { src: '/media/p28-2.jpg', cap: '标注与采集' },
  { src: '/media/p28-3.jpg', cap: '模型调试' },
  { src: '/media/p28-4.jpg', cap: '现场采集' },
  { src: '/media/p28-5.jpg', cap: '实机联调' },
]
const badSet = [3]

const step = ref(0)
const shown = ref(0)
let timer: number | undefined

function tick() {
  if (!isActive.value) return
  step.value += 1
  shown.value = Math.min(5, step.value)
  if (step.value >= 12) {
    step.value = 0
    shown.value = 0
  }
}

watch(isActive, (on) => { if (on) { step.value = 0; shown.value = 0 } })
onMounted(() => { timer = window.setInterval(tick, 420) })
onBeforeUnmount(() => { if (timer) window.clearInterval(timer) })
</script>

<style scoped>
.gyc {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 12px;
}

.gyc-kicker {
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.gyc-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gyc-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gyc-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gyc-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
  gap: 30px;
  padding-top: 16px;
}

.gyc-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
  min-height: 0;
}
.gyc-h {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gyc-h b {
  font: 700 1.06rem/1.2 var(--font-display);
  color: var(--fg);
}
.gyc-h em {
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gyc-list {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gyc-list li {
  position: relative;
  margin: 0;
  padding-left: 16px;
  font: 500 0.9rem/1.45 var(--font-body);
  color: var(--fg);
}
.gyc-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 7px;
  height: 7px;
  background: var(--accent);
}
.gyc-p {
  margin: 12px 0 0;
  max-width: none;
  font: 500 0.86rem/1.6 var(--font-body);
  color: var(--fg-dim);
}

.gyc-right {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.gyc-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.gyc-cell {
  position: relative;
  margin: 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #12181c;
  opacity: 0;
  transform: scale(1.1);
  transition: opacity 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), filter 0.4s ease;
}
.gyc-cell.on { opacity: 1; transform: none; }
.gyc-cell.bad {
  filter: grayscale(0.9) brightness(0.55);
}
.gyc-sum {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-align: center;
  background: rgba(255, 90, 31, 0.08);
  border-color: rgba(255, 90, 31, 0.35);
}
.gyc-sum b {
  font: 700 0.94rem/1.2 var(--font-display);
  color: var(--accent);
}
.gyc-sum em {
  font: 500 0.78rem/1.3 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
}

.gyc-cell img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gyc-x {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background:
    linear-gradient(45deg, transparent 46%, #ff5a1f 46% 54%, transparent 54%),
    linear-gradient(-45deg, transparent 46%, #ff5a1f 46% 54%, transparent 54%);
}
.gyc-cell.bad .gyc-x { opacity: 0.95; }

.gyc-cap {
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gyc-cap i {
  flex: 1;
  height: 1px;
  background: var(--line);
}
</style>
