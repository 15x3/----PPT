<template>
  <div class="gr-edge" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-edge-head">
      <div>
        <div class="gr-eyebrow">EDGE COMPUTING / FIRE EARLY-WARNING</div>
        <h1 class="gr-edge-title">
          边缘算力检测<span class="gr-edge-dot">·</span><em>巡检与救援一体</em>
        </h1>
      </div>
      <div class="gr-edge-gate">
        <span class="gr-edge-gate-k">PATROL + RESCUE / ONE DOG</span>
        <p>摄像头常态防控，危险时机器狗代替人员进入火场</p>
      </div>
    </header>

    <div class="gr-edge-main">
      <section class="gr-edge-view">
        <div class="gr-edge-frame">
          <svg class="gr-edge-scene" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="640" height="360" fill="#0b0f12" />
            <path d="M0 128 H640" stroke="#253037" />
            <path d="M0 96 H640" stroke="#161d22" />

            <g stroke="#1a2228" stroke-width="1">
              <path d="M320 128 L-120 360" />
              <path d="M320 128 L40 360" />
              <path d="M320 128 L200 360" />
              <path d="M320 128 L320 360" />
              <path d="M320 128 L440 360" />
              <path d="M320 128 L600 360" />
              <path d="M320 128 L760 360" />
              <path d="M0 180 H640" />
              <path d="M0 230 H640" />
              <path d="M0 292 H640" />
            </g>

            <g fill="#12191e" stroke="#283239">
              <rect x="0" y="64" width="132" height="104" />
              <rect x="16" y="88" width="46" height="74" />
              <rect x="80" y="78" width="22" height="92" />
              <rect x="112" y="94" width="18" height="58" />
            </g>
            <g stroke="#334048" fill="none">
              <path d="M52 64 V40 H92 V78" />
              <path d="M102 78 V50 H126" />
            </g>

            <g fill="#10171c" stroke="#2a353c">
              <rect x="492" y="58" width="148" height="118" />
              <rect x="520" y="78" width="52" height="98" />
              <rect x="586" y="68" width="34" height="108" />
            </g>
            <g stroke="#334048" fill="none">
              <path d="M546 78 V46 H600 V68" />
              <path d="M512 108 H492" />
            </g>

            <g fill="#202b31">
              <rect x="16" y="150" width="46" height="6" />
              <rect x="112" y="140" width="18" height="6" />
              <rect x="520" y="162" width="52" height="5" />
            </g>

            <g fill="#172127" stroke="#2d383f">
              <rect x="96" y="276" width="76" height="28" />
              <rect x="166" y="268" width="22" height="20" />
              <path d="M108 304 V330 M124 304 V332 M152 304 V330 M164 304 V332" fill="none" />
              <path d="M172 270 L184 262" fill="none" />
            </g>

            <g fill="#8b959c" opacity="0.08">
              <path d="M448 214 L438 170 L458 186 L470 138 L486 184 L502 158 L510 208 Z" />
              <path d="M430 220 L444 198 L462 214 L476 188 L492 214 L506 200 L514 226 Z" opacity="0.7" />
            </g>

            <g fill="#ff5a1f">
              <path d="M446 294 L456 246 L468 264 L478 218 L492 262 L504 240 L514 288 L500 312 L462 312 Z" opacity="0.2" />
              <path d="M462 294 L470 260 L480 274 L488 242 L498 282 L504 294 L494 308 L470 308 Z" opacity="0.5" />
            </g>

            <g stroke="#2a1a12" opacity="0.5">
              <path d="M430 320 H530" />
              <path d="M420 336 H544" />
            </g>
          </svg>

          <div class="gr-edge-hud gr-edge-hud-top">
            <span>FIXED + ROBOT</span>
            <span><i />LIVE</span>
          </div>

          <div class="gr-edge-box gr-edge-box-fire">
            <span><i />FIRE <b>0.93</b></span>
          </div>
          <div class="gr-edge-box gr-edge-box-smoke">
            <span><i />SMOKE <b>0.81</b></span>
          </div>

          <div class="gr-edge-scan" />

          <div class="gr-edge-hud gr-edge-hud-bottom">
            <span>ROS2 / VIDEO</span>
            <span>YOLO / FRAME INFERENCE</span>
          </div>

          <i class="gr-edge-corner gr-edge-corner-1" />
          <i class="gr-edge-corner gr-edge-corner-2" />
          <i class="gr-edge-corner gr-edge-corner-3" />
          <i class="gr-edge-corner gr-edge-corner-4" />
        </div>

        <div class="gr-edge-caption">
          边缘算力就地推理，检测框与置信度随视频流一起回传
        </div>
      </section>

      <section class="gr-edge-chain">
        <div class="gr-edge-chain-head">
          <span class="gr-eyebrow">一条视频流的边缘路径</span>
          <span class="gr-edge-step">{{ String(lit).padStart(2, '0') }} / 04</span>
        </div>

        <div class="gr-edge-nodes">
          <div
            v-for="(n, i) in nodes"
            :key="n.cn"
            class="gr-edge-node"
            :class="{ on: i < lit, cur: i === lit - 1 }"
            :style="{ '--i': i }"
          >
            <span class="gr-edge-node-dot" />
            <div class="gr-edge-node-main">
              <div class="gr-edge-node-top">
                <span class="gr-edge-node-no">0{{ i + 1 }}</span>
                <span class="gr-edge-node-en">{{ n.en }}</span>
              </div>
              <div class="gr-edge-node-title">{{ n.cn }}</div>
              <p>{{ n.desc }}</p>
            </div>
          </div>
        </div>

        <div class="gr-edge-chain-foot">
          <i />画面不出厂区即可得结论
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const lit = computed(() => Math.min(props.active + 2, 4))

const nodes = [
  {
    cn: '厂区摄像头 + 机器狗',
    en: 'CAMERA / DUAL VIEW',
    desc: '摄像头守住常态防控，机器狗补上移动巡检视角',
  },
  {
    cn: 'ROS2 视频流',
    en: 'ROS2 / VIDEO STREAM',
    desc: '厂区与机器狗两路画面，统一进入 ROS2 视频流',
  },
  {
    cn: '边缘算力逐帧推理',
    en: 'RDK / FRAME INFERENCE',
    desc: 'RDK 边缘算力板承载自训练模型，画面不出厂区',
  },
  {
    cn: 'YOLO 火焰检测',
    en: 'YOLOv26 / STREAM OUT',
    desc: '检测框 + 置信度回传；危险时机械狗代替人员进入火场',
  },
]
</script>

<style scoped>
.gr-edge {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px 56px 14px;
}

.gr-edge-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex: 0 0 auto;
}

.gr-edge-title {
  margin: 7px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.95rem;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.gr-edge-title em {
  margin-left: 10px;
  font-style: normal;
  font-size: 1.12rem;
  font-weight: 700;
  color: #b9c1c6;
  letter-spacing: 0.01em;
}

.gr-edge-dot {
  margin-left: 6px;
  color: var(--accent);
}

.gr-edge-gate {
  flex: 0 0 226px;
  padding-left: 13px;
  border-left: 1px solid var(--line);
  text-align: right;
}

.gr-edge-gate-k {
  font: 700 0.55rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}

.gr-edge-gate p {
  margin: 7px 0 0;
  font: 600 0.7rem/1.35 var(--font-body);
  color: var(--fg);
}

.gr-edge-main {
  display: grid;
  grid-template-columns: 1.03fr 0.97fr;
  align-items: center;
  gap: 30px;
  flex: 1;
  min-height: 0;
}

.gr-edge-view {
  min-width: 0;
}

.gr-edge-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #0b0f12;
  border: 1px solid #303a41;
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.42);
}

.gr-edge-scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.gr-edge-hud {
  position: absolute;
  left: 9px;
  right: 9px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 600 0.46rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #b7c0c5;
}

.gr-edge-hud span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 5px;
  background: rgba(7, 9, 10, 0.58);
}

.gr-edge-hud-top {
  top: 8px;
}

.gr-edge-hud-bottom {
  bottom: 8px;
  color: #8e9aa0;
}

.gr-edge-hud i {
  width: 5px;
  height: 5px;
  background: var(--good);
}

.gr-edge-box {
  position: absolute;
  border: 1.5px solid var(--accent);
}

.gr-edge-box span {
  position: absolute;
  left: 2px;
  top: 2px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px;
  background: var(--accent);
  color: #08090a;
  font: 700 0.46rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.gr-edge-box span i {
  width: 3px;
  height: 3px;
  background: #08090a;
}

.gr-edge-box span b {
  font-weight: 700;
}

.gr-edge-box-fire {
  left: 63%;
  top: 54%;
  width: 23%;
  height: 34%;
}

.gr-edge-box-smoke {
  left: 66%;
  top: 35%;
  width: 18%;
  height: 18%;
}

.gr-edge-box-fire::before,
.gr-edge-box-fire::after,
.gr-edge-box-smoke::before,
.gr-edge-box-smoke::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  border-color: #ffd0ba;
}

.gr-edge-box-fire::before {
  left: -1px;
  top: -1px;
  border-left: 1px solid;
  border-top: 1px solid;
}

.gr-edge-box-fire::after {
  right: -1px;
  bottom: -1px;
  border-right: 1px solid;
  border-bottom: 1px solid;
}

.gr-edge-box-smoke::before {
  right: -1px;
  top: -1px;
  border-right: 1px solid;
  border-top: 1px solid;
}

.gr-edge-box-smoke::after {
  left: -1px;
  bottom: -1px;
  border-left: 1px solid;
  border-bottom: 1px solid;
}

.gr-edge-scan {
  position: absolute;
  left: 0;
  right: 0;
  top: 6%;
  height: 1px;
  background: var(--accent);
  animation: gr-edge-scan 1.5s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate;
  pointer-events: none;
}

.gr-edge-scan::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -6px;
  height: 12px;
  background: rgba(255, 90, 31, 0.06);
}

@keyframes gr-edge-scan {
  from { top: 6%; }
  to { top: 92%; }
}

.gr-edge-corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 0 solid var(--fg);
  opacity: 0.5;
}

.gr-edge-corner-1 {
  left: 0;
  top: 0;
  border-left-width: 1px;
  border-top-width: 1px;
}

.gr-edge-corner-2 {
  right: 0;
  top: 0;
  border-right-width: 1px;
  border-top-width: 1px;
}

.gr-edge-corner-3 {
  left: 0;
  bottom: 0;
  border-left-width: 1px;
  border-bottom-width: 1px;
}

.gr-edge-corner-4 {
  right: 0;
  bottom: 0;
  border-right-width: 1px;
  border-bottom-width: 1px;
}

.gr-edge-caption {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 12px;
  padding-left: 10px;
  border-left: 2px solid var(--accent);
  font: 500 0.68rem/1.45 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
}

.gr-edge-chain {
  min-width: 0;
  padding-left: 2px;
}

.gr-edge-chain-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.gr-edge-step {
  font: 700 0.52rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}

.gr-edge-nodes {
  position: relative;
  padding-left: 2px;
}

.gr-edge-nodes::before {
  content: '';
  position: absolute;
  left: 11px;
  top: 16px;
  bottom: 16px;
  width: 1px;
  background: #2c353c;
}

.gr-edge-node {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  padding: 9px 0 9px 30px;
  border-bottom: 1px solid var(--line);
  opacity: 0.42;
  transition: opacity 0.22s ease, background 0.22s ease;
}

.gr-edge-node.on {
  opacity: 1;
}

.gr-edge-node.cur {
  background: rgba(255, 90, 31, 0.055);
}

.gr-edge-node-dot {
  position: absolute;
  left: 7px;
  top: 50%;
  width: 9px;
  height: 9px;
  transform: translateY(-50%);
  background: #0e1114;
  border: 1px solid #4b565e;
}

.gr-edge-node.on .gr-edge-node-dot {
  background: var(--good);
  border-color: var(--good);
}

.gr-edge-node.cur .gr-edge-node-dot {
  background: var(--accent);
  border-color: var(--accent);
}

.gr-edge-node-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.gr-edge-node-no {
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #667178;
}

.gr-edge-node.on .gr-edge-node-no {
  color: var(--accent);
}

.gr-edge-node-en {
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #5d686f;
}

.gr-edge-node-title {
  margin-top: 4px;
  font: 700 0.82rem/1.15 var(--font-body);
  color: var(--fg);
}

.gr-edge-node p {
  margin: 4px 0 0;
  font: 500 0.67rem/1.35 var(--font-body);
  color: var(--fg-dim);
}

.gr-edge-chain-foot {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-top: 8px;
  font: 500 0.48rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #5e696f;
}

.gr-edge-chain-foot i {
  width: 4px;
  height: 4px;
  background: var(--good);
}

.gr-edge.is-active .gr-edge-frame {
  animation: gr-edge-frame-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.gr-edge.is-active .gr-edge-box {
  animation: gr-edge-box-in 0.16s linear both;
}

.gr-edge.is-active .gr-edge-box-fire {
  animation-delay: 520ms;
}

.gr-edge.is-active .gr-edge-box-smoke {
  animation-delay: 620ms;
}

.gr-edge.is-active .gr-edge-node {
  animation: gr-edge-node-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(120ms + var(--i) * 90ms);
}

.gr-edge.is-active .gr-edge-caption {
  animation: gr-edge-fade-in 0.4s ease-out 0.72s both;
}

@keyframes gr-edge-frame-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@keyframes gr-edge-box-in {
  from { clip-path: inset(0 100% 0 0); opacity: 0; }
  to { clip-path: inset(0 0 0 0); opacity: 1; }
}

@keyframes gr-edge-node-in {
  from { transform: translateX(10px); }
  to { transform: none; }
}

@keyframes gr-edge-fade-in {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-edge-scan {
    display: none;
  }

  .gr-edge.is-active .gr-edge-frame,
  .gr-edge.is-active .gr-edge-box,
  .gr-edge.is-active .gr-edge-node,
  .gr-edge.is-active .gr-edge-caption {
    animation: none !important;
    transform: none !important;
    clip-path: none !important;
  }

  .gr-edge.is-active .gr-edge-frame,
  .gr-edge.is-active .gr-edge-box,
  .gr-edge.is-active .gr-edge-caption {
    opacity: 1 !important;
  }
}

@media print {
  .gr-edge-scan {
    display: none;
  }

  .gr-edge-frame,
  .gr-edge-box,
  .gr-edge-node,
  .gr-edge-caption {
    animation: none !important;
    transform: none !important;
    clip-path: none !important;
  }

  .gr-edge-frame,
  .gr-edge-box,
  .gr-edge-caption {
    opacity: 1 !important;
  }
}
</style>
