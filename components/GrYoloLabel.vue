<template>
  <div class="gyl" :class="{ 'is-active': isActive }">
    <p class="gyl-kicker"><i aria-hidden="true" /><b>02</b><span>数据标注与 YOLO 模型训练</span></p>

    <div class="gyl-body">
      <section class="gyl-right" aria-label="工作流程示意">
        <div class="gyl-flow">
          <i class="gyl-rail" aria-hidden="true" />
          <i class="gyl-pulse" :style="{ top: `${(step + 0.5) * (100 / steps.length)}%` }" aria-hidden="true" />
          <div
            v-for="(s, i) in steps"
            :key="s.short"
            class="gyl-node"
            :class="{ on: step === i, done: step > i }"
          >
            <span class="gyl-node-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="gyl-node-body">
              <b>{{ s.short }}</b>
              <em>{{ s.detail }}</em>
            </div>
          </div>
        </div>
      </section>

      <section class="gyd" aria-label="模型部署到 RDK 与机器狗">
        <div class="gyd-head">
          <b>部署到 RDK · 狗端实时运行</b>
          <em>DEPLOY / REAL-TIME</em>
        </div>

        <div class="gyd-board">
          <svg viewBox="0 0 220 110" aria-hidden="true">
            <rect class="b" x="18" y="16" width="184" height="78" rx="4" />
            <rect class="c" x="82" y="38" width="56" height="36" rx="3" />
            <path class="p" d="M92 16 v-9 M110 16 v-9 M128 16 v-9 M92 94 v9 M110 94 v9 M128 94 v9 M18 40 h-9 M18 56 h-9 M18 72 h-9 M202 40 h9 M202 56 h9 M202 72 h9" />
            <circle class="led" cx="46" cy="40" r="4" />
          </svg>
          <span class="gyd-pt">best.pt → RDK</span>
        </div>

        <div class="gyd-link" aria-hidden="true"><i /></div>

        <figure class="gyd-dog">
          <div class="gyd-detect">
            <svg class="gyd-flame" viewBox="0 0 100 120" aria-hidden="true">
              <defs>
                <radialGradient id="gyd-glow" cx="50%" cy="70%" r="60%">
                  <stop offset="0%" stop-color="#ffb394" stop-opacity="0.55" />
                  <stop offset="60%" stop-color="#ff5a1f" stop-opacity="0.22" />
                  <stop offset="100%" stop-color="#ff5a1f" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="gyd-flame-g" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stop-color="#ff5a1f" />
                  <stop offset="55%" stop-color="#ff9a4d" />
                  <stop offset="100%" stop-color="#ffd9a8" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="100" height="120" fill="url(#gyd-glow)" />
              <path class="f1" d="M50 14 C 68 38, 80 56, 72 78 C 66 96, 54 108, 40 108 C 22 108, 10 92, 14 72 C 18 56, 34 42, 44 24 C 47 32, 50 36, 54 40 C 52 28, 50 20, 50 14 Z" />
              <path class="f2" d="M50 46 C 60 60, 66 72, 60 86 C 55 98, 46 102, 38 98 C 28 92, 26 80, 32 68 C 36 60, 44 54, 50 46 Z" />
            </svg>
            <span class="gyd-box" aria-hidden="true" />
            <span class="gyd-scan" aria-hidden="true" />
            <em>fire 0.94 · 实时</em>
          </div>
        </figure>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const steps = [
  { short: '找图', detail: '打开文件夹，找到火焰图片' },
  { short: '建目录', detail: '新建 dataset，建 images 与 labels' },
  { short: '分数据', detail: '两边各建 train 与 val，图片分好' },
  { short: '标注', detail: '打开标注软件，逐张框选火焰、烟雾' },
  { short: '训练', detail: '标注完成，开始训练' },
  { short: '部署 RDK', detail: '放进 JXG / fire-detect → 迁移上 RDK 开发板' },
]

const step = ref(0)
let timer: number | undefined

function tick() {
  if (!isActive.value) return
  step.value = (step.value + 1) % steps.length
}

watch(isActive, (on) => { if (on) step.value = 0 })
onMounted(() => { timer = window.setInterval(tick, 1900) })
onBeforeUnmount(() => { if (timer) window.clearInterval(timer) })
</script>

<style scoped>
.gyl {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 12px;
}

.gyl-kicker {
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.gyl-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gyl-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gyl-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gyl-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 22px;
  padding-top: 16px;
}


.gyl-right {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #101518;
  padding: 14px 18px;
}

/* ---------- animated workflow ---------- */
.gyl-flow {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-left: 26px;
}
.gyl-rail {
  position: absolute;
  left: 5px;
  top: 8%;
  bottom: 8%;
  width: 2px;
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.15), rgba(255, 90, 31, 0.55), rgba(255, 90, 31, 0.15));
}
.gyl-pulse {
  position: absolute;
  left: 0;
  width: 12px;
  height: 12px;
  margin-top: -6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 14px 4px rgba(255, 90, 31, 0.55);
  transition: top 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gyl-node {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  opacity: 0.5;
  transform: translateX(6px);
  transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.35s ease, background 0.35s ease;
}
.gyl-node.done { opacity: 0.78; transform: none; }
.gyl-node.on {
  opacity: 1;
  transform: none;
  border-color: rgba(255, 90, 31, 0.75);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.16), rgba(255, 90, 31, 0.02) 75%);
}
.gyl-node-no {
  flex: none;
  font: 700 0.84rem/1 var(--font-mono);
  color: var(--accent);
}
.gyl-node-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gyl-node-body b {
  font: 700 0.86rem/1.2 var(--font-display);
  color: var(--fg);
  white-space: nowrap;
}
.gyl-node-body em {
  font: 500 0.78rem/1.28 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gyl-node.on .gyl-node-body em { color: var(--fg); }
</style>

<style scoped>
/* ---------- deployment scene ---------- */
.gyd {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 12px 16px 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #101518;
}
.gyd-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gyd-head b {
  font: 700 0.86rem/1.2 var(--font-display);
  color: var(--fg);
}
.gyd-head em {
  font: 600 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}

.gyd-board {
  position: relative;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 6px;
}
.gyd-board svg { width: 46%; height: auto; overflow: visible; }
.gyd-board .b { fill: none; stroke: #55626b; stroke-width: 1.4; }
.gyd-board .c { fill: rgba(255, 90, 31, 0.14); stroke: var(--accent); stroke-width: 1.4; }
.gyd-board .p { fill: none; stroke: #3d484f; stroke-width: 1.2; }
.gyd-board .led {
  fill: var(--accent);
  animation: gyd-led 1.4s ease-in-out infinite;
}
@keyframes gyd-led {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}
.gyd-pt {
  position: absolute;
  left: 50%;
  bottom: -2px;
  transform: translateX(-50%);
  font: 600 0.72rem/1 var(--font-mono);
  color: var(--accent);
  white-space: nowrap;
}

.gyd-link {
  flex: none;
  height: 26px;
  display: flex;
  justify-content: center;
  position: relative;
}
.gyd-link::before {
  content: '';
  width: 2px;
  height: 100%;
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.5), rgba(255, 90, 31, 0.1));
}
.gyd-link i {
  position: absolute;
  top: 0;
  width: 8px;
  height: 8px;
  margin-top: -4px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px 3px rgba(255, 90, 31, 0.6);
  animation: gyd-flow 1.8s linear infinite;
}
@keyframes gyd-flow {
  from { transform: translateY(0); opacity: 0.2; }
  30%, 70% { opacity: 1; }
  to { transform: translateY(26px); opacity: 0.2; }
}

.gyd-dog {
  position: relative;
  margin: 0;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gyd-detect {
  position: relative;
  aspect-ratio: 1 / 1;
  height: 92%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gyd-flame {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.gyd-flame .f1 {
  fill: url(#gyd-flame-g);
  transform-origin: 50% 92%;
  animation: gyd-flick 1.5s ease-in-out infinite;
}
.gyd-flame .f2 {
  fill: #ffd9a8;
  opacity: 0.85;
  transform-origin: 50% 92%;
  animation: gyd-flick 1.1s ease-in-out infinite reverse;
}
@keyframes gyd-flick {
  0%, 100% { transform: scale(1) rotate(0deg); }
  35% { transform: scale(1.04, 0.96) rotate(-1.6deg); }
  70% { transform: scale(0.97, 1.05) rotate(1.4deg); }
}

.gyd-box {
  position: absolute;
  inset: 6%;
  border: 1.5px solid var(--accent);
  box-shadow: 0 0 14px rgba(255, 90, 31, 0.35) inset;
  opacity: 0;
  animation: gyd-hit 3s ease-in-out infinite;
}
@keyframes gyd-hit {
  0%, 38% { opacity: 0; }
  48%, 88% { opacity: 1; }
  100% { opacity: 0; }
}
.gyd-scan {
  position: absolute;
  top: 6%;
  bottom: 6%;
  left: 6%;
  width: 2px;
  background: linear-gradient(180deg, transparent, #ffb394, transparent);
  opacity: 0.9;
  animation: gyd-sweep 3s ease-in-out infinite;
}
@keyframes gyd-sweep {
  0%, 100% { left: 6%; }
  50% { left: calc(94% - 2px); }
}
.gyd-detect em {
  position: absolute;
  left: 6%;
  top: -2%;
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
  white-space: nowrap;
  opacity: 0;
  animation: gyd-hit 3s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .gyd-board .led, .gyd-link i, .gyd-box, .gyd-scan, .gyd-dog em { animation: none !important; }
  .gyd-box, .gyd-dog em { opacity: 1; }
}
</style>
