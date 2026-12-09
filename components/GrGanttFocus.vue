<template>
  <div class="gf">
    <header class="gf-head">
      <div class="gf-head-l">
        <div class="gf-eyebrow">WORKFLOW / REAL SCHEDULE · 11 TASKS</div>
        <h1 class="gf-title">十一项任务<span>·</span><em>四人接力</em></h1>
      </div>

      <div class="gf-now">
        <div class="gf-now-no">
          <b>{{ final.no }}</b><i>/ 11</i>
        </div>
        <div class="gf-now-copy">
          <p>{{ final.name }}</p>
          <em>{{ final.laneName }} · {{ final.role }}</em>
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
            :class="{ end: t.no === final.no }"
            :style="{
              left: `calc(${t.slot} * 100% / 11)`,
              width: 'calc(100% / 11 - 2px)',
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
const lanes = [
  { id: 'host', no: '01', name: '主讲', role: 'PRESENTER', color: '#ff5a1f', ink: '#15171a' },
  { id: 'two', no: '02', name: '二号', role: 'SIM TO REAL', color: '#c8f135', ink: '#15171a' },
  { id: 'three', no: '03', name: '三号', role: '模型训练师', color: '#637b8b', ink: '#eef1f2' },
  { id: 'four', no: '04', name: '四号', role: '数据看板', color: '#eef1f2', ink: '#15171a' },
]

const tasks = [
  { no: '01', name: '交换机配置', laneId: 'four' },
  { no: '02', name: 'URDF 建模', laneId: 'three' },
  { no: '03', name: 'IK 编写', laneId: 'host' },
  { no: '04', name: 'PPO 奖励', laneId: 'two' },
  { no: '05', name: '标注训练', laneId: 'three' },
  { no: '06', name: 'PPO 强化训练', laneId: 'two' },
  { no: '07', name: 'MuJoCo 仿真', laneId: 'host' },
  { no: '08', name: '看板接入', laneId: 'four' },
  { no: '09', name: '实机修正', laneId: 'two' },
  { no: '10', name: 'RDK 跑 YOLO', laneId: 'three' },
  { no: '11', name: '看板呈现', laneId: 'four' },
]

const laneMap = new Map(lanes.map(l => [l.id, l]))
const placed = tasks.map((t, i) => {
  const lane = laneMap.get(t.laneId)!
  return { ...t, slot: i, laneName: lane.name, role: lane.role }
})
const laneRows = lanes.map(l => ({ ...l, tasks: placed.filter(t => t.laneId === l.id) }))
const final = placed[placed.length - 1]
</script>

<style scoped>
.gf {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 28px 26px 24px;
  background: #161c21;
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
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.gf-eyebrow {
  font: 600 0.65rem/1.1 var(--font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.gf-title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 8px 0 0;
  font: 700 2.05rem/1.04 var(--font-display);
  letter-spacing: -0.04em;
}
.gf-title span { color: var(--accent); }
.gf-title em {
  font-style: normal;
  font-size: 1.1rem;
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
}
.gf-now-no {
  display: flex;
  align-items: baseline;
  gap: 3px;
}
.gf-now-no b {
  font: 700 2.2rem/0.9 var(--font-mono);
  letter-spacing: -0.04em;
  color: var(--accent);
}
.gf-now-no i {
  font: 500 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gf-now-copy p {
  margin: 0;
  font: 700 1rem/1.25 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gf-now-copy em {
  display: block;
  margin-top: 5px;
  font: 500 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}

/* ---------- axis ---------- */
.gf-axis {
  flex: none;
  display: grid;
  grid-template-columns: 104px 1fr;
  height: 26px;
  align-items: end;
}
.gf-axis-key {
  padding: 0 0 5px 10px;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #5e6a73;
}
.gf-axis-track { position: relative; }
.gf-axis-track span {
  position: absolute;
  bottom: 5px;
  transform: translateX(-50%);
  font: 500 0.65rem/1 var(--font-mono);
  color: #66727a;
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
  grid-template-columns: 104px 1fr;
  border-top: 1px solid var(--line);
}
.gf-lane-label {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding-left: 10px;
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
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #737f87;
}
.gf-lane-label b {
  font: 700 1rem/1.1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gf-lane-label em {
  font: 500 0.78rem/1.15 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.02em;
  color: #8b979f;
  white-space: nowrap;
}

.gf-track {
  position: relative;
  min-width: 0;
  background: #161c21;
}
.gf-grid {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #232d34;
}

/* ---------- bars ---------- */
.gf-bar {
  position: absolute;
  top: 50%;
  height: 82%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  padding: 4px 4px;
  background: var(--lane);
  color: var(--lane-ink);
  border: 1px solid rgba(0, 0, 0, 0.24);
  overflow: hidden;
  z-index: 2;
}
.gf-bar-no {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  opacity: 0.78;
}
.gf-bar-name {
  font: 600 0.8rem/1.22 var(--font-body);
  text-wrap: balance;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.gf-bar.end {
  z-index: 3;
  box-shadow: 0 0 0 2px var(--accent);
}
</style>
