<template>
  <div class="gr-board" :class="{ 'is-active': isActive }">
    <header class="gr-bh">
      <div>
        <div class="gr-eyebrow">TASK 08 / DASHBOARD DEPLOYMENT</div>
        <h2 class="gr-bh-title"><span class="gr-task-no">任务七</span> · 看板编写与数据接入<span class="gr-task-dot">.</span></h2>
      </div>
      <div class="gr-bh-note">
        <span class="badge">4 STEPS</span>
        <span>容器 → ROS2 → 视频 → 浏览器</span>
      </div>
    </header>

    <div class="gr-bd">
      <aside class="gr-rail">
        <div class="rail-head"><b>部署四步</b><em>PIPELINE</em></div>

        <div v-for="(s, i) in steps" :key="s.no" class="rail-step" :style="{ '--i': i }">
          <span class="no">{{ s.no }}</span>
          <div class="rail-body">
            <b>{{ s.name }}</b>
            <em>{{ s.desc }}</em>
          </div>
        </div>

        <div class="rail-checks">
          <div class="rail-checks-k"><b>验收机制</b><em>ACCEPTANCE</em></div>
          <div class="rail-check-row">
            <span v-for="c in checks" :key="c.cn" class="rail-check">
              <span class="ck-cn"><i>✓</i>{{ c.cn }}</span>
              <em>{{ c.en }}</em>
            </span>
          </div>
        </div>
      </aside>

      <section class="gr-flow">
        <div class="flow-head"><b>数据链路</b><em>DATA FLOW</em></div>

        <svg
          class="flow-svg"
          viewBox="0 0 496 165"
          role="img"
          aria-label="数据链路：机器狗 → ROS2 主栈 → 视频服务 → 浏览器看板"
        >
          <!-- 01 机器狗 -->
          <rect class="n-box" x="0" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="30" y="50" width="32" height="10" />
            <rect x="62" y="42" width="11" height="10" />
            <path d="M68 42 V36" />
            <path d="M34 60 V76 M40 60 V76 M52 60 V76 M58 60 V76" />
            <path d="M30 50 L26 44" />
          </g>
          <text class="n-name" x="50" y="103">机器狗</text>
          <text class="n-tag" x="50" y="125">PUPPYPI</text>

          <!-- 02 ROS2 主栈 -->
          <rect class="n-box" x="132" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="164" y="40" width="36" height="9" />
            <rect x="164" y="53" width="36" height="9" />
            <rect x="164" y="66" width="36" height="9" />
          </g>
          <text class="n-name" x="182" y="103">ROS2 主栈</text>
          <text class="n-tag" x="182" y="125">SLAM</text>

          <!-- 03 视频服务 -->
          <rect class="n-box" x="264" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="294" y="46" width="26" height="20" />
            <path d="M320 51 L332 45 V67 L320 61" />
            <circle class="n-dot" cx="301" cy="53" r="2" />
          </g>
          <text class="n-name" x="314" y="103">视频服务</text>
          <text class="n-tag" x="314" y="125">MJPG</text>

          <!-- 04 浏览器看板 -->
          <rect class="n-box hot" x="396" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="424" y="38" width="44" height="34" />
            <path d="M424 46 H468" />
            <circle class="n-dot" cx="429" cy="42" r="1.3" />
            <circle class="n-dot" cx="434" cy="42" r="1.3" />
            <circle class="n-dot" cx="439" cy="42" r="1.3" />
            <path d="M435 68 V60 M445 68 V54 M455 68 V58" />
          </g>
          <text class="n-name" x="446" y="103">浏览器看板</text>
          <text class="n-tag" x="446" y="125">BROWSER</text>

          <!-- 焦点角标 -->
          <path class="n-corner" d="M396 34 V24 H406 M486 24 H496 V34 M496 132 V142 H486 M406 142 H396 V132" />

          <!-- 箭头 -->
          <path class="n-arrow" d="M104 83 H122 M236 83 H254 M368 83 H386" />
          <path class="n-head" d="M119 78 L128 83 L119 88 Z M251 78 L260 83 L251 88 Z M383 78 L392 83 L383 88 Z" />
        </svg>

        <div class="kpi-head"><b>看板实时数据</b><em>LIVE TELEMETRY</em></div>

        <div class="kpis">
          <div v-for="(k, i) in kpis" :key="k.cn" class="kpi" :style="{ '--i': i }">
            <div class="kpi-k"><b>{{ k.cn }}</b><em>{{ k.en }}</em></div>
            <div class="kpi-v">{{ k.v }}<i v-if="k.u">{{ k.u }}</i></div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const steps = [
  { no: '01', name: '切换专用容器', desc: '默认容器 → 项目专用容器' },
  { no: '02', name: '启动 ROS2 主栈', desc: 'SLAM · 底盘 · 雷达驱动' },
  { no: '03', name: '启动视频服务', desc: '摄像头与数据通道就绪' },
  { no: '04', name: '运行 puppy_monitor', desc: 'VS Code 启动 → 浏览器查看' },
]

const checks = [
  { cn: '容器状态', en: 'CONTAINER' },
  { cn: '端口监听', en: 'PORT' },
  { cn: '话题回传', en: 'TOPIC' },
]

const kpis = [
  { cn: '电压', en: 'VOLTAGE', v: '5.89', u: 'V' },
  { cn: '姿态', en: 'ATTITUDE', v: '-0.3', u: '°' },
  { cn: '关节', en: 'JOINT', v: '0.80/-1.02', u: '' },
]
</script>

<style scoped>
.gr-board {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 14px 56px 12px;
  overflow: hidden;
}

/* ---------- header ---------- */
.gr-bh {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-bh-title {
  margin-top: 5px;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-bh-note {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 3px;
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}
.gr-bh-note .badge {
  padding: 3px 6px;
  background: var(--accent);
  color: #15171a;
  font: 700 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0.1em;
}

/* ---------- body: 左 40% / 右 60% ---------- */
.gr-bd {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  gap: 16px;
}

/* ---------- 左栏：部署四步 + 验收机制 ---------- */
.gr-rail {
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-right: 16px;
  border-right: 1px solid var(--line);
}
.rail-head,
.rail-checks-k,
.flow-head,
.kpi-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--line);
}
.rail-head b,
.rail-checks-k b,
.flow-head b,
.kpi-head b {
  font: 700 0.78rem/1 var(--font-display);
  color: var(--accent);
}
.rail-head em,
.rail-checks-k em,
.flow-head em,
.kpi-head em {
  font: 500 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #7d8a93;
}

.rail-step {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #242e35;
}
.rail-step .no {
  font: 700 0.65rem/1.4 var(--font-mono);
  color: var(--accent);
}
.rail-body b {
  display: block;
  font: 700 0.78rem/1.15 var(--font-display);
  color: var(--fg);
}
.rail-body em {
  display: block;
  margin-top: 1px;
  font: 500 0.78rem/1.25 var(--font-mono);
  font-style: normal;
  color: var(--fg-dim);
}

.rail-checks {
  margin-top: auto;
  padding-top: 8px;
}
.rail-checks-k {
  margin-bottom: 5px;
}
.rail-check-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.rail-check {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 6px;
  border: 1px solid #354049;
}
.rail-check .ck-cn {
  font: 600 0.78rem/1.15 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.rail-check .ck-cn i {
  margin-right: 4px;
  font-style: normal;
  color: var(--accent);
}
.rail-check em {
  font: 500 0.65rem/1.2 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.06em;
  color: #7d8a93;
}

/* ---------- 右栏：数据流矢量图 ---------- */
.gr-flow {
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.flow-svg {
  display: block;
  width: 100%;
  height: auto;
  margin-top: 6px;
}
.flow-svg .n-box {
  fill: #12191e;
  stroke: var(--line);
  stroke-width: 1;
}
.flow-svg .n-box.hot {
  stroke: var(--accent);
}
.flow-svg .n-ico {
  fill: none;
  stroke: var(--fg-dim);
  stroke-width: 1;
}
.flow-svg .n-dot {
  fill: var(--fg-dim);
  stroke: none;
}
.flow-svg .n-name {
  font: 700 15.5px var(--font-display);
  fill: var(--fg);
  text-anchor: middle;
}
.flow-svg .n-tag {
  font: 500 12.8px var(--font-mono);
  fill: #7d8a93;
  letter-spacing: 1px;
  text-anchor: middle;
}
.flow-svg .n-corner {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
}
.flow-svg .n-arrow {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1;
}
.flow-svg .n-head {
  fill: var(--accent);
  stroke: none;
}

/* ---------- 右栏：三个大数字块 ---------- */
.kpi-head {
  margin-top: auto;
}
.kpis {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.4fr);
  gap: 10px;
  margin-top: 8px;
}
.kpi {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--line);
  background: #12191e;
}
.kpi-k {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.kpi-k b {
  font: 700 0.78rem/1.1 var(--font-body);
  color: var(--fg);
}
.kpi-k em {
  font: 500 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: #7d8a93;
}
.kpi-v {
  margin-top: 5px;
  font: 700 1.35rem/1.05 var(--font-display);
  color: var(--fg);
  white-space: nowrap;
}
.kpi-v i {
  margin-left: 2px;
  font: 500 0.9rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}

/* ---------- motion ---------- */
.gr-board.is-active .rail-step,
.gr-board.is-active .flow-svg,
.gr-board.is-active .kpi {
  animation: gr-bd-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-board.is-active .rail-step {
  animation-delay: calc(60ms + var(--i) * 70ms);
}
.gr-board.is-active .flow-svg { animation-delay: 180ms; }
.gr-board.is-active .kpi {
  animation-delay: calc(260ms + var(--i) * 60ms);
}
@keyframes gr-bd-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .rail-step, .flow-svg, .kpi { animation: none !important; opacity: 1 !important; transform: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  .rail-step, .flow-svg, .kpi { animation: none !important; opacity: 1 !important; transform: none !important; }
}

.gr-task-no,
.gr-task-dot { color: var(--accent); }
</style>
