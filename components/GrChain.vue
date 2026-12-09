<template>
  <div class="gr-chain" :class="{ 'is-active': isActive }">
    <header class="gr-chain-head">
      <h2 class="gr-chain-title"><span class="gr-task-no">任务十一</span> · 一屏之内全链路<span class="gr-task-dot">.</span></h2>
      <p class="gr-chain-sub">四区各有数据来源，看板只做汇总</p>
    </header>

    <div class="gr-chain-main">
      <section class="gr-wall" aria-label="看板四区示意">
        <span class="gr-wall-corner c1" aria-hidden="true" />
        <span class="gr-wall-corner c2" aria-hidden="true" />
        <span class="gr-wall-corner c3" aria-hidden="true" />
        <span class="gr-wall-corner c4" aria-hidden="true" />

        <article
          v-for="(z, i) in zones"
          :key="z.no"
          class="gr-zone"
          :style="{ '--i': i }"
          :aria-label="`${z.cn}：${z.tag}`"
        >
          <header class="gr-zone-head">
            <i>{{ z.no }}</i>
            <b>{{ z.cn }}</b>
            <em>{{ z.tag }}</em>
          </header>

          <div class="gr-zone-art" aria-hidden="true">
            <!-- 视频区：两路画面（厂区 / 机器狗），持续刷新的取景框 -->
            <svg v-if="z.key === 'video'" viewBox="0 0 300 56" preserveAspectRatio="xMidYMid meet">
              <rect x="6" y="8" width="136" height="40" class="gr-art-line" />
              <path d="M6 30 H142" class="gr-art-soft" opacity=".55" />
              <path class="gr-art-scan" d="M8 36 H140" />
              <path d="M18 15 L25 19 L18 23 Z" class="gr-art-dot" />
              <circle cx="134" cy="16" r="2" class="gr-art-dot" />
              <rect x="158" y="8" width="136" height="40" class="gr-art-line" />
              <path d="M158 34 H294" class="gr-art-soft" opacity=".55" />
              <path class="gr-art-scan alt" d="M160 22 H292" />
              <path d="M170 15 L177 19 L170 23 Z" class="gr-art-dot" />
              <circle cx="286" cy="16" r="2" class="gr-art-dot" />
            </svg>

            <!-- 告警区：边缘端框出火焰，向外发告警 -->
            <svg v-else-if="z.key === 'alert'" viewBox="0 0 300 56" preserveAspectRatio="xMidYMid meet">
              <rect x="86" y="4" width="128" height="48" class="gr-art-line" opacity=".55" />
              <path d="M86 18 V4 H102 M198 4 H214 V18 M214 38 V52 H198 M102 52 H86 V38" class="gr-art-hot" />
              <path
                d="M150 14 C156 20 158 24 158 29 C158 34 154 37 150 37 C146 37 142 34 142 29 C142 24 144 20 150 14 Z"
                class="gr-art-hot fill"
              />
              <path d="M150 22 C153 25 153 28 151 31 C150 32 149 32 148 31 C146 28 147 25 150 22 Z" class="gr-art-dot" />
              <path d="M226 15 A14 14 0 0 1 226 41" class="gr-art-hot" opacity=".6" />
              <path d="M237 9 A24 24 0 0 1 237 47" class="gr-art-hot" opacity=".34" />
            </svg>

            <!-- 地图区：栅格地图 + 机器狗位姿与朝向 -->
            <svg v-else-if="z.key === 'map'" viewBox="0 0 300 56" preserveAspectRatio="xMidYMid meet">
              <path d="M20 56 V4 M80 56 V4 M140 56 V4 M200 56 V4 M260 56 V4" class="gr-art-line" opacity=".45" />
              <path d="M4 14 H296 M4 30 H296 M4 46 H296" class="gr-art-line" opacity=".45" />
              <g class="gr-art-dim">
                <circle cx="44" cy="38" r="1.5" />
                <circle cx="58" cy="20" r="1.5" />
                <circle cx="76" cy="32" r="1.5" />
                <circle cx="96" cy="24" r="1.5" />
                <circle cx="112" cy="42" r="1.5" />
                <circle cx="128" cy="18" r="1.5" />
                <circle cx="148" cy="34" r="1.5" />
                <circle cx="168" cy="24" r="1.5" />
                <circle cx="184" cy="44" r="1.5" />
              </g>
              <circle cx="208" cy="28" r="10" class="gr-art-soft" opacity=".45" />
              <path d="M208 28 L224 18" class="gr-art-hot" />
              <circle cx="208" cy="28" r="3.2" class="gr-art-dot" />
            </svg>

            <!-- 状态区：视频 / 告警 / 地图三路汇到看板服务器 -->
            <svg v-else viewBox="0 0 300 56" preserveAspectRatio="xMidYMid meet">
              <path d="M18 12 H86 M18 28 H86 M18 44 H86" class="gr-art-soft" />
              <path d="M86 12 V44" class="gr-art-line" />
              <path d="M86 28 H198" class="gr-art-line" />
              <rect x="198" y="14" width="88" height="28" class="gr-art-hot" />
              <path d="M210 22 H262 M210 28 H262 M210 34 H262" class="gr-art-line" />
              <circle cx="274" cy="22" r="2" class="gr-art-dot" />
            </svg>
          </div>

          <p class="gr-zone-src">{{ z.desc }}</p>
        </article>
      </section>

      <aside class="gr-lat" aria-label="全链路时延">
        <div class="gr-lat-k">全链路时延</div>
        <div class="gr-lat-title">从火焰出现<br>到看板告警</div>
        <div class="gr-lat-big">1.8<span>秒</span></div>
        <div class="gr-lat-rule" />
        <p class="gr-lat-desc">火源移除后，告警自动消除<br>回归正常巡检。</p>
        <div class="gr-lat-status">
          <i />
          <span>看板测试通过</span>
        </div>
      </aside>
    </div>

    <div class="gr-pipe" aria-label="全链路事件流">
      <template v-for="(p, i) in pipe" :key="p.cn">
        <div class="gr-pipe-node" :style="{ '--i': i }">
          <b>{{ p.cn }}</b>
          <small>{{ p.src }}</small>
        </div>
        <span v-if="i < pipe.length - 1" class="gr-pipe-link" aria-hidden="true" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

// 四区只写“数据来源 + 更新方式”，不写任何编号、坐标、数量
const zones = [
  {
    no: '01',
    cn: '视频区',
    key: 'video',
    tag: '实机视频流服务',
    desc: '厂区与机器狗画面，持续推到大屏上。',
  },
  {
    no: '02',
    cn: '告警区',
    key: 'alert',
    tag: '边缘端检测流',
    desc: 'RDK 本地检测火焰，经局域网推到看板。',
  },
  {
    no: '03',
    cn: '地图区',
    key: 'map',
    tag: 'SLAM + rosbridge',
    desc: '雷达建图与机器狗位姿，经局域网回传。',
  },
  {
    no: '04',
    cn: '状态区',
    key: 'status',
    tag: '看板服务器',
    desc: '汇总各路数据，算出机器狗当前状态。',
  },
]

// 事件流：每一格下面标的是数据从哪来
const pipe = [
  { cn: '火焰', src: '厂区摄像头' },
  { cn: '检测', src: '边缘端 RDK' },
  { cn: '告警', src: '局域网 → 看板' },
  { cn: '派狗', src: '值守人员' },
  { cn: '处置', src: '机器狗回传' },
]
</script>

<style scoped>
.gr-chain {
  height: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) 50px;
  gap: 8px;
  padding: 18px 56px 12px;
  overflow: hidden;
}

/* ---------- head ---------- */
.gr-chain-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.gr-chain-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot {
  color: var(--accent);
}
.gr-chain-sub {
  margin: 0;
  max-width: 360px;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
  text-align: right;
}

/* ---------- four-zone wall ---------- */
.gr-chain-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 210px;
  gap: 14px;
  min-height: 0;
}
.gr-wall {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 1px;
  min-width: 0;
  min-height: 0;
  border: 1px solid #414c54;
  background: #414c54;
  overflow: hidden;
}
.gr-wall-corner {
  position: absolute;
  z-index: 3;
  width: 12px;
  height: 12px;
  border: 0 solid var(--accent);
  pointer-events: none;
}
.gr-wall-corner.c1 { left: 0; top: 0; border-left-width: 1px; border-top-width: 1px; }
.gr-wall-corner.c2 { right: 0; top: 0; border-right-width: 1px; border-top-width: 1px; }
.gr-wall-corner.c3 { left: 0; bottom: 0; border-left-width: 1px; border-bottom-width: 1px; }
.gr-wall-corner.c4 { right: 0; bottom: 0; border-right-width: 1px; border-bottom-width: 1px; }

.gr-zone {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 9px 12px 10px;
  background: #161c21;
  overflow: hidden;
}
.gr-zone-head {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 7px;
  min-width: 0;
}
.gr-zone-head i {
  font: 700 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.gr-zone-head b {
  font: 700 0.92rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.gr-zone-head em {
  margin-left: auto;
  overflow: hidden;
  font: 500 0.78rem/1.25 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.gr-zone-art {
  flex: 1;
  min-height: 0;
  margin: 3px 0 2px;
}
.gr-zone-art svg {
  display: block;
  width: 100%;
  height: 100%;
}
.gr-art-line {
  fill: none;
  stroke: #414d55;
  stroke-width: 1;
}
.gr-art-soft {
  fill: none;
  stroke: #636f77;
  stroke-width: 1;
}
.gr-art-hot {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.2;
  stroke-linejoin: round;
}
.gr-art-hot.fill {
  fill: rgba(255, 90, 31, 0.16);
}
.gr-art-dot {
  fill: var(--accent);
  stroke: none;
}
.gr-art-dim {
  fill: #95a0a8;
  opacity: 0.55;
}
.gr-art-scan {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1;
  opacity: 0.35;
  transform-box: view-box;
  animation: gr-scan 2.6s linear infinite;
}
.gr-art-scan.alt {
  animation-delay: -1.3s;
}
@keyframes gr-scan {
  0% { transform: translateY(-8px); }
  100% { transform: translateY(8px); }
}

.gr-zone-src {
  flex: none;
  margin: 0;
  padding-left: 8px;
  border-left: 2px solid rgba(255, 90, 31, 0.55);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg);
}

/* ---------- latency rail ---------- */
.gr-lat {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 12px 12px 11px;
  border: 1px solid var(--line);
  background: #171e22;
  overflow: hidden;
}
.gr-lat-k {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-lat-title {
  margin-top: 7px;
  font: 700 0.92rem/1.32 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-lat-big {
  margin: 9px 0 7px;
  font: 700 4.6rem/0.82 var(--font-display);
  letter-spacing: -0.07em;
  color: var(--accent);
}
.gr-lat-big span {
  margin-left: 3px;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0;
  color: var(--fg);
}
.gr-lat-rule {
  height: 1px;
  background: var(--line);
}
.gr-lat-desc {
  margin: 8px 0 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg);
}
.gr-lat-status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-lat-status i {
  width: 5px;
  height: 5px;
  background: var(--good);
}

/* ---------- event pipeline ---------- */
.gr-pipe {
  display: flex;
  align-items: flex-start;
  min-width: 0;
  padding-top: 5px;
  border-top: 1px solid var(--line);
}
.gr-pipe-node {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.gr-pipe-node b {
  font: 700 0.86rem/1 var(--font-display);
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.gr-pipe-node small {
  overflow: hidden;
  font: 500 0.78rem/1.25 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gr-pipe-node::before {
  content: '';
  width: 5px;
  height: 5px;
  margin-bottom: 2px;
  background: #414c54;
}
.gr-pipe-node:first-child::before { background: var(--accent); }
.gr-pipe-link {
  position: relative;
  flex: none;
  width: 24px;
  height: 1px;
  margin: 10px 10px 0;
  background: rgba(255, 90, 31, 0.55);
}
.gr-pipe-link::after {
  content: '';
  position: absolute;
  right: -1px;
  top: -3px;
  border-left: 5px solid var(--accent);
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

/* ---------- motion ---------- */
.gr-chain.is-active .gr-wall {
  animation: gr-wall-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes gr-wall-in {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}
.gr-chain.is-active .gr-zone {
  animation: gr-zone-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(120ms + var(--i) * 70ms);
}
@keyframes gr-zone-in {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: none; }
}
.gr-chain.is-active .gr-pipe-node {
  animation: gr-pipe-in 0.36s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(420ms + var(--i) * 60ms);
}
@keyframes gr-pipe-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .gr-chain .gr-wall,
  .gr-chain .gr-zone,
  .gr-chain .gr-pipe-node,
  .gr-chain .gr-art-scan {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-chain .gr-wall,
  .gr-chain .gr-zone,
  .gr-chain .gr-pipe-node,
  .gr-chain .gr-art-scan {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
