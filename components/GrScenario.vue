<template>
  <div class="gr-scenario" :class="{ 'is-active': isActive }">
    <header class="gr-scenario-head">
      <div>
        <div class="gr-eyebrow">SCENARIO / LIVE DRILL</div>
        <h2 class="gr-scenario-title">夜间厂房例行巡检 · 模拟火情<span>.</span></h2>
      </div>
      <div class="gr-scenario-meta">
        <i />
        <span>SIMULATED FIRE / 04 CREW</span>
      </div>
    </header>

    <div class="gr-scenario-grid">
      <section class="gr-brief" aria-label="场景设定">
        <div class="gr-brief-top">
          <div class="gr-brief-label">场景设定</div>
          <h3>夜间厂房</h3>
          <p>例行巡检 · 放置火焰图片模拟火灾</p>
          <div class="gr-brief-flow">
            摄像头监控 <i>→</i> 触发预警 <i>→</i> 机器狗灾情判断
          </div>
        </div>

        <figure class="gr-night">
          <img
            src="/media/s37-2cde30d9bc.png"
            alt="厂房内放置火焰标识，队员进行巡检与火情确认"
          >
          <div class="fire-box">
            <AsciiFire
              v-for="(f, i) in fires"
              :key="i"
              class="gr-fire"
              :style="{
                left: f.left,
                bottom: f.bottom,
                fontSize: `${f.fs}px`,
                opacity: f.opacity,
                animationDelay: f.delay,
              }"
            />
          </div>
          <span class="gr-night-corner c1" />
          <span class="gr-night-corner c2" />
          <span class="gr-night-corner c3" />
          <span class="gr-night-corner c4" />
          <figcaption class="gr-night-tag">
            <i />
            SIM FIRE / 模拟火源
          </figcaption>
        </figure>
      </section>


    </div>

    <div class="gr-timeline" aria-label="演练时间线">
      <div class="gr-tl-label">DRILL FLOW</div>
      <div class="gr-tl-track">
        <div
          v-for="(t, i) in timeline"
          :key="t.cn"
          class="gr-tl-step"
          :class="{ on: i === 0 }"
        >
          <i />
          <b>{{ t.cn }}</b>
          <small>{{ t.en }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
import AsciiFire from './AsciiFire.vue'

interface Person {
  role: string
  duty: string
}

interface TimelineStep {
  cn: string
  en: string
}

const people: Person[] = [
  { role: '主讲', duty: '统筹演练，确认火情并下达派出指令' },
  { role: '二号队员', duty: '操控机械狗进入火场，绘制 SLAM 地图' },
  { role: '三号队员', duty: '辅助场景设定，放置模拟火源' },
  { role: '四号队员', duty: '监控看板数据，回传告警信息' },
]

const timeline: TimelineStep[] = [
  { cn: '巡检', en: 'PATROL' },
  { cn: '预警', en: 'ALERT' },
  { cn: '派狗', en: 'DISPATCH' },
  { cn: '判断', en: 'ASSESS' },
]

const isActive = useIsSlideActive()

const fires = [
  { left: '4%', bottom: '22%', fs: 6.5, opacity: 0.62, delay: '0.35s' },
  { left: '18%', bottom: '21%', fs: 9, opacity: 0.78, delay: '0.15s' },
  { left: '35%', bottom: '22%', fs: 12, opacity: 0.95, delay: '0.3s' },
  { left: '53%', bottom: '23%', fs: 7.5, opacity: 0.7, delay: '0.55s' },
  { left: '68%', bottom: '21.5%', fs: 10, opacity: 0.85, delay: '0.2s' },
  { left: '84%', bottom: '23%', fs: 6, opacity: 0.6, delay: '0.75s' },
]
</script>

<style scoped>
.gr-scenario {
  display: grid;
  grid-template-rows: 52px minmax(0, 1fr) 46px;
  gap: 10px;
  height: 100%;
  padding: 18px 56px 12px;
}

/* ---------- head ---------- */
.gr-scenario-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-scenario-title {
  margin: 3px 0 0;
  font: 700 1.85rem/1 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-scenario-title span { color: var(--accent); }
.gr-scenario-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 3px;
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.15em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-scenario-meta i {
  width: 6px;
  height: 6px;
  background: var(--accent);
}

/* ---------- two columns ---------- */
.gr-scenario-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  min-height: 0;
}
.gr-brief {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.gr-brief-top {
  flex: none;
  padding: 0 0 8px 12px;
  border-left: 2px solid var(--accent);
}
.gr-brief-label {
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gr-brief-top h3 {
  margin: 5px 0 2px;
  font: 700 1.5rem/1.05 var(--font-display);
  letter-spacing: -0.025em;
}
.gr-brief-top p {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg);
}
.gr-brief-flow {
  margin-top: 7px;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-brief-flow i {
  margin: 0 3px;
  font-style: normal;
  color: var(--accent);
}

/* ---------- darkened scene photo ---------- */
.gr-night {
  position: relative;
  flex: 1;
  min-height: 0;
  margin: 8px 0 0;
  overflow: hidden;
  border: 1px solid #3a4247;
  background: #000;
}
.gr-night img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.55) contrast(1.18) saturate(0.6);
}
.gr-night::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(5, 13, 21, 0.34);
  mix-blend-mode: multiply;
  pointer-events: none;
}
.gr-night-corner {
  position: absolute;
  z-index: 2;
  width: 14px;
  height: 14px;
  border: 0 solid var(--accent);
  pointer-events: none;
}
.gr-night-corner.c1 { left: 0; top: 0; border-left-width: 2px; border-top-width: 2px; }
.gr-night-corner.c2 { right: 0; top: 0; border-right-width: 2px; border-top-width: 2px; }
.gr-night-corner.c3 { left: 0; bottom: 0; border-left-width: 2px; border-bottom-width: 2px; }
.gr-night-corner.c4 { right: 0; bottom: 0; border-right-width: 2px; border-bottom-width: 2px; }
.gr-night-tag {
  position: absolute;
  left: 9px;
  bottom: 9px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  background: rgba(7, 9, 10, 0.86);
  border: 1px solid rgba(255, 90, 31, 0.5);
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg);
}
.gr-night-tag i {
  width: 4px;
  height: 4px;
  background: var(--accent);
}

/* ---------- roster ---------- */
.gr-roster {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.gr-roster-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.gr-roster-head h3 {
  margin: 0;
  font: 700 1.05rem/1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-roster-head span {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-person {
  flex: 1;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding: 5px 0 5px 10px;
  border-bottom: 1px solid var(--line);
  border-left: 2px solid transparent;
  opacity: 0;
  transform: translateX(8px);
}
.gr-person:last-child { border-bottom: 0; }
.gr-person.lead {
  border-left-color: var(--accent);
  background: #0c0f11;
}
.gr-person-no {
  font: 700 0.76rem/1 var(--font-mono);
  color: var(--fg-dim);
}
.gr-person.lead .gr-person-no { color: var(--accent); }
.gr-person-role {
  font: 700 0.96rem/1.15 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-person p {
  margin: 4px 0 0;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gr-scenario.is-active .gr-person {
  animation: gr-person-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(180ms + var(--i) * 75ms);
}
@keyframes gr-person-in {
  to { opacity: 1; transform: none; }
}

/* ---------- ascii fire ---------- */
.fire-box {
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  aspect-ratio: 1536 / 864;
  transform: translateY(-50%);
  z-index: 2;
  pointer-events: none;
  overflow: hidden;
}
.gr-fire {
  position: absolute;
  transform-origin: 50% 100%;
  filter: contrast(1.1);
  animation: gr-fire-in 1.1s ease both;
}
@keyframes gr-fire-in {
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to { opacity: 0.92; transform: none; }
}

/* ---------- timeline ---------- */
.gr-timeline {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding-top: 7px;
  border-top: 1px solid var(--line);
}
.gr-tl-label {
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.15em;
  color: var(--fg-dim);
}
.gr-tl-track {
  position: relative;
  display: flex;
  align-items: flex-start;
  min-width: 0;
}
.gr-tl-track::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 3px;
  height: 1px;
  background: var(--line);
}
.gr-tl-step {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gr-tl-step i {
  position: relative;
  z-index: 1;
  width: 7px;
  height: 7px;
  background: var(--ink);
  border: 1px solid var(--fg-dim);
}
.gr-tl-step.on i {
  background: var(--accent);
  border-color: var(--accent);
}
.gr-tl-step b {
  font: 700 0.82rem/1 var(--font-display);
  letter-spacing: 0.02em;
}
.gr-tl-step small {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}

/* ---------- entrance ---------- */
.gr-scenario.is-active .gr-brief-top,
.gr-scenario.is-active .gr-night,
.gr-scenario.is-active .gr-tl-track {
  animation: gr-scene-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-scenario.is-active .gr-night { animation-delay: 90ms; }
.gr-scenario.is-active .gr-tl-track { animation-delay: 420ms; }
@keyframes gr-scene-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .gr-person,
  .gr-brief-top,
  .gr-night,
  .gr-tl-track {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-scenario.is-active .gr-person,
  .gr-scenario.is-active .gr-brief-top,
  .gr-scenario.is-active .gr-night,
  .gr-scenario.is-active .gr-tl-track {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
