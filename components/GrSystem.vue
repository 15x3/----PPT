<template>
  <div class="gr-system" :class="{ 'is-active': isActive }">
    <header class="gr-system-head">
      <div class="gr-system-heading">
        <span class="gr-system-mark" aria-hidden="true" />
        <h1 class="gr-system-title">一套面向厂区火灾的巡检救援系统</h1>
      </div>
      <span class="gr-system-head-en">SYSTEM OVERVIEW</span>
    </header>

    <div class="gr-system-grid">
      <ol class="gr-system-list">
        <li
          v-for="(c, i) in caps"
          :key="c.name"
          class="gr-system-item"
          :style="{ '--i': i }"
        >
          <span class="gr-system-no">0{{ i + 1 }}</span>
          <div class="gr-system-copy">
            <div class="gr-system-name">
              {{ c.name }}<i aria-hidden="true">·</i><span>{{ c.tag }}</span>
            </div>
            <p class="gr-system-desc">{{ c.desc }}</p>
          </div>
        </li>
      </ol>

      <figure class="gr-system-figure">
        <div class="gr-system-media">
          <span class="gr-system-hair" aria-hidden="true" />
          <div class="gr-system-photo">
            <img src="/media/s05-8b4449a6c4.png" alt="四足机器狗实拍" />
            <span class="gr-system-photo-tag">S05 · 机器狗实拍</span>
          </div>
        </div>
        <figcaption class="gr-system-cap">
          <span>四足机器狗 · 移动视角</span>
          <span>QUADRUPED / FIELD UNIT</span>
        </figcaption>
      </figure>
    </div>

    <footer class="gr-system-goal">
      <span class="gr-system-goal-bar" aria-hidden="true" />
      <span class="gr-system-goal-text">检测 — 告警 — 巡检 — 处置，一套闭环</span>
      <span class="gr-system-goal-en">ONE SYSTEM / THREE LAYERS</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const caps = [
  {
    name: '固定摄像头',
    tag: '第一道防线',
    desc: '厂区监控画面接入边缘算力，实时识别早期明火与烟雾',
  },
  {
    name: '四足机器狗',
    tag: '巡检补充',
    desc: '自主行走与 SLAM 建图，覆盖人工巡检难以到达的区域',
  },
  {
    name: '火场先锋',
    tag: '辅助救灾',
    desc: '危险发生时替代人员进入火场，回传画面与火势点位',
  },
]
</script>

<style scoped>
.gr-system {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 8px;
  overflow: hidden;
}

/* ---------- header ---------- */
.gr-system-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-system-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
.gr-system-mark {
  width: 4px;
  height: 28px;
  flex: none;
  background: var(--accent);
}
.gr-system-title {
  margin: 0;
  font: 700 1.9rem/1.1 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gr-system-head-en {
  flex: none;
  padding-bottom: 3px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--fg-dim);
}

/* ---------- two columns ---------- */
.gr-system-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 0.86fr 1.14fr;
  gap: 26px;
  padding-top: 14px;
}

.gr-system-list {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}
.gr-system-item {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 10px;
  padding: 15px 0;
  border-top: 1px solid var(--line);
}
.gr-system-item:last-child {
  border-bottom: 1px solid var(--line);
}
.gr-system-no {
  padding-top: 4px;
  font: 700 0.6rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gr-system-name {
  display: flex;
  align-items: baseline;
  gap: 7px;
  font: 700 1.04rem/1.25 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
.gr-system-name i {
  font-style: normal;
  color: var(--accent);
}
.gr-system-name span {
  font: 500 0.66rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gr-system-desc {
  margin: 5px 0 0;
  font: 500 0.78rem/1.55 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- photo: hard frame + accent edge + outer hairline ---------- */
.gr-system-figure {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  margin: 0;
}
.gr-system-media {
  position: relative;
  flex: 1;
  min-height: 0;
}
.gr-system-hair {
  position: absolute;
  inset: -8px;
  border: 1px solid var(--line);
  pointer-events: none;
}
.gr-system-photo {
  position: relative;
  height: 100%;
  min-height: 0;
  border: 1px solid #414c55;
  border-left: 4px solid var(--accent);
  background: #161b1f;
  overflow: hidden;
}
.gr-system-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.9) contrast(1.05);
}
.gr-system-photo-tag {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 4px 8px;
  background: rgba(7, 9, 10, 0.8);
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}
.gr-system-cap {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  padding-top: 16px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fg-dim);
}

/* ---------- bottom conclusion ---------- */
.gr-system-goal {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  padding-top: 11px;
  border-top: 1px solid var(--line);
}
.gr-system-goal-bar {
  width: 3px;
  height: 17px;
  flex: none;
  background: var(--accent);
}
.gr-system-goal-text {
  font: 700 0.94rem/1.2 var(--font-display);
  letter-spacing: -0.015em;
  color: var(--fg);
}
.gr-system-goal-en {
  margin-left: auto;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}

/* ---------- entrance: three capabilities rise in sequence ---------- */
.gr-system.is-active .gr-system-title,
.gr-system.is-active .gr-system-head-en {
  animation: gr-sys-fade 0.4s ease both;
}
.gr-system.is-active .gr-system-title { animation-delay: 100ms; }
.gr-system.is-active .gr-system-head-en { animation-delay: 160ms; }
.gr-system.is-active .gr-system-goal {
  animation: gr-sys-fade 0.4s ease 560ms both;
}
.gr-system.is-active .gr-system-cap {
  animation: gr-sys-fade 0.4s ease 420ms both;
}
.gr-system.is-active .gr-system-item {
  animation: gr-sys-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(180ms + var(--i) * 110ms);
}
.gr-system.is-active .gr-system-photo {
  animation: gr-sys-reveal 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}
.gr-system.is-active .gr-system-hair {
  animation: gr-sys-fade 0.4s ease 300ms both;
}

@keyframes gr-sys-rise {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-sys-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes gr-sys-reveal {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}

/* ---------- print / reduced motion: completion state ---------- */
@media print {
  .gr-system-title,
  .gr-system-head-en,
  .gr-system-goal,
  .gr-system-cap,
  .gr-system-item,
  .gr-system-photo,
  .gr-system-hair {
    animation: none !important;
    clip-path: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-system-title,
  .gr-system-head-en,
  .gr-system-goal,
  .gr-system-cap,
  .gr-system-item,
  .gr-system-photo,
  .gr-system-hair {
    animation: none !important;
    clip-path: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
