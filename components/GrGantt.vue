<template>
  <div class="gr-gantt" :class="{ 'is-active': isActive }">
    <div class="gr-gantt-main">
      <header class="gr-gantt-head">
        <div class="gr-gantt-head-l">
          <div class="gr-eyebrow">WORKFLOW / REAL SCHEDULE</div>
          <h1 class="gr-gantt-title">
            十一项任务<span>·</span><em>四人接力</em>
          </h1>
        </div>
        <div class="gr-gantt-head-r">
          <span>SEQUENTIAL / LOCKED</span>
          <p>任务顺序 = 出场顺序</p>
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
              <em>{{ lane.role }}</em>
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
                  width: 'calc(100% / 11 - 3px)',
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
      </div>

      <div class="gr-gantt-foot">
        任务顺序与出场顺序图一致，每项交接都是一次成果确认
      </div>

      <div class="gr-gantt-merge" aria-hidden="true" />
    </div>

    <aside class="gr-gantt-rules">
      <div class="gr-gantt-rules-head">
        <div class="gr-eyebrow">HANDOFF / 03</div>
        <h2>接力规则</h2>
        <i />
      </div>

      <ol class="gr-gantt-rule-list">
        <li v-for="(r, i) in rules" :key="r.title">
          <span class="gr-gantt-rule-no">0{{ i + 1 }}</span>
          <b>{{ r.title }}</b>
          <p>{{ r.desc }}</p>
        </li>
      </ol>

      <div class="gr-gantt-legend">
        <span v-for="l in lanes" :key="l.id"><i :style="{ background: l.color }" />{{ l.name }}</span>
      </div>

      <div class="gr-gantt-rules-foot">11 TASKS / 4 PEOPLE / 1 CHAIN</div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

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

const rules = [
  { title: '顺序一致', desc: '十一项任务严格按出场顺序图推进' },
  { title: '统一交接', desc: '报告成果——交给下一任务' },
  { title: '应答确认', desc: '接手队员应答「收到」' },
]

const laneMap = new Map(lanes.map(l => [l.id, l]))
const placed = tasks.map((t, i) => ({ ...t, slot: i, lane: laneMap.get(t.laneId)! }))
const laneRows = lanes.map(l => ({ ...l, tasks: placed.filter(t => t.laneId === l.id) }))
</script>

<style scoped>
.gr-gantt {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 158px;
  gap: 18px;
  height: 100%;
  padding: 14px 56px 12px;
}

.gr-gantt-main {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
}

.gr-gantt-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex: 0 0 44px;
}

.gr-gantt-title {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.7rem;
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.gr-gantt-title span {
  color: var(--accent);
}

.gr-gantt-title em {
  font-style: normal;
  font-size: 1rem;
  color: #b9c1c6;
}

.gr-gantt-head-r {
  flex: 0 0 166px;
  padding-left: 12px;
  border-left: 1px solid var(--line);
  text-align: right;
}

.gr-gantt-head-r span {
  font: 700 0.45rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}

.gr-gantt-head-r p {
  margin: 5px 0 0;
  font: 600 0.62rem/1.2 var(--font-body);
  color: var(--fg);
}

/* ---------- total chain ---------- */
.gr-gantt-total {
  flex: 0 0 36px;
  display: grid;
  grid-template-columns: 52px 1fr;
  margin-top: 8px;
  border: 1px solid #2b353c;
  background: #0b0e10;
}

.gr-gantt-total-label {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  padding-left: 8px;
  background: #0e1114;
  border-right: 1px solid var(--line);
}

.gr-gantt-total-label b {
  font: 700 0.58rem/1 var(--font-body);
  color: var(--fg);
}

.gr-gantt-total-label span {
  font: 500 0.36rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #657078;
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
  font: 700 0.68rem/1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.gr-gantt-total-copy b {
  font: 700 0.8rem/1 var(--font-mono);
  color: var(--accent);
}

.gr-gantt-total-copy span {
  font: 500 0.45rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #7a858c;
}

.gr-gantt-total-hint {
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #58636a;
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
  background: #1a2126;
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
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 8px;
}

.gr-gantt-axis {
  flex: 0 0 15px;
  display: grid;
  grid-template-columns: 52px 1fr;
}

.gr-gantt-axis-key {
  display: flex;
  align-items: flex-end;
  padding: 0 0 2px 8px;
  font: 500 0.36rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #566169;
}

.gr-gantt-axis-track {
  position: relative;
}

.gr-gantt-axis-track span {
  position: absolute;
  bottom: 3px;
  transform: translateX(-50%);
  font: 500 0.36rem/1 var(--font-mono);
  color: #4e5960;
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
  grid-template-columns: 52px 1fr;
  border-top: 1px solid var(--line);
  clip-path: inset(0 100% 0 0);
}

.gr-gantt-lane-label {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding-left: 10px;
  border-right: 1px solid var(--line);
}

.gr-gantt-lane-label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: var(--lane);
}

.gr-gantt-lane-no {
  font: 700 0.4rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #6a757c;
}

.gr-gantt-lane-label b {
  font: 700 0.68rem/1.1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.gr-gantt-lane-label em {
  font: 500 0.37rem/1.1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.06em;
  color: #667178;
  white-space: nowrap;
}

.gr-gantt-track {
  position: relative;
  min-width: 0;
  background: #0a0d0f;
}

.gr-gantt-grid {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #1a2126;
}

.gr-gantt-bar {
  position: absolute;
  top: 50%;
  height: 44px;
  transform: translateY(-50%);
  z-index: 2;
  padding: 4px;
  background: var(--lane);
  color: var(--lane-ink);
  border: 1px solid rgba(0, 0, 0, 0.24);
  overflow: hidden;
  clip-path: inset(0 100% 0 0);
}

.gr-gantt-bar-name {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font: 600 0.56rem/1.08 var(--font-body);
  word-break: break-word;
}

.gr-gantt-bar-name i {
  margin-right: 3px;
  font: 700 0.42rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.02em;
  opacity: 0.55;
}

/* ---------- footer ---------- */
.gr-gantt-foot {
  display: flex;
  align-items: flex-end;
  flex: 0 0 16px;
  margin-top: 4px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: #626d74;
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
  left: 52px;
  top: 52px;
  bottom: 20px;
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
  0% { left: 52px; opacity: 0; }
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

/* ---------- rules rail ---------- */
.gr-gantt-rules {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-left: 1px solid var(--line);
  padding-left: 16px;
}

.gr-gantt-rules-head h2 {
  margin: 7px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
}

.gr-gantt-rules-head i {
  display: block;
  width: 28px;
  height: 2px;
  margin-top: 8px;
  background: var(--accent);
}

.gr-gantt-rule-list {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.gr-gantt-rule-list li {
  position: relative;
  padding: 10px 0 10px 20px;
  border-top: 1px solid var(--line);
}

.gr-gantt-rule-no {
  position: absolute;
  left: 0;
  top: 12px;
  font: 700 0.4rem/1 var(--font-mono);
  color: #616c73;
}

.gr-gantt-rule-list b {
  display: block;
  font: 700 0.7rem/1.2 var(--font-body);
  color: var(--fg);
}

.gr-gantt-rule-list p {
  margin: 5px 0 0;
  font: 500 0.6rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

.gr-gantt-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px 8px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.gr-gantt-legend span {
  display: flex;
  align-items: center;
  gap: 5px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: #7a858c;
}

.gr-gantt-legend i {
  width: 6px;
  height: 6px;
}

.gr-gantt-rules-foot {
  padding-top: 12px;
  font: 500 0.36rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #525d64;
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
