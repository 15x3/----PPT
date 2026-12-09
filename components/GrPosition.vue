<template>
  <div class="gr-position" :class="{ 'is-active': isActive }">
    <div class="gr-position-bg" :style="{ backgroundImage: `url(${bg})` }" aria-hidden="true" />
    <div class="gr-position-veil" aria-hidden="true" />
    <div class="gr-position-grid" aria-hidden="true" />

    <div class="gr-position-reticle" aria-hidden="true">
      <i /><i /><i /><i />
      <span class="gr-position-cross" />
      <span class="gr-position-dot" />
    </div>

    <div class="gr-position-main">
      <h1 class="gr-position-line gr-position-line-a"><span>摄像头作第一道防线</span></h1>
      <h1 class="gr-position-line gr-position-line-b"><span>机器狗作火场先锋</span></h1>

      <div class="gr-position-rule" aria-hidden="true" />
      <p class="gr-position-sub">
        <i aria-hidden="true" />
        防控 — 巡检 — 救灾一体化，让数据从像素直达决策
      </p>

      <ul class="gr-position-conds">
        <li>断路</li>
        <li>断网</li>
        <li>断电</li>
      </ul>
      <p class="gr-position-eye">伸进火场的眼睛——让指挥端看得见、判得准</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const bg = `${import.meta.env.BASE_URL}media/position-fire.jpg`

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-position {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--ink);
}

/* ---------- background: 1px technical grid, fading to the right ---------- */
.gr-position-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image:
    linear-gradient(to right, rgba(238, 241, 242, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(238, 241, 242, 0.04) 1px, transparent 1px),
    linear-gradient(to right, rgba(238, 241, 242, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(238, 241, 242, 0.055) 1px, transparent 1px);
  background-size: 48px 48px, 48px 48px, 240px 240px, 240px 240px;
  -webkit-mask-image: radial-gradient(120% 105% at 14% 46%, #000 28%, transparent 86%);
  mask-image: radial-gradient(120% 105% at 14% 46%, #000 28%, transparent 86%);
  pointer-events: none;
}

/* ---------- camera reticle ---------- */
.gr-position-reticle {
  position: absolute;
  right: 62px;
  top: 186px;
  z-index: 1;
  width: 126px;
  height: 126px;
  border: 1px solid rgba(238, 241, 242, 0.22);
  opacity: 0.6;
  pointer-events: none;
}
.gr-position-reticle i {
  position: absolute;
  width: 10px;
  height: 10px;
  border: 0 solid var(--accent);
}
.gr-position-reticle i:nth-child(1) { left: -2px; top: -2px; border-left-width: 2px; border-top-width: 2px; }
.gr-position-reticle i:nth-child(2) { right: -2px; top: -2px; border-right-width: 2px; border-top-width: 2px; }
.gr-position-reticle i:nth-child(3) { left: -2px; bottom: -2px; border-left-width: 2px; border-bottom-width: 2px; }
.gr-position-reticle i:nth-child(4) { right: -2px; bottom: -2px; border-right-width: 2px; border-bottom-width: 2px; }
.gr-position-cross {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 1px;
  background: rgba(238, 241, 242, 0.28);
  transform: translate(-50%, -50%);
}
.gr-position-cross::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 1px;
  height: 34px;
  background: rgba(238, 241, 242, 0.28);
  transform: translate(-50%, -50%);
}
.gr-position-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5px;
  height: 5px;
  background: var(--accent);
  transform: translate(-50%, -50%);
}

/* ---------- statement ---------- */
.gr-position-main {
  position: absolute;
  left: 64px;
  top: 172px;
  z-index: 2;
  max-width: calc(100% - 128px);
}
.gr-position-line {
  margin: 0;
  font: 700 4.28rem/1.04 var(--font-display);
  letter-spacing: -0.045em;
  white-space: nowrap;
}
.gr-position-line span {
  display: block;
  clip-path: inset(0 0 0 0);
}
.gr-position-line-a { color: var(--fg); }
.gr-position-line-b {
  margin-left: 62px;
  color: var(--accent);
}

.gr-position-rule {
  width: 196px;
  height: 1px;
  margin: 26px 0 15px;
  background: var(--line);
}
.gr-position-sub {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font: 500 0.8rem/1.5 var(--font-body);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}
.gr-position-sub i {
  width: 6px;
  height: 6px;
  flex: none;
  background: var(--accent);
}

.gr-position-conds {
  display: flex;
  gap: 10px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}
.gr-position-conds li {
  padding: 6px 13px;
  border: 1px solid var(--accent);
  font: 700 0.78rem/1 var(--font-display);
  letter-spacing: 0.06em;
  color: var(--accent);
}
.gr-position-eye {
  margin: 14px 0 0;
  font: 600 0.9rem/1.4 var(--font-body);
  color: var(--fg);
}

/* ---------- entrance: hard mask wipe, 400ms per line, 120ms apart ---------- */
.gr-position.is-active .gr-position-line-a span {
  animation: gr-pos-wipe 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 200ms both;
}
.gr-position.is-active .gr-position-line-b span {
  animation: gr-pos-wipe 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 320ms both;
}
.gr-position.is-active .gr-position-rule {
  animation: gr-pos-fade 0.4s ease 540ms both;
}
.gr-position.is-active .gr-position-sub {
  animation: gr-pos-fade 0.42s ease 620ms both;
}
.gr-position.is-active .gr-position-conds,
.gr-position.is-active .gr-position-eye {
  animation: gr-pos-fade 0.42s ease 720ms both;
}
.gr-position.is-active .gr-position-reticle {
  animation: gr-pos-frame 0.5s ease 520ms both;
}

@keyframes gr-pos-wipe {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes gr-pos-fade {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-pos-frame {
  from { opacity: 0; }
  to { opacity: 0.6; }
}

/* ---------- print / reduced motion: completion state ---------- */
@media print {
  .gr-position-line span,
  .gr-position-rule,
  .gr-position-sub,
  .gr-position-conds,
  .gr-position-eye,
  .gr-position-reticle {
    animation: none !important;
    clip-path: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-position-line span,
  .gr-position-rule,
  .gr-position-sub,
  .gr-position-conds,
  .gr-position-eye,
  .gr-position-reticle {
    animation: none !important;
    clip-path: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}

.gr-position-bg {
  position: absolute;
  inset: 0;
  background-position: center 42%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.92) brightness(0.88);
}
.gr-position-veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.95) 0%, rgba(7, 9, 10, 0.82) 46%, rgba(7, 9, 10, 0.4) 78%, rgba(7, 9, 10, 0.2) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.7) 0%, rgba(7, 9, 10, 0) 30%, rgba(7, 9, 10, 0) 66%, rgba(7, 9, 10, 0.88) 100%);
}
</style>