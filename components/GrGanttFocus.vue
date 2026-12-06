<template>
  <div class="gf">
    <header class="gf-head">
      <div class="gf-head-l">
        <div class="gf-eyebrow">WORKFLOW / REAL SCHEDULE · 11 TASKS</div>
        <h1 class="gf-title">十一项任务<span>·</span><em>四人接力</em></h1>
      </div>

      <div class="gf-now" :class="{ on: !!current }">
        <div class="gf-now-no">
          <b>{{ current ? current.no : '—' }}</b><i>/ 11</i>
        </div>
        <div class="gf-now-copy">
          <p>{{ current ? current.name : '按顺序逐项强调' }}</p>
          <em>{{ current ? `${current.laneName} · ${current.role}` : 'CLICK TO ADVANCE' }}</em>
        </div>
      </div>
    </header>

    <div class="gf-axis">
      <span class="gf-axis-key">TIME →</span>
      <div class="gf-axis-track">
        <span
          v-for="n in 11"
          :key="n"
          :style="{ left: `${((n - 0.5) / 11) * 100}%` }"
        >{{ String(n).padStart(2, '0') }}</span>
      </div>
    </div>

    <div class="gf-lanes">
      <div
        v-for="lane in laneRows"
        :key="lane.id"
        class="gf-lane"
        :class="{ on: current && current.laneId === lane.id }"
      >
        <div class="gf-lane-label">
          <span class="gf-lane-no">{{ lane.no }}</span>
          <b>{{ lane.name }}</b>
          <em>{{ lane.role }}</em>
        </div>

        <div class="gf-track">
          <span
            v-for="n in 11"
            :key="n"
            class="gf-grid"
            :style="{ left: `${(n / 11) * 100}%` }"
          />
          <div
            v-for="t in lane.tasks"
            :key="t.no"
            class="gf-bar"
            :class="{
              on: current && current.no === t.no,
              dim: current && current.no !== t.no,
            }"
            :style="{
              left: `calc(${t.slot} * 100% / 11)`,
              width: 'calc(100% / 11 - 4px)',
              '--lane': lane.color,
              '--lane-ink': lane.ink,
            }"
          >
            <span class="gf-bar-no">{{ t.no }}</span>
            <span class="gf-bar-name">{{ t.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()

const lanes = [
  { id: 'host', no: '01', name: '主讲', role: 'PRESENTER', color: '#ff5a1f', ink: '#08090a' },
  { id: 'two', no: '02', name: '二号', role: 'SIM TO REAL', color: '#c8f135', ink: '#08090a' },
  { id: 'three', no: '03', name: '三号', role: '模型训练师', color: '#5b7180', ink: '#eef1f2' },
  { id: 'four', no: '04', name: '四号', role: '数据看板', color: '#eef1f2', ink: '#08090a' },
]

const tasks = [
  { no: '01', name: '交换机配置', laneId: 'four' },
  { no: '02', name: '编写 URDF 模型', laneId: 'three' },
  { no: '03', name: 'IK 值编写', laneId: 'host' },
  { no: '04', name: 'PPO 奖励机制代码编写', laneId: 'two' },
  { no: '05', name: '数据标注与 YOLO 模型训练', laneId: 'three' },
  { no: '06', name: 'PPO 强化学习训练', laneId: 'two' },
  { no: '07', name: 'MuJoCo 仿真测试', laneId: 'host' },
  { no: '08', name: '看板编写 + 数据接入', laneId: 'four' },
  { no: '09', name: '实机测试 + 修正', laneId: 'two' },
  { no: '10', name: 'RDK 运行 YOLO 模型展示', laneId: 'three' },
  { no: '11', name: '数据看板的最终呈现与测试', laneId: 'four' },
]

const laneMap = new Map(lanes.map(l => [l.id, l]))
const placed = tasks.map((t, i) => {
  const lane = laneMap.get(t.laneId)!
  return { ...t, slot: i, laneName: lane.name, role: lane.role }
})
const laneRows = lanes.map(l => ({ ...l, tasks: placed.filter(t => t.laneId === l.id) }))

const current = computed(() => {
  const step = Number($clicks.value ?? 0)
  if (step <= 0) return null
  return placed[Math.min(step, placed.length) - 1]
})
</script>

<style scoped>
.gf {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 34px 48px 30px;
  background: #0a0d0f;
  color: var(--fg);
  overflow: hidden;
}

/* ---------- head ---------- */
.gf-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}
.gf-eyebrow {
  font: 600 0.56rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
}
.gf-title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 8px 0 0;
  font: 700 1.9rem/1.04 var(--font-display);
  letter-spacing: -0.04em;
}
.gf-title span { color: var(--accent); }
.gf-title em {
  font-style: normal;
  font-size: 1rem;
  color: #b9c1c6;
}

.gf-now {
  flex: none;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  min-width: 250px;
  padding-left: 16px;
  border-left: 1px solid var(--line);
  opacity: 0.5;
  transition: opacity 0.2s ease;
}
.gf-now.on { opacity: 1; }
.gf-now-no {
  display: flex;
  align-items: baseline;
  gap: 3px;
}
.gf-now-no b {
  font: 700 2.1rem/0.9 var(--font-mono);
  letter-spacing: -0.04em;
  color: var(--accent);
}
.gf-now-no i {
  font: 500 0.6rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gf-now-copy p {
  margin: 0;
  font: 700 0.92rem/1.25 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gf-now-copy em {
  display: block;
  margin-top: 4px;
  font: 500 0.5rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}

/* ---------- axis ---------- */
.gf-axis {
  flex: none;
  display: grid;
  grid-template-columns: 92px 1fr;
  height: 22px;
  align-items: end;
}
.gf-axis-key {
  padding: 0 0 4px 10px;
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #566169;
}
.gf-axis-track { position: relative; }
.gf-axis-track span {
  position: absolute;
  bottom: 5px;
  transform: translateX(-50%);
  font: 500 0.42rem/1 var(--font-mono);
  color: #4e5960;
}

/* ---------- lanes ---------- */
.gf-lanes {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gf-lane {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 92px 1fr;
  border-top: 1px solid var(--line);
}
.gf-lane-label {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  padding-left: 12px;
  border-right: 1px solid var(--line);
}
.gf-lane-label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 2px;
  background: var(--lane);
}
.gf-lane-no {
  font: 700 0.42rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #6a757c;
}
.gf-lane-label b {
  font: 700 0.76rem/1.1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
  transition: color 0.2s ease;
}
.gf-lane-label em {
  font: 500 0.4rem/1.1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.06em;
  color: #667178;
  white-space: nowrap;
}
.gf-lane.on .gf-lane-label b { color: var(--accent); }

.gf-track {
  position: relative;
  min-width: 0;
  background: #0a0d0f;
}
.gf-grid {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #1a2126;
}

/* ---------- bars ---------- */
.gf-bar {
  position: absolute;
  top: 50%;
  height: 78%;
  min-height: 56px;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 4px 6px;
  background: var(--lane);
  color: var(--lane-ink);
  border: 1px solid rgba(0, 0, 0, 0.24);
  overflow: hidden;
  z-index: 2;
  transition: opacity 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
}
.gf-bar-no {
  font: 700 0.42rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  opacity: 0.72;
}
.gf-bar-name {
  font: 600 0.55rem/1.22 var(--font-body);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.gf-bar.dim { opacity: 0.28; }
.gf-bar.on {
  z-index: 3;
  transform: translateY(-50%) scale(1.05);
  box-shadow: 0 0 0 2px var(--accent), 0 10px 26px rgba(255, 90, 31, 0.34);
}
</style>
