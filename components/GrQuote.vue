<template>
  <div class="gq-page" :class="{ 'is-active': isActive }">
    <div class="gq-bg" aria-hidden="true" />
    <div class="gq-veil" aria-hidden="true" />

    <!-- P1 hairline: 12px band + 1px rule, 56px in from the top -->
    <div class="gq-hairline" aria-hidden="true" />

    <div class="gq-tags" aria-label="参赛选手">
      <span
        v-for="(m, i) in crew"
        :key="m.no"
        class="gq-tag"
        :style="{ '--c': m.color, '--i': i }"
      >
        <em>{{ m.no }}</em>{{ m.name }}
      </span>
    </div>

    <div class="gq-main">
      <h1 class="gq-title">
        <span class="gq-line"><span class="gq-inner">足下生<em>智</em></span></span>
        <span class="gq-line"><span class="gq-inner">慧眼巡<em>安</em></span></span>
      </h1>

      <div class="gq-rule" aria-hidden="true" />

      <p class="gq-sub">
        践行「人工智能+」行动与制造强国、安全发展战略<br />
        以职教之力守护生产安全
      </p>

      <p class="gq-thanks">谢谢各位评委老师</p>
    </div>

    <div class="gq-foot">
      <span>足智多谋护安全</span>
      <i aria-hidden="true" />
      <span>智能巡检向未来</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

// one accent per contestant, same palette as the gantt page
const crew = [
  { no: '01', name: '主讲', color: '#ff5a1f' },
  { no: '02', name: '二号', color: '#c8f135' },
  { no: '03', name: '三号', color: '#637b8b' },
  { no: '04', name: '四号', color: '#eef1f2' },
]
</script>

<style scoped>
/* P44 closing — same skeleton as P1 GrCover.vue:
   44 / 56 / 38 page padding, hairline at y=56, 0.78rem mono kicker,
   0.7rem title offset, 22/20 orange rule, 1.55rem sub, 14px tag rail.
   Root is renamed (gq-*) so the legacy `.gr-qt-*` overrides in
   styles/graphic.css cannot re-apply the old quote layout. */
.gq-page {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 44px 56px 38px;
  background: var(--ink);
}

/* ---------- fire plate + left scrim (P1 veil) ---------- */
.gq-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: url('/media/closing-dog.jpg') center 55% / cover no-repeat;
  filter: saturate(0.9) brightness(0.82);
}
.gq-veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.96) 0%, rgba(7, 9, 10, 0.9) 30%, rgba(7, 9, 10, 0.45) 58%, rgba(7, 9, 10, 0.1) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.72) 0%, rgba(7, 9, 10, 0) 28%, rgba(7, 9, 10, 0.16) 62%, rgba(7, 9, 10, 0.86) 100%);
}

/* ---------- contestant stickers (always on top) ---------- */
.gq-tags {
  position: absolute;
  top: 30px;
  right: 40px;
  z-index: 6;
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 10px 12px;
  pointer-events: none;
}
.gq-tag {
  display: flex;
  align-items: baseline;
  gap: 7px;
  padding: 7px 12px 6px;
  background: var(--c);
  color: #15171a;
  border: 2px solid #0b0f12;
  box-shadow: 5px 5px 0 rgba(0, 0, 0, 0.55);
  font: 700 0.86rem/1 var(--font-body);
  letter-spacing: 0.02em;
  white-space: nowrap;
  transform: rotate(-1.6deg);
}
.gq-tag:nth-child(2) { transform: rotate(1.4deg); }
.gq-tag:nth-child(3) { transform: rotate(1.2deg); }
.gq-tag:nth-child(4) { transform: rotate(-1.2deg); }
.gq-tag em {
  font: 700 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  opacity: 0.72;
}
.gq-page.is-active .gq-tag {
  animation: gq-tag-in 0.42s cubic-bezier(0.2, 1.1, 0.4, 1) both;
  animation-delay: calc(0.5s + var(--i) * 0.09s);
}
@keyframes gq-tag-in {
  from { opacity: 0; transform: translateY(-10px) rotate(-1.6deg) scale(0.92); }
  to { opacity: 1; }
}

/* ---------- top hairline ---------- */
.gq-hairline {
  position: relative;
  z-index: 2;
  flex: none;
  height: 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}

/* ---------- statement (P1 centred main block) ---------- */
.gq-main {
  position: relative;
  z-index: 2;
  margin: auto 0;
}

.gq-kicker {
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--fg-dim);
}

.gq-title {
  margin: 0.7rem 0 0;
  font: 700 4.2rem/1.06 var(--font-display);
  letter-spacing: -0.06em;
  color: var(--fg);
}
.gq-line {
  display: block;
  overflow: hidden;
}
.gq-inner {
  display: block;
}
.gq-title em {
  font-style: normal;
  color: var(--accent);
}

.gq-rule {
  width: 300px;
  height: 3px;
  margin: 22px 0 20px;
  background: var(--accent);
  transform-origin: left center;
}

.gq-sub {
  margin: 0;
  font: 700 1.55rem/1.5 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}

/* ---------- bottom tag rail ---------- */
.gq-thanks {
  margin: 22px 0 0;
  max-width: none;
  font: 500 1rem/1.4 var(--font-body);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}

.gq-foot {
  position: relative;
  z-index: 2;
  flex: none;
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg);
}
.gq-foot i {
  width: 4px;
  height: 4px;
  background: var(--accent);
}

/* ---------- reveal: line-by-line + rule wipe (existing motion) ---------- */
.gq-page.is-active .gq-kicker {
  animation: gq-fade 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gq-page.is-active .gq-line .gq-inner {
  animation: gq-reveal 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gq-page.is-active .gq-line:nth-child(1) .gq-inner {
  animation-delay: 80ms;
}
.gq-page.is-active .gq-line:nth-child(2) .gq-inner {
  animation-delay: 190ms;
}
.gq-page.is-active .gq-rule {
  animation: gq-rule 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 300ms both;
}
.gq-page.is-active .gq-sub {
  animation: gq-fade 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) 380ms both;
}
.gq-page.is-active .gq-thanks {
  margin: 22px 0 0;
  max-width: none;
  font: 500 1rem/1.4 var(--font-body);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}

.gq-foot {
  animation: gq-fade 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 470ms both;
}

@keyframes gq-reveal {
  from {
    transform: translateY(112%);
  }
  to {
    transform: none;
  }
}
@keyframes gq-rule {
  from {
    transform: scaleX(0);
  }
  to {
    transform: none;
  }
}
@keyframes gq-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* ---------- finished state for print / reduced motion ---------- */
@media print, (prefers-reduced-motion: reduce) {
  .gq-page.is-active .gq-kicker,
  .gq-page.is-active .gq-line .gq-inner,
  .gq-page.is-active .gq-rule,
  .gq-page.is-active .gq-sub,
  .gq-page.is-active .gq-thanks {
  margin: 22px 0 0;
  max-width: none;
  font: 500 1rem/1.4 var(--font-body);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}

.gq-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
