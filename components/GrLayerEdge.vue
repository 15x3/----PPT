<template>
  <div class="gfe" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gfe-head">
      <h2 class="gfe-title"><em>02</em>系统运行流程</h2>
      <p class="gfe-sub">从巡检到看板，一次完整的工作循环</p>
    </header>

    <ol class="gfe-flow">
      <li
        v-for="(s, i) in nodes"
        :key="s.cn"
        class="gfe-step"
        :class="{ on: i < lit, cur: i === lit - 1 }"
        :style="{ '--i': i }"
      >
        <div class="gfe-step-top">
          <span class="gfe-no">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="gfe-dot" />
        </div>
        <b>{{ s.cn }}</b>
        <p>{{ s.desc }}</p>
        <span v-if="i < nodes.length - 1" class="gfe-arrow" aria-hidden="true" />
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()
const lit = computed(() => Math.min(props.active + 1, 5))

const nodes = [
  { cn: '启动机器狗', desc: '运动控制模块驱动机器狗执行巡检任务' },
  { cn: '摄像头采集', desc: '国产 RDK 本地运行 YOLO，识别火焰目标' },
  { cn: 'SLAM 建图', desc: '构建巡检区域地图，整理巡检状态信息' },
  { cn: '局域网传输', desc: '结果、地图与状态数据不依赖外部互联网' },
  { cn: '看板展示', desc: '集中呈现信息，结合现场画面调整后续巡检' },
]
</script>

<style scoped>
.gfe {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 16px;
  box-sizing: border-box;
}

.gfe-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gfe-title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 16px;
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gfe-title em {
  font: 700 1.05rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gfe-sub {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.gfe-flow {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  align-items: stretch;
}
.gfe-step {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 22px 22px 20px 20px;
  border-right: 1px solid var(--line);
  opacity: 0.34;
  transition: opacity 0.3s ease, background 0.3s ease;
}
.gfe-step:last-child { border-right: 0; }
.gfe-step.on { opacity: 1; }
.gfe-step.cur {
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.1), transparent 70%);
}
.gfe-step-top {
  position: absolute;
  left: 20px;
  right: 22px;
  top: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gfe-no {
  font: 700 1.15rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: #6f7b82;
}
.gfe-step.on .gfe-no { color: var(--accent); }
.gfe-dot {
  width: 9px;
  height: 9px;
  border: 1px solid #535f68;
  background: #1a2025;
}
.gfe-step.on .gfe-dot { background: var(--good); border-color: var(--good); }
.gfe-step.cur .gfe-dot { background: var(--accent); border-color: var(--accent); }

.gfe-step b {
  display: block;
  margin-top: 0;
  font: 700 1.28rem/1.2 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gfe-step p {
  margin: 10px 0 0;
  font: 500 0.86rem/1.55 var(--font-body);
  color: var(--fg-dim);
}

.gfe-arrow {
  position: absolute;
  right: -6px;
  top: 46%;
  width: 12px;
  height: 12px;
  border-top: 1px solid #5e6c75;
  border-right: 1px solid #5e6c75;
  transform: rotate(45deg);
  background: #0d1215;
  z-index: 2;
}
.gfe-step.on .gfe-arrow { border-color: var(--accent); }

@media (prefers-reduced-motion: reduce) {
  .gfe-step { transition: none; }
}
</style>
