<template>
  <div class="gr-data" :class="{ 'is-active': isActive }">
    <header class="gr-data-head">
      <div>
        <div class="gr-eyebrow">AGGREGATION / LAYER 03</div>
        <h1 class="gr-data-title">
          数据汇聚层<span class="gr-data-dot">·</span><em>一屏总览</em>
        </h1>
      </div>
      <div class="gr-data-gate">
        <span class="gr-data-gate-k">SWITCHED LAN / ONE BOARD</span>
        <p>四类数据在同一块看板上对齐</p>
      </div>
    </header>

    <div class="gr-data-grid">
      <section class="gr-data-topo">
        <div class="gr-data-topo-head">
          <span class="gr-eyebrow">网络底座 / LAN</span>
          <span class="gr-data-topo-note">交换机组建局域网</span>
        </div>

        <div class="gr-data-diagram">
          <svg class="gr-data-links" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <marker id="gr-data-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#c8f135" />
              </marker>
              <marker id="gr-data-arrow-dim" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#56626a" />
              </marker>
            </defs>

            <path
              class="gr-data-link"
              pathLength="1"
              :style="{ '--i': 0 }"
              d="M80 77 V108 H200 V114"
              marker-end="url(#gr-data-arrow-dim)"
            />
            <path
              class="gr-data-link"
              pathLength="1"
              :style="{ '--i': 1 }"
              d="M80 223 V192 H200 V186"
              marker-end="url(#gr-data-arrow-dim)"
            />
            <path
              class="gr-data-link"
              pathLength="1"
              :style="{ '--i': 2 }"
              d="M258 150 H263"
              marker-end="url(#gr-data-arrow-dim)"
            />

            <path
              class="gr-data-flow"
              d="M80 77 V108 H200 V114"
              marker-end="url(#gr-data-arrow)"
            />
            <path
              class="gr-data-flow"
              d="M80 223 V192 H200 V186"
              marker-end="url(#gr-data-arrow)"
            />
            <path
              class="gr-data-flow"
              d="M258 150 H263"
              marker-end="url(#gr-data-arrow)"
            />
          </svg>

          <div class="gr-data-node gr-data-node-dog" :style="{ left: '20%', top: '18%', '--i': 0 }">
            <span class="gr-data-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
                <rect x="4" y="8" width="12" height="6" />
                <rect x="16" y="7" width="4" height="4" />
                <path d="M6 14v4M10 14v4M14 14v4M17 11v7M18 7V5" />
              </svg>
            </span>
            <span class="gr-data-node-copy"><b>机器狗</b><em>PUPPYPI / ROBOT</em></span>
            <i class="gr-data-port" />
          </div>

          <div class="gr-data-node gr-data-node-edge" :style="{ left: '20%', top: '82%', '--i': 1 }">
            <span class="gr-data-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
                <rect x="6" y="6" width="12" height="12" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
              </svg>
            </span>
            <span class="gr-data-node-copy"><b>边缘计算端</b><em>RDK / EDGE</em></span>
            <i class="gr-data-port" />
          </div>

          <div class="gr-data-switch" :style="{ left: '50%', top: '50%', '--i': 2 }">
            <span class="gr-data-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
                <rect x="3" y="8" width="18" height="8" />
                <path d="M6 16v2M9 16v2M12 16v2M15 16v2M18 16v2M7 11h2M11 11h2M15 11h2" />
              </svg>
            </span>
            <b>交换机</b>
            <em>SWITCH / LAN</em>
            <span class="gr-data-ports"><i /><i /><i /><i /><i /><i /></span>
          </div>

          <div class="gr-data-node gr-data-node-server" :style="{ left: '82.5%', top: '50%', '--i': 3 }">
            <span class="gr-data-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
                <rect x="4" y="4" width="16" height="6" />
                <rect x="4" y="14" width="16" height="6" />
                <path d="M7 7h.01M7 17h.01M10 7h6M10 17h6" />
              </svg>
            </span>
            <span class="gr-data-node-copy"><b>看板服务器</b><em>DASHBOARD</em></span>
            <i class="gr-data-port" />
          </div>

          <span class="gr-data-legend"><i />DATA FLOW</span>
        </div>
      </section>

      <section class="gr-data-side">
        <div class="gr-data-side-head">
          <span class="gr-eyebrow">四类数据来源</span>
          <span class="gr-data-side-meta">04 STREAMS</span>
        </div>

        <div class="gr-data-rows">
          <div
            v-for="(d, i) in streams"
            :key="d.cn"
            class="gr-data-row"
            :style="{ '--i': i }"
          >
            <span class="gr-data-row-no">0{{ i + 1 }}</span>
            <div class="gr-data-row-main">
              <div class="gr-data-row-title">{{ d.cn }} <em>{{ d.en }}</em></div>
              <p>{{ d.desc }}</p>
            </div>
            <span class="gr-data-signal"><i />{{ d.sig }}</span>
          </div>
        </div>

        <div class="gr-data-proof">
          <div class="gr-data-shot">
            <img src="/media/s16-3618091f87.png" alt="监控中心大屏：视频、告警、地图、状态" />
            <i class="gr-data-shot-tick" />
          </div>
          <div class="gr-data-proof-copy">
            <span>DASHBOARD / SCREEN 01</span>
            <b>监控中心大屏</b>
            <p>视频 · 告警 · 地图 · 状态</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const streams = [
  { cn: '视频流', en: 'VIDEO', desc: '厂区与机器狗摄像头', sig: 'LIVE' },
  { cn: '检测结果', en: 'DETECTION', desc: '火焰检测框与置信度', sig: 'DETECT' },
  { cn: 'SLAM 建图', en: 'SLAM', desc: '雷达位姿与火场地图', sig: 'MAP' },
  { cn: '巡检状态', en: 'STATUS', desc: '机器狗姿态与告警', sig: 'STATUS' },
]
</script>

<style scoped>
.gr-data {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px 56px 14px;
}

.gr-data-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex: 0 0 auto;
}

.gr-data-title {
  margin: 7px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.95rem;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.gr-data-title em {
  margin-left: 10px;
  font-style: normal;
  font-size: 1.12rem;
  font-weight: 700;
  color: #b9c1c6;
  letter-spacing: 0.01em;
}

.gr-data-dot {
  margin-left: 6px;
  color: var(--accent);
}

.gr-data-gate {
  flex: 0 0 218px;
  padding-left: 13px;
  border-left: 1px solid var(--line);
  text-align: right;
}

.gr-data-gate-k {
  font: 700 0.55rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}

.gr-data-gate p {
  margin: 7px 0 0;
  font: 600 0.7rem/1.35 var(--font-body);
  color: var(--fg);
}

.gr-data-grid {
  display: grid;
  grid-template-columns: 0.94fr 1.06fr;
  gap: 30px;
  flex: 1;
  min-height: 0;
  margin-top: 8px;
}

.gr-data-topo {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.gr-data-topo-head,
.gr-data-side-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}

.gr-data-topo-note,
.gr-data-side-meta {
  font: 500 0.48rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #626d74;
}

.gr-data-diagram {
  position: relative;
  flex: 1;
  min-height: 280px;
}

.gr-data-links {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.gr-data-link,
.gr-data-flow {
  fill: none;
  vector-effect: non-scaling-stroke;
}

.gr-data-link {
  stroke: #344047;
  stroke-width: 1;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.gr-data-flow {
  stroke: var(--good);
  stroke-width: 1.3;
  stroke-dasharray: 4 5;
  opacity: 0;
}

.gr-data.is-active .gr-data-link {
  animation: gr-data-draw 0.45s ease-out both;
  animation-delay: calc(100ms + var(--i, 0) * 110ms);
}

.gr-data.is-active .gr-data-flow {
  animation:
    gr-data-flow-in 0.35s ease-out 0.72s forwards,
    gr-data-march 1.8s linear 1s infinite;
}

@keyframes gr-data-draw {
  to { stroke-dashoffset: 0; }
}

@keyframes gr-data-flow-in {
  to { opacity: 0.95; }
}

@keyframes gr-data-march {
  to { stroke-dashoffset: -36; }
}

.gr-data-node,
.gr-data-switch {
  position: absolute;
  transform: translate(-50%, -50%);
  background: #0e1114;
  border: 1px solid #2b353c;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  z-index: 2;
}

.gr-data-node {
  width: 128px;
  min-height: 46px;
}

.gr-data-node-server {
  width: 124px;
}

.gr-data-switch {
  width: 116px;
  min-height: 64px;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  border-color: #3b464d;
  background: #111619;
}

.gr-data-switch::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: -1px;
  height: 2px;
  background: var(--accent);
}

.gr-data-icon {
  flex: 0 0 18px;
  color: #9ba6ac;
}

.gr-data-icon svg {
  display: block;
  width: 18px;
  height: 18px;
}

.gr-data-switch .gr-data-icon {
  color: var(--accent);
}

.gr-data-node-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.gr-data-node-copy b,
.gr-data-switch b {
  font: 700 0.72rem/1.1 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.gr-data-node-copy em,
.gr-data-switch em {
  font: 500 0.42rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #69747b;
  white-space: nowrap;
}

.gr-data-switch b {
  margin-top: 3px;
  font-size: 0.74rem;
}

.gr-data-ports {
  display: flex;
  gap: 3px;
  margin-top: 4px;
}

.gr-data-ports i {
  width: 5px;
  height: 3px;
  background: #46525a;
}

.gr-data-switch .gr-data-ports i:first-child {
  background: var(--good);
}

.gr-data-port {
  position: absolute;
  right: -3px;
  top: 50%;
  width: 5px;
  height: 5px;
  transform: translateY(-50%);
  background: var(--good);
}

.gr-data-node-dog .gr-data-port,
.gr-data-node-edge .gr-data-port {
  right: auto;
  left: 50%;
  top: auto;
  transform: translateX(-50%);
}

.gr-data-node-dog .gr-data-port {
  bottom: -3px;
}

.gr-data-node-edge .gr-data-port {
  top: -3px;
}

.gr-data-legend {
  position: absolute;
  right: 2px;
  top: 2px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #5d686f;
}

.gr-data-legend i {
  width: 4px;
  height: 4px;
  background: var(--good);
}

.gr-data.is-active .gr-data-node,
.gr-data.is-active .gr-data-switch {
  animation: gr-data-node-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(140ms + var(--i) * 100ms);
}

@keyframes gr-data-node-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ---------- data streams ---------- */
.gr-data-side {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.gr-data-rows {
  margin-top: 2px;
}

.gr-data-row {
  display: grid;
  grid-template-columns: 28px 1fr auto;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  padding: 6px 0;
  border-bottom: 1px solid var(--line);
}

.gr-data-row-no {
  font: 700 0.52rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #5d686f;
}

.gr-data-row-title {
  font: 700 0.8rem/1.15 var(--font-body);
  color: var(--fg);
}

.gr-data-row-title em {
  margin-left: 4px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #626d74;
}

.gr-data-row p {
  margin: 3px 0 0;
  font: 500 0.66rem/1.2 var(--font-body);
  color: var(--fg-dim);
}

.gr-data-signal {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: rgba(200, 241, 53, 0.62);
}

.gr-data-signal i {
  width: 4px;
  height: 4px;
  background: var(--good);
}

.gr-data.is-active .gr-data-row {
  animation: gr-data-row-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(180ms + var(--i) * 80ms);
}

@keyframes gr-data-row-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: none; }
}

.gr-data-proof {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 14px;
  align-items: center;
  margin-top: 10px;
  min-height: 104px;
}

.gr-data-shot {
  position: relative;
  width: 190px;
  aspect-ratio: 16 / 9;
  border: 1px solid #3a454c;
  box-shadow: 5px 5px 0 rgba(0, 0, 0, 0.5);
  overflow: hidden;
  background: #0a0c0e;
}

.gr-data-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.72) contrast(1.08) brightness(0.84);
}

.gr-data-shot-tick {
  position: absolute;
  left: 0;
  top: 0;
  width: 14px;
  height: 14px;
  border-left: 2px solid var(--accent);
  border-top: 2px solid var(--accent);
}

.gr-data-proof-copy {
  min-width: 0;
}

.gr-data-proof-copy span {
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #626d74;
}

.gr-data-proof-copy b {
  display: block;
  margin-top: 6px;
  font: 700 0.92rem/1.15 var(--font-display);
  color: var(--fg);
}

.gr-data-proof-copy p {
  margin: 5px 0 0;
  font: 500 0.64rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.gr-data.is-active .gr-data-shot {
  animation: gr-data-shot-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both;
}

@keyframes gr-data-shot-in {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

@media (prefers-reduced-motion: reduce) {
  .gr-data.is-active .gr-data-link,
  .gr-data.is-active .gr-data-flow,
  .gr-data.is-active .gr-data-node,
  .gr-data.is-active .gr-data-switch,
  .gr-data.is-active .gr-data-row,
  .gr-data.is-active .gr-data-shot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }

  .gr-data-link {
    stroke-dashoffset: 0;
  }

  .gr-data-flow {
    opacity: 0.95;
  }

  .gr-data-node,
  .gr-data-switch {
    transform: translate(-50%, -50%) !important;
  }
}

@media print {
  .gr-data-link,
  .gr-data-flow,
  .gr-data-node,
  .gr-data-switch,
  .gr-data-row,
  .gr-data-shot {
    animation: none !important;
    opacity: 1 !important;
    clip-path: none !important;
  }

  .gr-data-link {
    stroke-dashoffset: 0;
  }

  .gr-data-flow {
    opacity: 0.95;
  }

  .gr-data-node,
  .gr-data-switch {
    transform: translate(-50%, -50%) !important;
  }
}
</style>
