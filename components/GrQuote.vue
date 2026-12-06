<template>
  <div class="gr-quote" :class="{ 'is-active': isActive }">
    <div class="gr-quote-bg" aria-hidden="true" />
    <div class="gr-quote-veil" aria-hidden="true" />
    <div class="gr-qt-grid" aria-hidden="true" />
    <div class="gr-qt-ghost" aria-hidden="true">07</div>

    <span class="gr-qt-mark tl" aria-hidden="true" />
    <span class="gr-qt-mark tr" aria-hidden="true" />
    <span class="gr-qt-mark bl" aria-hidden="true" />
    <span class="gr-qt-mark br" aria-hidden="true" />

    <div class="gr-qt-top">
      <span class="gr-qt-kicker">07 / 07 · 成果总结</span>
      <span class="gr-qt-topmeta">CLOSING STATEMENT / 结束陈述</span>
    </div>

    <div class="gr-qt-main">
      <div class="gr-qt-lines">
        <div class="gr-qt-line"><span class="inner">足下生<em>智</em></span></div>
        <div class="gr-qt-line"><span class="inner">慧眼巡<em>安</em></span></div>
      </div>

      <div class="gr-qt-rule" aria-hidden="true" />

      <p class="gr-qt-desc">
        践行「人工智能+」行动与制造强国、安全发展战略<br />
        以职教之力守护生产安全
      </p>
    </div>

    <div class="gr-qt-foot">
      <span class="gr-qt-slogan">足智多谋护安全，智能巡检向未来</span>
      <span class="gr-qt-footmeta">SLOGAN / {{ $page }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $page } = useSlideContext()
</script>

<style scoped>
.gr-quote {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 30px 64px 10px;
  background: var(--ink);
}

/* ---------- blueprint grid ---------- */
.gr-qt-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.042) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.042) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.016) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.016) 1px, transparent 1px);
  background-size:
    96px 96px,
    96px 96px,
    24px 24px,
    24px 24px;
  background-position:
    64px 64px,
    64px 64px,
    64px 64px,
    64px 64px;
}
.gr-qt-ghost {
  position: absolute;
  right: 26px;
  bottom: -34px;
  z-index: 1;
  font: 700 17rem/0.78 var(--font-display);
  letter-spacing: -0.08em;
  color: rgba(255, 255, 255, 0.032);
  pointer-events: none;
}

/* ---------- corner plus marks ---------- */
.gr-qt-mark {
  position: absolute;
  z-index: 3;
  width: 13px;
  height: 13px;
  pointer-events: none;
}
.gr-qt-mark::before,
.gr-qt-mark::after {
  content: '';
  position: absolute;
  background: #39434a;
}
.gr-qt-mark::before {
  left: 0;
  right: 0;
  top: 6px;
  height: 1px;
}
.gr-qt-mark::after {
  top: 0;
  bottom: 0;
  left: 6px;
  width: 1px;
}
.gr-qt-mark.tl { left: 40px; top: 40px; }
.gr-qt-mark.tr { right: 40px; top: 40px; }
.gr-qt-mark.bl { left: 40px; bottom: 40px; }
.gr-qt-mark.br { right: 40px; bottom: 40px; }

/* ---------- top meta ---------- */
.gr-qt-top {
  position: relative;
  z-index: 2;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.gr-qt-kicker {
  color: var(--accent);
}
.gr-qt-topmeta {
  color: var(--fg-dim);
}

/* ---------- statement ---------- */
.gr-qt-main {
  position: relative;
  z-index: 2;
  margin: auto 0;
  padding-top: 8px;
}
.gr-qt-lines {
  margin-left: -0.06em;
}
.gr-qt-line {
  overflow: hidden;
  padding-bottom: 0.04em;
}
.gr-qt-line .inner {
  display: block;
  transform: none;
  font: 700 3.1rem/1.08 var(--font-display);
  letter-spacing: -0.055em;
  color: var(--fg);
}
.gr-qt-line em {
  font-style: normal;
  color: var(--accent);
}

.gr-qt-rule {
  width: 208px;
  height: 2px;
  margin: 30px 0 22px;
  background: var(--accent);
  transform-origin: left center;
}
.gr-qt-desc {
  margin: 0;
  font: 500 0.84rem/1.92 var(--font-body);
  letter-spacing: 0.025em;
  color: #c2cacf;
}

/* ---------- footer slogan ---------- */
.gr-qt-foot {
  position: relative;
  z-index: 2;
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
}
.gr-qt-slogan {
  display: flex;
  align-items: center;
  font: 700 0.92rem/1 var(--font-display);
  letter-spacing: 0.05em;
}
.gr-qt-slogan::before {
  content: '';
  width: 6px;
  height: 6px;
  margin-right: 11px;
  background: var(--accent);
}
.gr-qt-footmeta {
  font: 500 0.54rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- hard mask reveal ---------- */
.gr-quote.is-active .gr-qt-line .inner {
  animation: gr-qt-reveal 0.54s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-quote.is-active .gr-qt-line:nth-child(1) .inner {
  animation-delay: 80ms;
}
.gr-quote.is-active .gr-qt-line:nth-child(2) .inner {
  animation-delay: 190ms;
}
.gr-quote.is-active .gr-qt-rule {
  animation: gr-qt-rule 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 300ms both;
}
.gr-quote.is-active .gr-qt-desc {
  animation: gr-qt-fade 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) 380ms both;
}
@keyframes gr-qt-reveal {
  from {
    transform: translateY(112%);
  }
  to {
    transform: none;
  }
}
@keyframes gr-qt-rule {
  from {
    transform: scaleX(0);
  }
  to {
    transform: none;
  }
}
@keyframes gr-qt-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .gr-quote.is-active .gr-qt-line .inner,
  .gr-quote.is-active .gr-qt-rule,
  .gr-quote.is-active .gr-qt-desc {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-quote.is-active .gr-qt-line .inner,
  .gr-quote.is-active .gr-qt-rule,
  .gr-quote.is-active .gr-qt-desc {
    animation: none !important;
  }
}

.gr-quote-bg {
  position: absolute;
  inset: 0;
  background: url('/media/section-fire.jpg') center 55% / cover no-repeat;
  filter: saturate(0.92) brightness(0.86);
  z-index: 0;
}
.gr-quote-veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.95) 0%, rgba(7, 9, 10, 0.76) 52%, rgba(7, 9, 10, 0.32) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.7) 0%, rgba(7, 9, 10, 0) 32%, rgba(7, 9, 10, 0.82) 100%);
}
.gr-quote > *:not(.gr-quote-bg):not(.gr-quote-veil) { position: relative; z-index: 2; }
</style>