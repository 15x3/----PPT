<template>
  <div class="gr-layers" :class="{ 'is-active': isActive }" :data-active="active" :data-cur="cur">
    <div class="gr-layers-stage">
      <svg viewBox="0 0 660 560" role="img" aria-label="三层架构示意">
        <defs>
          <marker id="gr-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--good)" opacity="0.7" />
          </marker>
        </defs>

        <!-- ground reference -->
        <polygon
          :points="poly([[0, 0, -14], [W, 0, -14], [W, D, -14], [0, D, -14]])"
          fill="none"
          stroke="#2f373d"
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
            :fill="cur === 3 - i ? 'var(--accent-deep)' : '#141b20'"
            :stroke="cur === 3 - i ? '#ff8a5c' : '#2f373d'"
            stroke-width="1"
          />
          <!-- right face -->
          <polygon
            :points="poly([[W, 0, s.z], [W, D, s.z], [W, D, s.z - H], [W, 0, s.z - H]])"
            :fill="cur === 3 - i ? '#b83c0f' : '#0f1519'"
            :stroke="cur === 3 - i ? '#ff8a5c' : '#2f373d'"
            stroke-width="1"
          />
          <!-- top face -->
          <polygon
            :points="poly([[0, 0, s.z], [W, 0, s.z], [W, D, s.z], [0, D, s.z]])"
            :fill="cur === 3 - i ? 'var(--accent)' : '#202a31'"
            :stroke="cur === 3 - i ? '#ffb394' : '#46525b'"
            stroke-width="1.4"
          />

          <!-- label -->
          <text
            :x="labelPos(i)[0]"
            :y="labelPos(i)[1] - 6"
            text-anchor="middle"
            :fill="cur === 3 - i ? '#08090a' : '#eef1f2'"
            font-family="Space Mono, monospace"
            font-size="18px"
            font-weight="700"
            style="font-size: 18px;"
          >{{ s.cn }}</text>
          <text
            :x="labelPos(i)[0]"
            :y="labelPos(i)[1] + 14"
            text-anchor="middle"
            :fill="cur === 3 - i ? 'rgba(8,9,10,.72)' : '#8b959c'"
            font-family="Space Mono, monospace"
            font-size="9px"
            letter-spacing="1.2"
            style="font-size: 9px;"
          >{{ s.en }}</text>

          <!-- index tag on the left edge -->
          <text
            x="176"
            :y="labelPos(i)[1] - 2"
            text-anchor="end"
            :fill="cur === 3 - i ? 'var(--accent)' : '#46515a'"
            font-family="Space Mono, monospace"
            font-size="11px"
            letter-spacing="1"
            style="font-size: 11px;"
          >{{ s.no }}</text>
        </g>
      </svg>
    </div>

    <div class="gr-layer-panel">
      <div class="gr-eyebrow">ARCHITECTURE / 03 LAYERS</div>
      <div class="gr-layer-title">三层架构</div>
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
            <div class="gr-layer-en">{{ l.en }}</div>
            <div class="gr-layer-desc">{{ l.desc }}</div>
          </div>
        </div>
      </div>
      <div class="gr-sub" style="margin-top: 18px;">CLICK TO INSPECT · 单层展开 → 内容 → 收回</div>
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
const OX = 330
const OY = 300

const proj = (x: number, y: number, z: number) => [
  OX + (x - y) * 0.866,
  OY + (x + y) * 0.5 - z,
]

const poly = (pts: Array<[number, number, number]>) =>
  pts.map(p => proj(...p).map(n => n.toFixed(1)).join(',')).join(' ')

// bottom → top, so the painter's order lets each higher slab cover the one below
const slabs = [
  { no: '03', cn: '数据汇聚', en: 'AGGREGATION', z: 0 },
  { no: '02', cn: '边缘感知', en: 'PERCEPTION', z: 120 },
  { no: '01', cn: '仿真训练', en: 'SIMULATION', z: 240 },
]

const layers = [
  { cn: '仿真训练', en: 'LAYER 01 / SIMULATION', desc: 'URDF + MJCF 建模，MuJoCo 场景，IK + PPO 步态训练' },
  { cn: '边缘感知', en: 'LAYER 02 / PERCEPTION', desc: '固定摄像头 + 机器狗视角，ROS2 视频流，YOLO 火焰检测' },
  { cn: '数据汇聚', en: 'LAYER 03 / AGGREGATION', desc: '交换机组建局域网，看板服务器汇总视频、告警、地图、状态' },
]

const labelPos = (i: number) => proj(W / 2, D * 0.8, slabs[i].z)
const linkX = proj(W, D / 2, 0)[0] + 18
const linkY = slabs.map(s => proj(W, D / 2, s.z)[1])
</script>
