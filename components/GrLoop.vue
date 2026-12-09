<template>
  <div
    class="gr-loop"
    :class="{ 'is-active': isActive }"
    :data-active="active"
  >
    <header class="gr-loop-head">
      <div>
        <div class="gr-eyebrow">CLOSED LOOP / FOUR STEPS</div>
        <h2 class="gr-loop-title">全链路闭环<span>.</span></h2>
      </div>
      <div class="gr-loop-progress" aria-label="闭环进度">
        <span
          v-for="i in 4"
          :key="i"
          :class="{ on: lit >= i }"
        />
        <b>STEP 0{{ lit }} / 04</b>
      </div>
    </header>

    <div class="gr-loop-stage">
      <svg
        class="gr-track"
        viewBox="0 0 868 304"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <marker id="gr-loop-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#ff5a1f" />
          </marker>
        </defs>
        <path class="gr-track-base" d="M12 2 H856 V300 H12 Z" />
        <path
          class="gr-track-seg s1"
          :class="{ on: active >= 1 }"
          d="M390 2 H478"
          marker-end="url(#gr-loop-arrow)"
        />
        <path
          class="gr-track-seg s2"
          :class="{ on: active >= 2 }"
          d="M856 135 V173"
          marker-end="url(#gr-loop-arrow)"
        />
        <path
          class="gr-track-seg s3"
          :class="{ on: active >= 3 }"
          d="M478 300 H390"
          marker-end="url(#gr-loop-arrow)"
        />
        <path
          class="gr-track-seg s4"
          :class="{ on: active >= 3 }"
          d="M12 173 V135"
          marker-end="url(#gr-loop-arrow)"
        />
      </svg>

      <article
        v-for="(n, i) in nodes"
        :key="n.cn"
        class="gr-node"
        :class="[`n${i + 1}`, { on: lit > i }]"
        :style="{ '--i': i }"
      >
        <div class="gr-node-head">
          <span class="gr-node-no">0{{ i + 1 }}</span>
          <h3>{{ n.cn }}</h3>
        </div>
        <p>{{ n.l1 }}<br>{{ n.l2 }}</p>
      </article>

      <div class="gr-core" :class="{ full: active >= 3 }">
        <span>全链路</span>
        <span>闭环</span>
        <small>CLOSED LOOP</small>
      </div>
    </div>

    <footer class="gr-loop-foot">
      <span>前期预警</span>
      <i>→</i>
      <span>辅助巡检</span>
      <i>→</i>
      <span>灾情提醒</span>
      <i>→</i>
      <span>机器狗辅助救灾</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

interface LoopNode {
  cn: string
  l1: string
  l2: string
}

const props = defineProps({ active: { type: Number, default: 0 } })

const nodes: LoopNode[] = [
  { cn: '前期预警', l1: '摄像头识别明火', l2: '看板触发告警' },
  { cn: '辅助巡检', l1: '机器狗进入火场', l2: '回传画面与火点' },
  { cn: '灾情提醒', l1: '标识多处着火点', l2: '雷达构建火场地图' },
  { cn: '辅助救灾', l1: '勘测完毕申请返航', l2: '回归正常巡检' },
]

const lit = computed(() => Math.min(props.active + 1, 4))
const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-loop {
  display: grid;
  grid-template-rows: 48px 304px 18px;
  gap: 8px;
  height: 100%;
  padding: 18px 56px 12px;
}

/* ---------- head ---------- */
.gr-loop-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gr-loop-title {
  margin: 2px 0 0;
  font: 700 1.8rem/1 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-loop-title span { color: var(--accent); }
.gr-loop-progress {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 4px;
}
.gr-loop-progress span {
  width: 24px;
  height: 3px;
  background: var(--line);
  transition: background 0.25s ease;
}
.gr-loop-progress span.on { background: var(--accent); }
.gr-loop-progress b {
  margin-left: 5px;
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- stage ---------- */
.gr-loop-stage {
  position: relative;
  width: 100%;
  height: 304px;
}
.gr-track {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.gr-track-base {
  fill: none;
  stroke: #343d44;
  stroke-width: 1;
  stroke-dasharray: 3 6;
}
.gr-track-seg {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.gr-track-seg.on { opacity: 1; }

/* ---------- four nodes ---------- */
.gr-node {
  position: absolute;
  width: 244px;
  height: 94px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  background: #171e22;
  opacity: 0.4;
  transition: opacity 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.gr-node.n1 { left: 40px; top: 10px; }
.gr-node.n2 { right: 40px; top: 10px; }
.gr-node.n3 { right: 40px; bottom: 10px; }
.gr-node.n4 { left: 40px; bottom: 10px; }
.gr-node::before {
  content: '';
  position: absolute;
  left: -1px;
  top: -1px;
  width: 28px;
  height: 2px;
  background: var(--line);
  transition: width 0.25s ease, background 0.25s ease;
}
.gr-node.on {
  opacity: 1;
  border-color: rgba(255, 90, 31, 0.58);
  background: #1c2024;
}
.gr-node.on::before {
  width: 46px;
  background: var(--accent);
}
.gr-node-head {
  display: flex;
  align-items: baseline;
  gap: 9px;
}
.gr-node-no {
  font: 700 1.32rem/1 var(--font-mono);
  letter-spacing: -0.04em;
  color: var(--fg-dim);
  transition: color 0.25s ease;
}
.gr-node.on .gr-node-no { color: var(--accent); }
.gr-node h3 {
  margin: 0;
  font: 700 0.96rem/1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-node p {
  margin: 7px 0 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  transition: color 0.25s ease;
}
.gr-node.on p { color: var(--fg); }

/* ---------- center block ---------- */
.gr-core {
  position: absolute;
  left: 377px;
  top: 95px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 114px;
  height: 114px;
  background: var(--accent);
  color: #15171a;
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.42);
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.gr-core::before {
  content: '';
  position: absolute;
  inset: 5px;
  border: 1px solid rgba(8, 9, 10, 0.5);
  pointer-events: none;
}
.gr-core span {
  font: 700 1.4rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-core small {
  margin-top: 7px;
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: rgba(8, 9, 10, 0.65);
}
.gr-core.full {
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.55);
}

/* ---------- foot ---------- */
.gr-loop-foot {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding-top: 3px;
  border-top: 1px solid var(--line);
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
}
.gr-loop-foot i {
  font: 700 0.65rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}
.gr-loop-foot span:last-child { color: var(--fg); }

/* ---------- motion ---------- */
.gr-loop.is-active .gr-node {
  animation: gr-node-in 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(120ms + var(--i) * 80ms);
}
@keyframes gr-node-in {
  from { transform: translateY(10px); }
  to { transform: none; }
}
.gr-loop.is-active .gr-core {
  animation: gr-core-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 180ms both;
}
@keyframes gr-core-in {
  from { transform: scale(0.9); }
  to { transform: none; }
}

@media print {
  .gr-node {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-track-seg { opacity: 1 !important; }
  .gr-core {
    animation: none !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-loop.is-active .gr-node,
  .gr-loop.is-active .gr-core {
    animation: none !important;
  }
}
</style>
