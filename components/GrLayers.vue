<template>
  <div class="gr-layers" :class="{ 'is-active': isActive }" :data-active="active" :data-cur="cur">
    <header class="gr-layers-head">
      <h1 class="gr-layer-title"><em>01</em>技术架构</h1>
    </header>

    <div class="gr-layers-stage">
      <svg viewBox="0 0 660 480" role="img" aria-label="技术架构示意">
        <defs>
          <marker id="gr-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--good)" opacity="0.7" />
          </marker>
        </defs>

        <!-- ground reference -->
        <polygon
          :points="poly([[0, 0, -14], [W, 0, -14], [W, D, -14], [0, D, -14]])"
          fill="none"
          stroke="#384249"
          stroke-width="1"
          stroke-dasharray="3 6"
          opacity="0.7"
        />

        <!-- data flow connectors -->
        <line :x1="linkX" :y1="linkY[0]" :x2="linkX" :y2="linkY[1]" stroke="var(--good)" stroke-width="1.2" stroke-dasharray="4 5" marker-end="url(#gr-arrow)" opacity="0.45" />
        <line :x1="linkX" :y1="linkY[1]" :x2="linkX" :y2="linkY[2]" stroke="var(--good)" stroke-width="1.2" stroke-dasharray="4 5" marker-end="url(#gr-arrow)" opacity="0.45" />

        <g
          v-for="(s, i) in slabs"
          :key="s.no"
          class="gr-iso-slab"
          :style="{ '--i': i }"
        >
          <!-- left face -->
          <polygon
            :points="poly([[0, D, s.z], [W, D, s.z], [W, D, s.z - H], [0, D, s.z - H]])"
            :fill="cur === 3 - i ? 'var(--accent-deep)' : '#1d282f'"
            :stroke="cur === 3 - i ? '#ff8a5c' : '#384249'"
            stroke-width="1"
          />
          <!-- right face -->
          <polygon
            :points="poly([[W, 0, s.z], [W, D, s.z], [W, D, s.z - H], [W, 0, s.z - H]])"
            :fill="cur === 3 - i ? '#b83c0f' : '#192329'"
            :stroke="cur === 3 - i ? '#ff8a5c' : '#384249'"
            stroke-width="1"
          />
          <!-- top face -->
          <polygon
            :points="poly([[0, 0, s.z], [W, 0, s.z], [W, D, s.z], [0, D, s.z]])"
            :fill="cur === 3 - i ? 'var(--accent)' : '#28343d'"
            :stroke="cur === 3 - i ? '#ffb394' : '#4e5b65'"
            stroke-width="1.4"
          />

          <!-- callout leader: slab right corner → label column -->
          <line
            :x1="anchor(i)[0]"
            :y1="anchor(i)[1]"
            :x2="labelX - 6"
            :y2="anchor(i)[1]"
            :stroke="cur === 3 - i ? 'var(--accent)' : '#4e5b65'"
            stroke-width="1"
          />

          <!-- index -->
          <text
            :x="labelX"
            :y="anchor(i)[1] - 6"
            font-family="Space Mono, monospace"
            font-size="20px"
            font-weight="700"
            letter-spacing="1"
            :fill="cur === 3 - i ? 'var(--accent)' : '#6f7b82'"
            style="font-size: 20px;"
          >{{ s.no }}</text>

          <!-- layer name (Chinese) -->
          <text
            :x="labelX + 33"
            :y="anchor(i)[1] - 6"
            font-weight="700"
            :fill="cur === 3 - i ? '#eef1f2' : '#9aa5ac'"
            style="font-family: var(--font-display); font-size: 24px;"
          >{{ s.cn }}</text>

        </g>
      </svg>
    </div>

    <div class="gr-layer-panel">
      <div class="gr-layer-list">
        <div
          v-for="(l, i) in layers"
          :key="l.cn"
          class="gr-layer-item"
          :class="{ on: cur === i + 1 }"
        >
          <div class="gr-layer-no">0{{ i + 1 }}</div>
          <div>
            <div class="gr-layer-name">{{ l.cn }}</div>
            <div class="gr-layer-desc">{{ l.desc }}</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

// Layer 1 is highlighted on arrival; each click advances the focus.
const cur = computed(() => Math.min(props.active + 1, 3))

const W = 260
const D = 140
const H = 22
const OX = 160
const OY = 250

const proj = (x: number, y: number, z: number) => [
  OX + (x - y) * 0.866,
  OY + (x + y) * 0.5 - z,
]

const poly = (pts: Array<[number, number, number]>) =>
  pts.map(p => proj(...p).map(n => n.toFixed(1)).join(',')).join(' ')

// bottom → top, so the painter's order lets each higher slab cover the one below
const slabs = [
  { no: '03', cn: '数据汇聚', en: 'AGGREGATION', z: 0 },
  { no: '02', cn: '多模态边缘感知', en: 'PERCEPTION', z: 120 },
  { no: '01', cn: '仿真训练', en: 'SIMULATION', z: 240 },
]

const layers = [
  { cn: '仿真训练', desc: 'URDF 建模 → MuJoCo 场景 → IK 解出关节角 → PPO 训练步态，训练好的策略再下发实机' },
  { cn: '多模态边缘感知', desc: '实地采图 → 标注成数据集 → 训练 YOLO → 量化部署到 RDK 与狗端摄像头，边端实时识别' },
  { cn: '数据汇聚', desc: 'RDK、机器狗、操作端组局域网 → 分光器镜像流量 → 交换机汇聚 → 看板统一呈现' },
]

// Labels sit in a callout column on the right of the stack, so a 7-character
// Chinese name and its English tag never run into each other or off the slab.
const labelX = 416
const anchor = (i: number) => proj(W, 0, slabs[i].z)
const linkX = proj(W, D / 2, 0)[0] + 18
const linkY = slabs.map(s => proj(W, D / 2, s.z)[1])
</script>

<style scoped>
/* The figure and the panel share one fixed row, so neither can push past the
   footer strip; the selection note takes its own full-width row underneath. */
.gr-layers {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  gap: 8px 26px;
}
.gr-layers-head {
  grid-column: 1 / -1;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.gr-layers-stage {
  min-height: 0;
}

.gr-layers-stage svg {
  width: 100%;
  height: 100%;
  display: block;
}

.gr-layers .gr-layer-panel {
  min-height: 0;
}

.gr-layers .gr-layer-title {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 0 0 12px;
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gr-layers .gr-layer-title em {
  font: 700 1.05rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: var(--accent);
}

/* all three layers stay readable; only the focused one is at full brightness */
.gr-layers .gr-layer-item {
  padding: 5px 0;
  opacity: 0.62;
}

.gr-layers .gr-layer-item.on {
  opacity: 1;
}

.gr-layers .gr-layer-no {
  font: 700 0.65rem/1.5 var(--font-mono);
}

.gr-layers .gr-layer-name {
  font-size: 1rem;
  line-height: 1.15;
}


.gr-layers .gr-layer-item .gr-layer-desc,
.gr-layers .gr-layer-item.on .gr-layer-desc {
  max-height: none;
  margin-top: 3px;
  overflow: visible;
  font: 500 0.78rem/1.25 var(--font-body);
  color: var(--fg-dim);
}

/* the old print/export rule hid every non-focused description */
.gr-layers .gr-layer-item:not(.on) .gr-layer-desc {
  display: block !important;
}


</style>
