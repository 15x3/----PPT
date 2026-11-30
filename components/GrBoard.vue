<template>
  <div class="gr-board" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-bh">
      <div>
        <div class="gr-eyebrow">DEPLOYMENT / 04 STEPS</div>
        <div class="gr-bh-title">任务八 <span class="sep">/</span> 把数据搬上屏幕</div>
      </div>
      <div class="gr-bh-note">
        <span class="badge">4 STEPS</span>
        <span>从部署验证到常态运行</span>
      </div>
    </header>

    <div class="gr-steps">
      <template v-for="(s, i) in steps" :key="s.no">
        <div class="gr-step" :class="{ hot: active === i, past: active > i }">
          <div class="gr-step-top">
            <span class="no">{{ s.no }}</span>
            <span class="tick" />
          </div>
          <div class="name">{{ s.name }}</div>
          <div class="desc">{{ s.desc }}</div>
        </div>
        <div v-if="i < 3" class="gr-sarrow" :class="{ on: active > i }" aria-hidden="true">
          <svg viewBox="0 0 28 8"><path d="M0 4H21" /><path d="M17 1l5 3-5 3" /></svg>
        </div>
      </template>
    </div>

    <figure class="gr-shot">
      <img src="/media/s16-3618091f87.png" alt="厂区监控大屏现场实拍">
      <span class="shot-scrim" />

      <div v-for="(z, i) in zones" :key="z.cn" class="gr-zone" :class="[z.pos, { on: active === i }]">
        <span class="fill" />
        <span class="brack" />
        <span class="lbl"><b>{{ z.en }}</b>{{ z.cn }}</span>
      </div>
    </figure>

    <div class="gr-shot-cap">
      <span>四区：视频 / 告警 / 地图 / 状态</span>
      <span class="dim">容器状态 — 端口监听 — 话题回传，三项机制验收数据真实性</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const steps = [
  { no: '01', name: '切换专用容器', desc: '从默认容器切到项目专用容器' },
  { no: '02', name: '启动 ROS2 主栈', desc: 'SLAM、底盘、雷达驱动一并拉起' },
  { no: '03', name: '启动视频服务', desc: '摄像头与数据通道就绪' },
  { no: '04', name: '运行 puppy_monitor', desc: 'VS Code 启动，浏览器查看' },
]

const zones = [
  { cn: '视频区', en: 'VIDEO', pos: 'tl' },
  { cn: '告警区', en: 'ALARM', pos: 'tr' },
  { cn: '地图区', en: 'MAP', pos: 'bl' },
  { cn: '状态区', en: 'STATUS', pos: 'br' },
]
</script>

<style scoped>
.gr-board {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 12px 56px 8px;
  gap: 7px;
}

/* ---------- header ---------- */
.gr-bh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.gr-bh-title {
  margin-top: 4px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.24rem;
  line-height: 1.06;
  letter-spacing: -0.02em;
}
.gr-bh-title .sep { color: var(--accent); padding: 0 2px; }
.gr-bh-note {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 2px;
  font: 500 0.54rem/1 var(--font-body);
  color: var(--fg-dim);
}
.badge {
  padding: 2px 5px;
  border: 1px solid rgba(255, 90, 31, 0.5);
  color: var(--accent);
  font: 700 0.42rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
}

/* ---------- steps ---------- */
.gr-steps {
  display: flex;
  align-items: stretch;
  height: 86px;
}
.gr-step {
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 8px 12px 9px;
  background: var(--ink-2);
  border: 1px solid var(--line);
  transition: border-color 0.24s ease, background 0.24s ease;
}
.gr-step::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: -1px;
  height: 2px;
  background: #2c343a;
  transition: background 0.24s ease;
}
.gr-step.hot {
  background: #17110d;
  border-color: rgba(255, 90, 31, 0.6);
}
.gr-step.hot::before { background: var(--accent); }
.gr-step.past::before { background: #6a3320; }

.gr-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gr-step-top .no {
  font: 700 1.16rem/1 var(--font-display);
  letter-spacing: -0.02em;
  color: #39434a;
  transition: color 0.24s ease;
}
.gr-step.hot .no { color: var(--accent); }
.gr-step-top .tick {
  width: 5px;
  height: 5px;
  background: #2c343a;
}
.gr-step.hot .tick { background: var(--accent); }
.gr-step.past .tick { background: rgba(200, 241, 53, 0.55); }

.gr-step .name {
  margin-top: 5px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.76rem;
  line-height: 1.2;
  color: var(--fg);
  white-space: nowrap;
}
.gr-step.hot .name { color: var(--accent); }
.gr-step .desc {
  margin-top: 3px;
  font: 500 0.6rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.gr-sarrow {
  flex: none;
  width: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gr-sarrow svg {
  width: 24px;
  height: 8px;
  fill: none;
  stroke: #39434a;
  stroke-width: 1;
  transition: stroke 0.24s ease;
}
.gr-sarrow.on svg { stroke: var(--accent); }

/* ---------- screenshot ---------- */
.gr-shot {
  position: relative;
  margin: 0;
  flex: 1;
  min-height: 0;
  border: 1px solid #39434a;
  background: #000;
  overflow: hidden;
}
.gr-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 44%;
}
.shot-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(7, 9, 10, 0.34) 0%, transparent 30%, transparent 68%, rgba(7, 9, 10, 0.72) 100%);
  pointer-events: none;
}

.gr-zone {
  position: absolute;
  width: 50%;
  height: 50%;
  transition: background 0.26s ease;
}
.gr-zone.tl { left: 0; top: 0; }
.gr-zone.tr { right: 0; top: 0; }
.gr-zone.bl { left: 0; bottom: 0; }
.gr-zone.br { right: 0; bottom: 0; }
.gr-zone .fill {
  position: absolute;
  inset: 0;
  background: transparent;
  box-shadow: inset 0 0 0 1px transparent;
  transition: background 0.26s ease, box-shadow 0.26s ease;
}
.gr-zone.on .fill {
  background: rgba(255, 90, 31, 0.055);
  box-shadow: inset 0 0 0 1px rgba(255, 90, 31, 0.34);
}

.gr-zone .brack {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 0 solid rgba(255, 90, 31, 0.55);
  transition: border-color 0.26s ease, width 0.26s ease, height 0.26s ease;
}
.gr-zone.tl .brack { left: 7px; top: 7px; border-left-width: 2px; border-top-width: 2px; }
.gr-zone.tr .brack { right: 7px; top: 7px; border-right-width: 2px; border-top-width: 2px; }
.gr-zone.bl .brack { left: 7px; bottom: 7px; border-left-width: 2px; border-bottom-width: 2px; }
.gr-zone.br .brack { right: 7px; bottom: 7px; border-right-width: 2px; border-bottom-width: 2px; }
.gr-zone.on .brack {
  border-color: var(--accent);
  width: 28px;
  height: 28px;
}

.gr-zone .lbl {
  position: absolute;
  display: flex;
  align-items: baseline;
  gap: 5px;
  padding: 3px 6px;
  background: rgba(7, 9, 10, 0.82);
  border: 1px solid #2a333a;
  font: 500 0.58rem/1 var(--font-body);
  color: #cfd6da;
  white-space: nowrap;
}
.gr-zone .lbl b {
  font: 700 0.38rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #59646c;
}
.gr-zone.on .lbl {
  border-color: var(--accent);
  color: var(--accent);
  background: rgba(23, 17, 13, 0.94);
}
.gr-zone.on .lbl b { color: rgba(255, 154, 118, 0.9); }
.gr-zone.tl .lbl { left: 33px; top: 12px; }
.gr-zone.tr .lbl { right: 33px; top: 12px; }
.gr-zone.bl .lbl { left: 33px; bottom: 12px; }
.gr-zone.br .lbl { right: 33px; bottom: 12px; }

/* ---------- caption ---------- */
.gr-shot-cap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 500 0.46rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #59646c;
  text-transform: uppercase;
  padding-top: 2px;
}
.gr-shot-cap .dim { color: #3f494f; }

@media (prefers-reduced-motion: reduce) {
  .gr-zone, .gr-zone .fill, .gr-zone .brack, .gr-step { transition: none; }
}
</style>
