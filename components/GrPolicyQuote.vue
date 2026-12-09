<template>
  <section class="gr-pq" :class="{ 'is-active': isActive }">
    <div v-if="bg" class="gr-pq-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
    <div v-if="bg" class="gr-pq-veil" aria-hidden="true" />

    <header class="gr-pq-head">
      <div class="gr-pq-heading">
        <div class="gr-pq-eyebrow">POLICY CONTEXT / EMBODIED INTELLIGENCE</div>
        <h1 class="gr-pq-title">政策语境<span>·</span>具身智能</h1>
      </div>
      <div class="gr-pq-index">
        <span>POLICY / CONTEXT</span>
        <b>{{ $page }}</b>
      </div>
    </header>

    <div class="gr-pq-grid">
      <blockquote class="gr-pq-main">
        <span class="gr-pq-mark" aria-hidden="true">“</span>
        <div class="gr-pq-k">POLICY / 01</div>
        <p class="gr-pq-main-text">未来五年应前瞻布局具身智能产业，探索多元技术路线。</p>
        <footer class="gr-pq-cite">
          <cite>国家「十五五」规划 · 相关表述</cite>
        </footer>
      </blockquote>

      <aside class="gr-pq-side">
        <blockquote class="gr-pq-sub">
          <div class="gr-pq-k">POLICY / 02</div>
          <p>应急机器人可提升复杂危险场景中救援效率与安全性，实现「人灾直接对抗」向「机器人减人换人」转变。</p>
          <footer class="gr-pq-cite gr-pq-cite-sub">
            <cite>应急管理部 · 工业和信息化部<br />《关于加快应急机器人发展的指导意见》</cite>
          </footer>
        </blockquote>

        <div class="gr-pq-tags" aria-label="政策关键词">
          <span>前瞻布局</span>
          <span>具身智能</span>
          <span>应急机器人</span>
          <span>减人换人</span>
        </div>
      </aside>
    </div>

    <footer class="gr-pq-conclusion">
      <span class="gr-pq-conc-tag">本项目 / PRACTICE</span>
      <strong>具身智能在安全应急场景的一次落地实践</strong>
      <span class="gr-pq-chain">
        <em>仿真训练</em><i>→</i><em>边缘感知</em><i>→</i><em>数据汇聚</em>
      </span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const props = defineProps({
  bg: { type: String, default: 'data-3.jpg' },
})

const bgUrl = computed(() => (props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : ''))

const isActive = useIsSlideActive()
const { $page } = useSlideContext()
</script>

<style scoped>
/* ------------------------------------------------------------
   Policy context — 980×551 canvas, chrome body 417px tall.
   Palette: --accent / --fg / --fg-dim / --line only.
   ------------------------------------------------------------ */
.gr-pq {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 56px;
}

/* full-bleed plate: reaches the canvas edges from inside .gr-body */
.gr-pq-bg,
.gr-pq-veil {
  position: absolute;
  inset: -86px -56px -48px;
  z-index: 0;
  pointer-events: none;
}
.gr-pq-bg {
  background-position: center 42%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: grayscale(0.9) brightness(0.52) contrast(1.06);
}
.gr-pq-veil {
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.92) 0%, rgba(7, 9, 10, 0.82) 56%, rgba(7, 9, 10, 0.7) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.7) 0%, rgba(7, 9, 10, 0.5) 40%, rgba(7, 9, 10, 0.86) 100%);
}

/* ---------- head ---------- */
.gr-pq-head {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-pq-heading {
  min-width: 0;
}
.gr-pq-eyebrow {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  white-space: nowrap;
}
.gr-pq-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.92rem;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gr-pq-title span {
  margin: 0 0.16em;
  color: var(--accent);
}

.gr-pq-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 12px;
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-pq-index b {
  font: 700 1.9rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: var(--fg);
  opacity: 0.26;
}

/* ---------- two-column body ---------- */
.gr-pq-grid {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 20px;
  padding-top: 10px;
}

/* ---------- main quote ---------- */
.gr-pq-main {
  position: relative;
  min-width: 0;
  min-height: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 18px 22px 16px 20px;
  background: #171e22;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 0;
}
.gr-pq-mark {
  position: absolute;
  right: 12px;
  top: 4px;
  font: 700 8rem/1 var(--font-display);
  color: var(--accent);
  opacity: 0.08;
  pointer-events: none;
}
.gr-pq-k {
  position: relative;
  z-index: 1;
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
}
.gr-pq-main-text {
  position: relative;
  z-index: 1;
  margin: auto 0;
  max-width: 100%;
  font: 600 1.48rem/1.42 var(--font-body);
  letter-spacing: 0;
  color: var(--fg);
}

/* ---------- citations ---------- */
.gr-pq-cite {
  position: relative;
  z-index: 1;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.gr-pq-cite cite {
  display: block;
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.03em;
  color: var(--fg-dim);
  font-style: normal;
}

/* ---------- side ---------- */
.gr-pq-side {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.gr-pq-sub {
  margin: 0;
  padding: 12px 14px 10px;
  background: #1a2025;
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
  border-radius: 0;
}
.gr-pq-sub p {
  margin: 8px 0 0;
  max-width: none;
  font: 500 0.84rem/1.55 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg);
}
.gr-pq-cite-sub {
  margin-top: 8px;
  padding-top: 7px;
}
.gr-pq-cite-sub cite {
  line-height: 1.35;
}

/* ---------- keyword tags ---------- */
.gr-pq-tags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin-top: auto;
  background: var(--line);
  border: 1px solid var(--line);
}
.gr-pq-tags span {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 4px;
  background: #171e22;
  font: 600 0.78rem/1.2 var(--font-mono);
  letter-spacing: 0.05em;
  color: var(--fg);
  text-align: center;
  white-space: nowrap;
}

/* ---------- conclusion strip ---------- */
.gr-pq-conclusion {
  position: relative;
  z-index: 1;
  flex: none;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  margin-top: 9px;
  padding: 10px 12px 10px 14px;
  background: #171e22;
  border-top: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.gr-pq-conc-tag {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-pq-conclusion strong {
  min-width: 0;
  font: 700 0.88rem/1.2 var(--font-body);
  color: var(--fg);
}
.gr-pq-chain {
  display: flex;
  align-items: center;
  gap: 6px;
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.03em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-pq-chain em {
  font-style: normal;
  padding: 4px 6px;
  background: #1a2025;
  border: 1px solid var(--line);
}
.gr-pq-chain i {
  font-style: normal;
  color: var(--accent);
}

/* ---------- entrance motion ---------- */
.gr-pq.is-active .gr-pq-main {
  animation: gr-pq-quote-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-pq.is-active .gr-pq-sub,
.gr-pq.is-active .gr-pq-tags {
  animation: gr-pq-rise 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-pq.is-active .gr-pq-sub { animation-delay: 110ms; }
.gr-pq.is-active .gr-pq-tags { animation-delay: 170ms; }
.gr-pq.is-active .gr-pq-conclusion {
  animation: gr-pq-rise 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) 240ms both;
}

@keyframes gr-pq-quote-in {
  from { opacity: 0; clip-path: inset(0 0 100% 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes gr-pq-rise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-pq.is-active .gr-pq-main,
  .gr-pq.is-active .gr-pq-sub,
  .gr-pq.is-active .gr-pq-tags,
  .gr-pq.is-active .gr-pq-conclusion {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
