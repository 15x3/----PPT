<template>
  <div class="gr-gantt" :class="{ 'is-active': isActive }">
    <div class="gr-gantt-main">
      <header class="gr-gantt-head">
        <div class="gr-gantt-head-l">
          <div class="gr-eyebrow">WORKFLOW / REAL SCHEDULE</div>
          <h1 class="gr-gantt-title">
            <em>02</em>十一项工作任务<span>.</span>
          </h1>
        </div>
      </header>

      <div class="gr-gantt-total">
        <div class="gr-gantt-total-label">
          <b>总链路</b>
          <span>FULL CHAIN</span>
        </div>
        <div class="gr-gantt-total-track">
          <div class="gr-gantt-total-main">
            <span class="gr-gantt-total-copy"><b>12</b>整体演示<span>· 全员</span></span>
            <span class="gr-gantt-total-hint">11 TASKS → 1 CHAIN</span>
          </div>
          <div class="gr-gantt-segs">
            <span
              v-for="t in placed"
              :key="t.no"
              class="gr-gantt-seg"
              :style="{ '--lane': t.lane.color, '--i': t.slot }"
            ><i /></span>
          </div>
        </div>
      </div>

      <div class="gr-gantt-chart">
        <div class="gr-gantt-axis">
          <span class="gr-gantt-axis-key">TIME →</span>
          <div class="gr-gantt-axis-track">
            <span
              v-for="n in 11"
              :key="n"
              :style="{ left: `${((n - 0.5) / 11) * 100}%` }"
            >{{ String(n).padStart(2, '0') }}</span>
          </div>
        </div>

        <div class="gr-gantt-lanes">
          <div
            v-for="(lane, li) in laneRows"
            :key="lane.id"
            class="gr-gantt-lane"
            :style="{ '--lane': lane.color, '--i': li }"
          >
            <div class="gr-gantt-lane-label">
              <span class="gr-gantt-lane-no">{{ lane.no }}</span>
              <b>{{ lane.name }}</b>
              <em :class="{ 'is-cjk': isCjk(lane.role) }">{{ lane.role }}</em>
            </div>
            <div class="gr-gantt-track">
              <span
                v-for="n in 11"
                :key="n"
                class="gr-gantt-grid"
                :style="{ left: `${(n / 11) * 100}%` }"
              />
              <div
                v-for="t in lane.tasks"
                :key="t.no"
                class="gr-gantt-bar"
                :style="{
                  left: `calc(${t.slot} * 100% / 11)`,
                  width: 'calc(100% / 11 - 2px)',
                  '--lane': lane.color,
                  '--lane-ink': lane.ink,
                  '--i': t.slot,
                }"
              >
                <span class="gr-gantt-bar-name"><i>{{ t.no }}</i> {{ t.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="gr-gantt-merge" aria-hidden="true" />
      </div>

      <div class="gr-gantt-foot">
        <span class="gr-gantt-legend">
          <span v-for="l in lanes" :key="l.id"><i :style="{ background: l.color }" />{{ l.name }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const lanes = [
  { id: 'host', no: '01', name: '主讲', role: 'PRESENTER', color: '#ff5a1f', ink: '#15171a' },
  { id: 'two', no: '02', name: '二号', role: 'SIM TO REAL', color: '#c8f135', ink: '#15171a' },
  { id: 'three', no: '03', name: '三号', role: '模型训练师', color: '#637b8b', ink: '#eef1f2' },
  { id: 'four', no: '04', name: '四号', role: '数据看板', color: '#eef1f2', ink: '#15171a' },
]

const tasks = [
  { no: '01', name: '交换机配置', laneId: 'four' },
  { no: '02', name: 'URDF 建模', laneId: 'three' },
  { no: '03', name: 'IK 值编写', laneId: 'host' },
  { no: '04', name: 'PPO 奖励编写', laneId: 'two' },
  { no: '05', name: '标注与训练', laneId: 'three' },
  { no: '06', name: 'PPO 强化学习训练', laneId: 'two' },
  { no: '07', name: '看板与接入', laneId: 'four' },
  { no: '08', name: 'MuJoCo 仿真测试', laneId: 'host' },
  { no: '09', name: 'RDK 跑 YOLO', laneId: 'three' },
  { no: '10', name: '实机测试修正', laneId: 'two' },
  { no: '11', name: '看板呈现', laneId: 'four' },
]

const isCjk = (s: string) => /[\u4e00-\u9fff]/.test(s)

const laneMap = new Map(lanes.map(l => [l.id, l]))
const placed = tasks.map((t, i) => ({ ...t, slot: i, lane: laneMap.get(t.laneId)! }))
const laneRows = lanes.map(l => ({ ...l, tasks: placed.filter(t => t.laneId === l.id) }))
</script>

<style scoped>
.gr-gantt {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 10px 56px 4px;
}

.gr-gantt-main {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

/* ---------- head ---------- */
.gr-gantt-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  min-width: 0;
}

.gr-gantt-head-l { min-width: 0; }

.gr-gantt-title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 3px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 2.1rem;
  line-height: 1.02;
  letter-spacing: -0.035em;
  white-space: nowrap;
}

.gr-gantt-title span {
  color: var(--accent);
}

.gr-gantt-title em {
  margin-right: 14px;
  font: 700 1.05rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: var(--accent);
}

/* ---------- total chain ---------- */
.gr-gantt-total {
  flex: none;
  height: 34px;
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  margin-top: 7px;
  border: 1px solid #343f48;
  background: #171e22;
}

.gr-gantt-total-label {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  padding-left: 8px;
  background: #1a2025;
  border-right: 1px solid var(--line);
}

.gr-gantt-total-label b {
  font: 700 0.78rem/1 var(--font-body);
  color: var(--fg);
}

.gr-gantt-total-label span {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0;
  color: #6e7a82;
}

.gr-gantt-total-track {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gr-gantt-total-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 0;
  padding: 0 10px;
}

.gr-gantt-total-copy {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font: 700 0.78rem/1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.gr-gantt-total-copy b {
  font: 700 0.96rem/1 var(--font-mono);
  color: var(--accent);
}

.gr-gantt-total-copy span {
  font: 500 0.78rem/1 var(--font-body);
  letter-spacing: 0.02em;
  color: #849097;
}

.gr-gantt-total-hint {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #606c74;
  white-space: nowrap;
}

.gr-gantt-segs {
  flex: 0 0 4px;
  display: flex;
  gap: 1px;
}

.gr-gantt-seg {
  position: relative;
  flex: 1;
  min-width: 0;
  background: #232d34;
  overflow: hidden;
}

.gr-gantt-seg i {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--lane);
  transform: scaleX(0);
  transform-origin: left center;
}

/* ---------- time axis ---------- */
.gr-gantt-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 6px;
}

.gr-gantt-axis {
  flex: 0 0 17px;
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
}

.gr-gantt-axis-key {
  display: flex;
  align-items: flex-end;
  padding: 0 0 3px 8px;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #5e6a73;
}

.gr-gantt-axis-track {
  position: relative;
}

.gr-gantt-axis-track span {
  position: absolute;
  bottom: 3px;
  transform: translateX(-50%);
  font: 500 0.65rem/1 var(--font-mono);
  color: #56626a;
}

/* ---------- lanes ---------- */
.gr-gantt-lanes {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.gr-gantt-lane {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  border-top: 1px solid var(--line);
  clip-path: inset(0 100% 0 0);
}

.gr-gantt-lane-label {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  padding-left: 10px;
  border-right: 1px solid var(--line);
}

.gr-gantt-lane-label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: var(--lane);
}

.gr-gantt-lane-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: #737f87;
}

.gr-gantt-lane-label b {
  font: 700 0.78rem/1.05 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.gr-gantt-lane-label em {
  font: 500 0.65rem/1.08 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.02em;
  color: #95a0a8;
  white-space: normal;
  overflow-wrap: anywhere;
}

.gr-gantt-lane-label em.is-cjk {
  font: 500 0.78rem/1.05 var(--font-body);
  letter-spacing: 0.01em;
}

.gr-gantt-track {
  position: relative;
  min-width: 0;
  background: #161c21;
}

.gr-gantt-grid {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #232d34;
}

.gr-gantt-bar {
  position: absolute;
  top: 50%;
  display: grid;
  align-content: center;
  height: 64px;
  transform: translateY(-50%);
  z-index: 2;
  padding: 5px 3px;
  background: var(--lane);
  color: var(--lane-ink);
  border: 1px solid rgba(0, 0, 0, 0.24);
  clip-path: inset(0 100% 0 0);
}

.gr-gantt-bar-name {
  display: block;
  font: 600 0.78rem/1.06 var(--font-body);
  overflow-wrap: anywhere;
  text-wrap: pretty;
}

.gr-gantt-bar-name i {
  margin-right: 3px;
  font: 700 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.02em;
  opacity: 0.55;
}

/* ---------- footer: legend only ---------- */
.gr-gantt-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 6px;
}

.gr-gantt-legend {
  display: flex;
  gap: 14px;
}

.gr-gantt-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font: 600 0.78rem/1 var(--font-body);
  letter-spacing: 0.01em;
  color: #9aa5ac;
}

.gr-gantt-legend i {
  width: 8px;
  height: 8px;
}

/* ---------- animation timeline ---------- */
.gr-gantt.is-active .gr-gantt-lane {
  animation: gr-gantt-lane-in 0.36s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(80ms + var(--i) * 140ms);
}

@keyframes gr-gantt-lane-in {
  to { clip-path: inset(0 0 0 0); }
}

.gr-gantt.is-active .gr-gantt-bar {
  animation: gr-gantt-bar-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(900ms + var(--i) * 100ms);
}

@keyframes gr-gantt-bar-in {
  to { clip-path: inset(0 0 0 0); }
}

.gr-gantt-merge {
  position: absolute;
  left: 88px;
  top: 17px;
  bottom: 0;
  width: 1px;
  z-index: 5;
  background: var(--accent);
  opacity: 0;
  pointer-events: none;
}

.gr-gantt.is-active .gr-gantt-merge {
  animation: gr-gantt-merge-scan 1.7s cubic-bezier(0.3, 0.7, 0.3, 1) 2500ms both;
}

@keyframes gr-gantt-merge-scan {
  0% { left: 88px; opacity: 0; }
  6% { opacity: 0.9; }
  94% { opacity: 0.9; }
  100% { left: calc(100% - 1px); opacity: 0; }
}

.gr-gantt.is-active .gr-gantt-seg i {
  animation: gr-gantt-seg-in 0.14s linear both;
  animation-delay: calc(2500ms + var(--i) * 150ms);
}

@keyframes gr-gantt-seg-in {
  to { transform: scaleX(1); }
}

.gr-gantt.is-active .gr-gantt-total {
  animation: gr-gantt-total-on 0.3s ease 4200ms forwards;
}

@keyframes gr-gantt-total-on {
  to { border-color: var(--accent); }
}

@media (prefers-reduced-motion: reduce) {
  .gr-gantt.is-active .gr-gantt-lane,
  .gr-gantt.is-active .gr-gantt-bar,
  .gr-gantt.is-active .gr-gantt-seg i,
  .gr-gantt.is-active .gr-gantt-total {
    animation: none !important;
  }

  .gr-gantt-lane,
  .gr-gantt-bar {
    clip-path: none !important;
  }

  .gr-gantt-seg i {
    transform: scaleX(1) !important;
  }

  .gr-gantt-merge {
    display: none;
  }

  .gr-gantt-total {
    border-color: var(--accent);
  }
}

@media print {
  .gr-gantt-lane,
  .gr-gantt-bar,
  .gr-gantt-seg i,
  .gr-gantt-total {
    animation: none !important;
  }

  .gr-gantt-lane,
  .gr-gantt-bar {
    clip-path: none !important;
  }

  .gr-gantt-seg i {
    transform: scaleX(1) !important;
  }

  .gr-gantt-merge {
    display: none;
  }

  .gr-gantt-total {
    border-color: var(--accent);
  }
}
</style>
