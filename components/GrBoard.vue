<template>
  <div class="gr-board" :class="{ 'is-active': isActive }">
    <header class="gr-bh">
      <div>
        <div class="gr-eyebrow">TASK 08 / DASHBOARD DEPLOYMENT</div>
        <div class="gr-bh-title">任务八 <span class="sep">/</span> 看板编写与数据接入</div>
      </div>
      <div class="gr-bh-note">
        <span class="badge">4 STEPS</span>
        <span>容器 → ROS2 → 视频 → 浏览器</span>
      </div>
    </header>

    <div class="gr-bd">
      <aside class="gr-rail">
        <div class="rail-head">部署四步 / PIPELINE</div>

        <div v-for="(s, i) in steps" :key="s.no" class="rail-step" :style="{ '--i': i }">
          <span class="no">{{ s.no }}</span>
          <div class="rail-body">
            <b>{{ s.name }}</b>
            <em>{{ s.desc }}</em>
          </div>
        </div>

        <div class="rail-checks">
          <span class="rail-checks-k">验收机制 / ACCEPTANCE</span>
          <span v-for="c in checks" :key="c.cn" class="rail-check">
            <i>✓</i>{{ c.cn }}<em>{{ c.en }}</em>
          </span>
        </div>
      </aside>

      <div class="mon">
        <div class="mon-top">
          <i class="mon-dot" />
          <b>PuppyPi 数据面板</b>
          <span class="mon-url">127.0.0.1:8088</span>
          <div class="mon-badges">
            <span>运行状态 <i class="off">离线</i></span>
            <span>健康 <b>40</b></span>
            <span>告警 <b class="warn">2</b></span>
            <span>已运行 <b>35m 40s</b></span>
            <span class="mon-btn">重置布局</span>
          </div>
        </div>

        <div class="mon-alert">
          与机器人的 rosbridge 未连接。请确认机器人上已执行
          <code>ros2 launch slam slam_launch.py</code>
        </div>

        <div class="mon-grid">
          <div class="panel p-power">
            <div class="p-k">电源</div>
            <div class="p-big">5.89<em>V</em></div>
            <div class="p-sub">电压估算电量 0% · 原始 5886 mV · 阈值 6800 mV</div>
            <div class="p-bars"><i v-for="n in 14" :key="n" :style="{ height: 6 + ((n * 7) % 14) + 'px' }" /></div>
          </div>

          <div class="panel p-att">
            <div class="p-k">姿态 <span>由 IMU 原始数据推算</span></div>
            <div class="p-row">
              <span>Roll <b>-0.3°</b></span>
              <span>Pitch <b>-0.0°</b></span>
              <span>|a| <b>9.18</b></span>
              <span>重信 <b>100%</b></span>
            </div>
            <svg class="p-spark" viewBox="0 0 220 40" aria-hidden="true">
              <path d="M0 20 L220 20" />
              <path class="a" d="M0 22 L40 20 L80 21 L120 19 L160 20 L200 18 L220 20" />
              <path class="b" d="M0 30 L40 28 L80 31 L120 29 L160 30 L200 28 L220 30" />
            </svg>
            <div class="p-sub">加速度 0.044 0.032 9.183 · 角速度 -0.007 0.005 0.005</div>
          </div>

          <div class="panel p-joint">
            <div class="p-k">关节 <span>指令角度 非实测</span></div>
            <div class="p-joints">
              <span>R6 <b>0.80/-1.02</b></span>
              <span>R1 <b>0.80/-1.02</b></span>
              <span>R5 <b>0.80/-1.02</b></span>
              <span>R2 <b>0.80/-1.02</b></span>
              <span>R4 <b>0.80/-1.02</b></span>
              <span>R3 <b>0.80/-1.02</b></span>
            </div>
            <div class="p-jbar"><i style="width: 62%" /><i style="width: 38%" /></div>
            <div class="p-sub">数值格式 joint1 / joint2 · 顺序 RF LF RB LB</div>
          </div>

          <div class="panel p-gps">
            <div class="p-k">GPS 位置 <span>WGS-84 实时定位</span></div>
            <div class="gps-row">
              <div>
                <em>纬度 Latitude</em>
                <b>26.202649<span>° N</span></b>
                <small>26°12'09.5"</small>
              </div>
              <div>
                <em>经度 Longitude</em>
                <b>119.560335<span>° E</span></b>
                <small>119°33'37.2"</small>
              </div>
            </div>
          </div>

          <div class="panel p-radar">
            <div class="p-k">雷达 <span>LD19 · 扫描 / 点云地图</span></div>
            <div class="p-badges"><span>实时扫描</span><span>SLAM 地图</span><span>39×6.6m</span></div>
            <svg class="p-cloud" viewBox="0 0 200 90" aria-hidden="true">
              <g fill="#9aa6ad">
                <circle v-for="n in 60" :key="n" :cx="20 + (n * 37) % 160" :cy="12 + (n * 53) % 66" :r="1.1" opacity="0.7" />
              </g>
              <circle cx="100" cy="45" r="9" fill="#2b7a4b" opacity="0.55" />
              <circle cx="100" cy="45" r="3" fill="#cfe8d8" />
            </svg>
            <div class="p-sub">状态 断流 · 扫描频率 4.2 Hz · 有效点 135/252</div>
          </div>

          <div class="panel p-cam">
            <div class="p-k">摄像头 <span>实时 MJPG</span><i class="ok">已连接</i></div>
            <div class="cam-box"><span>MJPG / image_raw</span></div>
            <div class="p-badges"><span>重连</span><span>全屏</span></div>
          </div>

          <div class="panel p-rdk">
            <div class="p-k">RDK 摄像头 <span>192.168.31.92: MJPG</span><i class="bad">未连接</i></div>
            <div class="cam-box"><span>视频未连接</span></div>
            <div class="p-badges"><span>重连</span><span>全屏</span></div>
          </div>
        </div>
      </div>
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
</script>

<style scoped>
.gr-board {
  height: 100%;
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
  font: 700 1.48rem/1.08 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-bh-title .sep { color: var(--accent); padding: 0 3px; }
.gr-bh-note {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 3px;
  font: 500 0.54rem/1 var(--font-body);
  color: var(--fg-dim);
}
.gr-bh-note .badge {
  padding: 2px 5px;
  background: var(--accent);
  color: #08090a;
  font: 700 0.44rem/1.2 var(--font-mono);
  letter-spacing: 0.12em;
}

/* ---------- body ---------- */
.gr-bd {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 208px minmax(0, 1fr);
  gap: 12px;
}

/* ---------- left rail ---------- */
.gr-rail {
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
  border-right: 1px solid var(--line);
}
.rail-head {
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.rail-step {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 8px;
  padding: 9px 0;
  border-bottom: 1px solid #1b2227;
}
.rail-step .no {
  font: 700 0.58rem/1.2 var(--font-mono);
  color: var(--accent);
}
.rail-body b {
  display: block;
  font: 700 0.78rem/1.15 var(--font-display);
  color: var(--fg);
}
.rail-body em {
  display: block;
  margin-top: 2px;
  font: 500 0.5rem/1.3 var(--font-mono);
  font-style: normal;
  color: var(--fg-dim);
}
.rail-checks {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
}
.rail-checks-k {
  font: 700 0.44rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.rail-check {
  display: flex;
  align-items: baseline;
  gap: 5px;
  padding: 4px 6px;
  border: 1px solid #2c363d;
  font: 600 0.54rem/1 var(--font-body);
  color: var(--fg);
}
.rail-check i { color: var(--accent); font-style: normal; }
.rail-check em {
  margin-left: auto;
  font: 500 0.4rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: #59646b;
}

/* ---------- monitor ---------- */
.mon {
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid #2c363d;
  background: #080b0d;
  overflow: hidden;
}
.mon-top {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 9px;
  border-bottom: 1px solid #1b2227;
  background: #0d1114;
}
.mon-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #2fbf71;
}
.mon-top b { font: 700 0.6rem/1 var(--font-display); }
.mon-url { font: 500 0.46rem/1 var(--font-mono); color: #59646b; }
.mon-badges {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  font: 500 0.42rem/1 var(--font-mono);
  color: #6c777e;
}
.mon-badges b { color: var(--fg); font-weight: 700; }
.mon-badges b.warn { color: #e8b04b; }
.mon-badges .off { color: #ff6b5a; font-style: normal; }
.mon-btn {
  padding: 3px 6px;
  border: 1px solid #2c363d;
  color: #9aa6ad;
}
.mon-alert {
  flex: none;
  margin: 5px 6px 0;
  padding: 5px 8px;
  border: 1px solid rgba(232, 176, 75, 0.45);
  background: rgba(232, 176, 75, 0.08);
  font: 500 0.46rem/1.3 var(--font-mono);
  color: #d9b878;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mon-alert code {
  font: inherit;
  color: #f0d9a8;
}

.mon-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: 1.05fr 0.92fr 1.18fr;
  gap: 5px;
  padding: 5px 6px 6px;
}
.panel {
  min-height: 0;
  padding: 5px 7px 6px;
  border: 1px solid #242d33;
  background: #0b0f12;
  overflow: hidden;
}
.p-k {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font: 700 0.5rem/1.1 var(--font-body);
  color: var(--fg);
}
.p-k span {
  font: 500 0.38rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: #59646b;
}
.p-k i {
  margin-left: auto;
  font: 500 0.36rem/1 var(--font-mono);
  font-style: normal;
  padding: 2px 4px;
  border: 1px solid #2c363d;
}
.p-k i.ok { color: #58c98a; border-color: rgba(88, 201, 138, 0.4); }
.p-k i.bad { color: #ff6b5a; border-color: rgba(255, 107, 90, 0.4); }

.p-power .p-big {
  margin-top: 4px;
  font: 700 1.7rem/0.95 var(--font-display);
  color: #ff7a45;
}
.p-power .p-big em { font: 500 0.5rem/1 var(--font-mono); font-style: normal; margin-left: 2px; }
.p-sub { margin-top: 4px; font: 500 0.36rem/1.3 var(--font-mono); color: #59646b; }
.p-bars { display: flex; align-items: flex-end; gap: 2px; height: 20px; margin-top: 5px; }
.p-bars i { flex: 1; background: #2b3339; }

.p-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; font: 500 0.4rem/1 var(--font-mono); color: #77828a; }
.p-row b { color: var(--fg); font-weight: 700; }
.p-spark { width: 100%; height: 34px; margin-top: 4px; }
.p-spark path { fill: none; stroke: #b33c2a; stroke-width: 1; opacity: 0.9; }
.p-spark .b { stroke: #2b7a9b; }

.p-joints { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 8px; margin-top: 4px; font: 500 0.38rem/1.2 var(--font-mono); color: #77828a; }
.p-joints b { color: #9fdcb4; font-weight: 600; }
.p-jbar { display: flex; gap: 4px; margin-top: 5px; }
.p-jbar i { height: 3px; background: #c9a227; }

.p-gps { grid-column: 1 / -1; }
.gps-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 2px; }
.gps-row em { font: 500 0.38rem/1 var(--font-mono); font-style: normal; color: #59646b; }
.gps-row b { display: block; font: 700 1.2rem/1.05 var(--font-display); color: var(--fg); letter-spacing: 0.02em; }
.gps-row b span { margin-left: 3px; font: 500 0.5rem/1 var(--font-mono); color: #5aa9d6; }
.gps-row small { font: 500 0.36rem/1 var(--font-mono); color: #59646b; }

.p-badges { display: flex; gap: 4px; margin-top: 4px; }
.p-badges span {
  padding: 2px 4px;
  border: 1px solid #242d33;
  font: 500 0.34rem/1 var(--font-mono);
  color: #8a959c;
}
.p-cloud { width: 100%; height: 52px; margin-top: 2px; }
.cam-box {
  height: 62px;
  margin-top: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #050708;
  border: 1px solid #1b2227;
}
.cam-box span { font: 500 0.36rem/1 var(--font-mono); color: #4a555c; }

/* ---------- motion ---------- */
.gr-board.is-active .rail-step,
.gr-board.is-active .mon {
  animation: gr-bd-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-board.is-active .rail-step {
  animation-delay: calc(60ms + var(--i) * 70ms);
}
.gr-board.is-active .mon { animation-delay: 180ms; }
@keyframes gr-bd-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .rail-step, .mon { animation: none !important; opacity: 1 !important; transform: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  .rail-step, .mon { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
