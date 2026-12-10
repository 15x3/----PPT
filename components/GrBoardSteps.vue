<template>
  <div class="gbs" :class="{ 'is-active': isActive }">
    <header class="gbs-head">
      <h2 class="gbs-title"><span class="gbs-task">任务七</span> · 看板编写与数据接入<span class="gbs-dot">.</span></h2>
      <p class="gbs-sub">部署四步 · 一步一步把看板接起来</p>
    </header>

    <ol class="gbs-list">
      <li
        v-for="(s, i) in steps"
        :key="s.no"
        class="gbs-step"
        :class="{ on: step >= i, last: i === steps.length - 1 }"
        :style="{ '--i': i }"
      >
        <span class="gbs-no">{{ s.no }}</span>
        <div class="gbs-body">
          <b>{{ s.name }}</b>
          <em>{{ s.desc }}</em>
        </div>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $clicks } = useSlideContext()
const step = computed(() => Number($clicks.value ?? 0) + 1)

const steps = [
  { no: '01', name: '切换专用容器', desc: '默认容器 → 项目专用容器，为后续功能运行做准备' },
  { no: '02', name: '启动 ROS2 主栈', desc: 'SLAM · 底盘 · 雷达驱动逐项拉起' },
  { no: '03', name: '启动视频服务', desc: '摄像头与数据通道就绪，确认底层驱动无遗漏' },
  { no: '04', name: '运行 puppy_monitor', desc: 'VS Code 启动服务，浏览器打开即可查看' },
]
</script>

<style scoped>
.gbs {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 16px;
  box-sizing: border-box;
}

.gbs-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gbs-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
}
.gbs-task, .gbs-dot { color: var(--accent); }
.gbs-sub {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.gbs-list {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 6px 0 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

.gbs-step {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  align-items: center;
  gap: 22px;
  padding: 0 6px;
  border-bottom: 1px solid #242e35;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.45s ease, transform 0.45s ease, background 0.3s ease;
}
.gbs-step.last { border-bottom: 0; }
.gbs-step.on {
  opacity: 1;
  transform: none;
}
.gbs-step:not(.on) + .gbs-step.on { background: linear-gradient(90deg, rgba(255, 90, 31, 0.06), transparent 60%); }

.gbs-no {
  font: 700 2.6rem/1 var(--font-mono);
  letter-spacing: -0.03em;
  color: #414c54;
}
.gbs-step.on .gbs-no { color: var(--accent); }

.gbs-body b {
  display: block;
  font: 700 1.5rem/1.2 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gbs-body em {
  display: block;
  margin-top: 8px;
  font: 500 0.9rem/1.45 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
}

@media print {
  .gbs-step { opacity: 1 !important; transform: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gbs-step { opacity: 1 !important; transform: none !important; transition: none !important; }
}
</style>
