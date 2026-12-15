<template>
  <div class="gyl" :class="{ 'is-active': isActive }">
    <p class="gyl-kicker"><i aria-hidden="true" /><b>02</b><span>数据标注与 YOLO 模型训练</span></p>

    <div class="gyl-body">
      <section class="gyl-left">
        <p class="gyl-lead">
          按目标检测规范框选火焰、烟雾并分类，生成 YOLO 格式标签文件，搭建项目专属火灾检测数据集。
        </p>

        <ol class="gyl-steps">
          <li
            v-for="(s, i) in steps"
            :key="s"
            :class="{ on: step === i, done: step > i }"
            :style="{ '--i': i }"
          >
            <span class="gyl-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span>{{ s }}</span>
          </li>
        </ol>
      </section>

      <section class="gyl-right" aria-label="标注与训练流程示意">
        <div class="gyl-tree">
          <div class="gyl-tree-h">dataset</div>
          <div class="gyl-row" :class="{ on: step >= 1 }"><i class="dir" />images</div>
          <div class="gyl-row sub" :class="{ on: step >= 2 }"><i class="dir" />train <em>训练图片</em></div>
          <div class="gyl-row sub" :class="{ on: step >= 2 }"><i class="dir" />val <em>测试图片</em></div>
          <div class="gyl-row" :class="{ on: step >= 1 }"><i class="dir" />labels</div>
          <div class="gyl-row sub" :class="{ on: step >= 3 }"><i class="dir" />train <em>txt 标签</em></div>
          <div class="gyl-row sub" :class="{ on: step >= 3 }"><i class="dir" />val <em>txt 标签</em></div>
        </div>

        <div class="gyl-screen">
          <div v-if="step <= 1" class="gyl-file">
            <i class="file" />fire_01.jpg
            <i class="file" />fire_02.jpg
            <i class="file" />fire_03.jpg
          </div>

          <div v-else-if="step <= 3" class="gyl-anno">
            <svg viewBox="0 0 240 130" aria-hidden="true">
              <rect class="ph" x="8" y="8" width="224" height="114" />
              <path class="flame" d="M120 26 c22 24 30 40 24 58 c-4 13 -15 22 -27 22 c-15 0 -26 -11 -27 -25 c-1 -18 9 -27 18 -42 c4 9 9 13 15 16 c-5 -16 -3 -29 -3 -29 z" />
              <rect class="box" x="76" y="16" width="90" height="96" pathLength="100" />
              <text x="82" y="12">fire 0.93</text>
            </svg>
            <span class="gyl-tag">框选火焰 / 烟雾 → 生成 labels</span>
          </div>

          <div v-else-if="step === 4" class="gyl-train">
            <div class="gyl-bar"><i /></div>
            <div class="gyl-train-meta">
              <b>training</b>
              <span>epoch <em>60 / 100</em></span>
              <span>loss <em>0.043</em></span>
            </div>
          </div>

          <div v-else class="gyl-deploy">
            <div class="gyl-path">JXG / fire-detect</div>
            <div class="gyl-model"><i class="file" />best.pt</div>
            <span class="gyl-ok">模型训练完成</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const steps = [
  '打开文件夹，找到火焰图片',
  '新建 dataset，建 images 与 labels',
  '两边各建 train 与 val，图片分好',
  '打开标注软件，逐张框选火焰、烟雾',
  '标注完成，开始训练',
  '训练完成，模型放入 JXG / fire-detect',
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
  grid-template-columns: minmax(0, 380px) minmax(0, 1fr);
  gap: 30px;
  padding-top: 16px;
}

.gyl-left {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.gyl-lead {
  margin: 0;
  max-width: none;
  font: 500 0.86rem/1.6 var(--font-body);
  color: var(--fg-dim);
}
.gyl-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gyl-steps li {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 7px 10px;
  border-left: 2px solid transparent;
  font: 500 0.8rem/1.4 var(--font-body);
  color: var(--fg-dim);
  opacity: 0.62;
  transition: opacity 0.25s ease, border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
}
.gyl-steps li.done { opacity: 0.85; }
.gyl-steps li.on {
  opacity: 1;
  border-left-color: var(--accent);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.14), transparent 70%);
  color: var(--fg);
}
.gyl-no {
  flex: none;
  font: 700 0.78rem/1 var(--font-mono);
  color: var(--accent);
}

.gyl-right {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.gyl-tree {
  flex: none;
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #141a1e;
}
.gyl-tree-h {
  font: 700 0.8rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg);
  margin-bottom: 6px;
}
.gyl-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
  font: 500 0.78rem/1.3 var(--font-mono);
  color: var(--fg-dim);
  opacity: 0.35;
  transition: opacity 0.3s ease, color 0.3s ease;
}
.gyl-row.on { opacity: 1; color: var(--fg); }
.gyl-row.sub { padding-left: 18px; }
.gyl-row em {
  font-style: normal;
  font-size: 0.78rem;
  color: var(--fg-dim);
}
.gyl-row i.dir {
  width: 12px;
  height: 9px;
  background: var(--accent);
  opacity: 0.75;
  flex: none;
}

.gyl-screen {
  flex: 1;
  min-height: 0;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #101518;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.gyl-file {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font: 500 0.8rem/1.3 var(--font-mono);
  color: var(--fg);
}
.gyl-file i.file, .gyl-model i.file {
  display: inline-block;
  width: 10px;
  height: 12px;
  margin-right: 8px;
  background: currentColor;
  clip-path: polygon(0 0, 70% 0, 100% 30%, 100% 100%, 0 100%);
  flex: none;
}

.gyl-anno {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.gyl-anno svg { width: 62%; max-height: 78%; }
.gyl-anno .ph { fill: #0c1114; stroke: rgba(255, 255, 255, 0.1); stroke-width: 1; }
.gyl-anno .flame { fill: rgba(255, 90, 31, 0.82); }
.gyl-anno .box {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: gyl-draw 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
}
@keyframes gyl-draw {
  0% { stroke-dashoffset: 100; }
  70%, 100% { stroke-dashoffset: 0; }
}
.gyl-anno text {
  font: 700 9px/1 var(--font-mono);
  fill: var(--accent);
}
.gyl-tag {
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
}

.gyl-train {
  width: 78%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.gyl-bar {
  height: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #0b0f12;
}
.gyl-bar i {
  display: block;
  height: 100%;
  background: repeating-linear-gradient(90deg, var(--accent) 0 8px, transparent 8px 12px);
  width: 0;
  animation: gyl-fill 3.4s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
}
@keyframes gyl-fill {
  0% { width: 0; }
  80%, 100% { width: 100%; }
}
.gyl-train-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font: 500 0.78rem/1.3 var(--font-mono);
  color: var(--fg-dim);
}
.gyl-train-meta b { color: var(--fg); }
.gyl-train-meta em { font-style: normal; color: var(--accent); }

.gyl-deploy {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.gyl-path {
  font: 700 0.82rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg);
}
.gyl-model {
  display: flex;
  align-items: center;
  padding: 8px 14px;
  border: 1px solid rgba(255, 90, 31, 0.5);
  background: rgba(255, 90, 31, 0.08);
  font: 600 0.82rem/1 var(--font-mono);
  color: var(--fg);
}
.gyl-ok {
  font: 700 0.86rem/1.2 var(--font-body);
  color: var(--accent);
}
</style>
