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
            :key="s.short"
            :class="{ on: step === i, done: step > i }"
            :style="{ '--i': i }"
          >
            <span class="gyl-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span>{{ s.detail }}</span>
          </li>
        </ol>
      </section>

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
  { short: '部署', detail: '训练完成，模型放入 JXG / fire-detect' },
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
