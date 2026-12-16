<template>
  <div class="gr-sim" :class="{ 'is-active': isActive }">
    <header class="gr-sim-head">
      <div>
        <h2 class="gr-sim-title"><span class="gr-task-no">任务十</span> · 实机测试<span class="gr-task-dot">.</span></h2>
      </div>

      <div class="gr-sim-meter" aria-hidden="true">
        <i v-for="m in metrics" :key="m.cn" class="on" />
      </div>
    </header>

    <div class="gr-sim-body">
      <ol class="gr-acts">
        <li
          v-for="(m, i) in metrics"
          :key="m.cn"
          class="gr-act on"
          :style="{ '--i': i }"
        >
          <span class="gr-act-bar" aria-hidden="true" />
          <span class="gr-act-no">M0{{ i + 1 }}</span>
          <b class="gr-act-name">{{ m.cn }}</b>
          <em class="gr-act-desc">{{ m.desc }}</em>
        </li>
      </ol>

      <figure class="gr-stage">
        <span class="gr-stage-mark m1" aria-hidden="true" />
        <span class="gr-stage-mark m2" aria-hidden="true" />
        <span class="gr-stage-mark m3" aria-hidden="true" />
        <span class="gr-stage-mark m4" aria-hidden="true" />

        <video
          ref="videoEl"
          class="gr-stage-video"
          src="/media/p32-demo.mp4"
          muted
          loop
          playsinline
          preload="auto"
        />

        <span class="gr-stage-scan" aria-hidden="true" />

        <figcaption class="gr-stage-cap">机械狗动态位姿</figcaption>
      </figure>
    </div>

    <footer class="gr-loop3" aria-label="仿真验证、实际测量、参数回填三层闭环">
      <span class="gr-loop3-k">三层闭环</span>
      <ol class="gr-loop3-steps">
        <li>仿真验证</li>
        <li>实际测量</li>
        <li>参数回填</li>
      </ol>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const videoEl = ref<HTMLVideoElement | null>(null)

function play() {
  const v = videoEl.value
  if (!v) return
  v.play().catch(() => {})
}

watch(isActive, (on) => {
  const v = videoEl.value
  if (!v) return
  if (on) play()
  else v.pause()
})

onMounted(() => {
  if (isActive.value) play()
})

const metrics = [
  { cn: '站立', desc: '机身水平 / 静态抖动' },
  { cn: '蹲下', desc: '关节行程余量' },
  { cn: '前倾', desc: '重心纵向控制' },
  { cn: '后仰', desc: '俯仰平滑 / 四足离地' },
  { cn: '行走', desc: '直线度与滑步量' },
  { cn: '转向', desc: '左右转向 / 轨迹保持' },
]
</script>

<style scoped>
.gr-sim {
  height: 100%;
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr) auto;
  gap: 10px;
  padding: 16px 56px 12px;
  box-sizing: border-box;
}

/* ---------- head ---------- */
.gr-sim-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-sim-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }

.gr-sim-meter {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 5px;
}
.gr-sim-meter i {
  width: 26px;
  height: 4px;
  background: #2a3339;
  transition: background 0.35s ease;
}
.gr-sim-meter i.on { background: var(--accent); }
.gr-sim-meter i.cur { animation: gr-tick 1.5s ease-in-out infinite; }
@keyframes gr-tick {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

/* ---------- body ---------- */
.gr-sim-body {
  min-height: 0;
  display: grid;
  grid-template-columns: 306px minmax(0, 1fr);
  gap: 24px;
}

/* ---------- action list ---------- */
.gr-acts {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.gr-act {
  position: relative;
  display: grid;
  grid-template-columns: 30px auto minmax(0, 1fr);
  align-items: baseline;
  gap: 10px;
  padding: 8px 0 8px 14px;
  border-bottom: 1px solid #232b31;
  opacity: 0;
  transform: translateX(-12px);
  transition: opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.gr-act:last-child { border-bottom: 0; }
.gr-act.on { opacity: 1; transform: none; }

.gr-act-bar {
  position: absolute;
  left: 0;
  top: 22%;
  bottom: 22%;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: 50% 50%;
}
.gr-act.on .gr-act-bar { animation: gr-bar 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes gr-bar {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}

.gr-act-no {
  font: 700 0.72rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #5c686f;
}
.gr-act-no { color: var(--accent); }

.gr-act-name {
  font: 700 1.1rem/1.15 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-act-desc {
  min-width: 0;
  font: 500 0.78rem/1.3 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- stage ---------- */
.gr-stage-cap {
  position: absolute;
  left: 32px;
  top: 12px;
  z-index: 3;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: none;
  font: 700 0.8rem/1 var(--font-body);
  letter-spacing: 0.04em;
  color: var(--accent);
  white-space: nowrap;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.75);
}
.gr-stage-cap::before {
  content: '';
  width: 14px;
  height: 2px;
  background: var(--accent);
}

.gr-stage {
  position: relative;
  margin: 0;
  min-width: 0;
  min-height: 0;
  width: min(100%, 510px);
  justify-self: center;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.45);
}

.gr-stage-mark {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 0 solid rgba(18, 23, 26, 0.32);
  z-index: 2;
}
.gr-stage-mark { border-color: rgba(255, 255, 255, 0.26); }
.gr-stage-mark.m1 { left: 10px; top: 10px; border-left-width: 1px; border-top-width: 1px; }
.gr-stage-mark.m2 { right: 10px; top: 10px; border-right-width: 1px; border-top-width: 1px; }
.gr-stage-mark.m3 { left: 10px; bottom: 10px; border-left-width: 1px; border-bottom-width: 1px; }
.gr-stage-mark.m4 { right: 10px; bottom: 10px; border-right-width: 1px; border-bottom-width: 1px; }

.gr-stage {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.gr-stage-video {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #0b0f12;
  animation: gr-photo 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
/* warm pool of light behind the machine */
.gr-stage::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 54%;
  width: 86%;
  height: 82%;
  transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(255, 90, 31, 0.26), rgba(255, 90, 31, 0.06) 55%, transparent 78%);
  pointer-events: none;
  z-index: 0;
}
/* stage floor */
.gr-stage::after {
  content: '';
  position: absolute;
  left: 16%;
  right: 16%;
  bottom: 5%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 150, 90, 0.55), transparent);
  pointer-events: none;
  z-index: 0;
}
.gr-stage {
  border: 1px solid rgba(255, 255, 255, 0.12);
}

@keyframes gr-photo {
  from { opacity: 0; transform: scale(1.05); }
  to { opacity: 1; transform: none; }
}

/* a scan line crosses the print as each measurement lands */
.gr-stage-scan {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0;
  animation: gr-scanline 1.05s cubic-bezier(0.35, 0, 0.35, 1) 0.1s both;
}
@keyframes gr-scanline {
  0% { top: 0; opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}

/* ---------- foot ---------- */
.gr-loop3 {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
}
.gr-loop3-k {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-loop3-steps {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
  gap: 0;
}
.gr-loop3-steps li {
  position: relative;
  padding: 5px 16px 5px 14px;
  border: 1px solid rgba(255, 90, 31, 0.42);
  background: rgba(255, 90, 31, 0.07);
  font: 700 0.84rem/1.2 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gr-loop3-steps li + li { margin-left: 26px; }
.gr-loop3-steps li + li::before {
  content: '\2192';
  position: absolute;
  left: -22px;
  top: 50%;
  transform: translateY(-50%);
  font: 700 0.9rem/1 var(--font-mono);
  color: var(--accent);
}
.gr-loop3-steps li:last-child {
  border-color: var(--accent);
  background: rgba(255, 90, 31, 0.16);
}

@media (prefers-reduced-motion: reduce) {
  .gr-act { transition: none !important; }
  .gr-act.on { opacity: 1 !important; }
    .gr-act.on .gr-act-bar, .gr-stage-video { animation: none !important; }
  .gr-stage-scan { display: none !important; }
}
</style>
