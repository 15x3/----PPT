<template>
  <section class="gr-policy" :class="{ 'is-active': isActive }">
    <div v-if="bg" class="gr-policy-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
    <div v-if="bg" class="gr-policy-veil" aria-hidden="true" />

    <header class="gr-policy-head">
      <div class="gr-policy-heading">
        <div class="gr-eyebrow">POLICY CONTEXT / EMBODIED INTELLIGENCE</div>
        <h1 class="gr-policy-title">政策语境<span>·</span>具身智能</h1>
      </div>
      <div class="gr-policy-index">
        <span>从政策语境到项目落点</span>
        <b>{{ $page }}</b>
      </div>
    </header>

    <div class="gr-policy-grid">
      <blockquote class="gr-policy-quote">
        <span class="gr-policy-mark" aria-hidden="true">“</span>
        <div class="gr-policy-quote-kicker">POLICY / 01</div>
        <p class="gr-policy-quote-text">
          攻克人机交互、智能决策、空间自适应、集群控制等技术，实现复杂极端灾害事故场景下的无人智能搜救。
        </p>
        <footer class="gr-policy-cite">
          <cite>“十五五”规划 · 相关表述</cite>
          <span>UNMANNED RESCUE / EXTREME SCENARIOS</span>
        </footer>
      </blockquote>

      <aside class="gr-policy-side">
        <blockquote class="gr-policy-mini">
          <span class="gr-policy-quote-kicker">POLICY / 02</span>
          <p>具身智能已连续两年写入政府工作报告。</p>
          <footer class="gr-policy-cite">
            <cite>政府工作报告 · 相关表述</cite>
          </footer>
        </blockquote>

        <div class="gr-policy-tags" aria-label="政策关键词">
          <span>人机交互</span>
          <span>智能决策</span>
          <span>空间自适应</span>
          <span>集群控制</span>
        </div>
      </aside>
    </div>

    <footer class="gr-policy-conclusion">
      <span class="gr-policy-conclusion-tag">本项目 / PRACTICE</span>
      <strong>具身智能在安全应急场景的一次落地实践</strong>
      <span class="gr-policy-chain">
        <em>仿真训练</em><i>→</i><em>边缘感知</em><i>→</i><em>数据汇聚</em>
      </span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const props = defineProps({
  bg: { type: String, default: '' },
})
const bgUrl = computed(() => props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : '')

const isActive = useIsSlideActive()
const { $page } = useSlideContext()
</script>

<style scoped>
.gr-policy {
  position: relative;
  isolation: isolate;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 17px;
}

.gr-policy-bg {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.85) brightness(0.72);
}
.gr-policy-veil {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.92) 0%, rgba(7, 9, 10, 0.82) 55%, rgba(7, 9, 10, 0.7) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.7) 0%, rgba(7, 9, 10, 0.5) 45%, rgba(7, 9, 10, 0.86) 100%);
}

.gr-policy-head {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}

.gr-policy-heading { min-width: 0; }

.gr-policy-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-size: 2.08rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.gr-policy-title span {
  margin: 0 0.18em;
  color: var(--accent);
}

.gr-policy-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 13px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-policy-index b {
  font: 700 1.9rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.22);
}

.gr-policy-grid {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.82fr);
  gap: 24px;
  padding-top: 14px;
}

/* ---------- main quote ---------- */
.gr-policy-quote {
  position: relative;
  min-width: 0;
  min-height: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 22px 26px 18px;
  background: #0b0e10;
  border: 1px solid #39444b;
  border-left: 3px solid var(--accent);
  overflow: hidden;
}
.gr-policy-quote::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 72px;
  height: 3px;
  background: var(--accent);
}
.gr-policy-mark {
  position: absolute;
  right: 16px;
  top: -34px;
  font: 700 10rem/1 var(--font-display);
  color: rgba(255, 90, 31, 0.1);
  pointer-events: none;
}
.gr-policy-quote-kicker {
  position: relative;
  z-index: 1;
  font: 600 0.56rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gr-policy-quote-text {
  position: relative;
  z-index: 1;
  max-width: 92%;
  margin: 16px 0 0;
  font: 600 1.12rem/1.62 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg);
}
.gr-policy-cite {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 18px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.gr-policy-cite cite {
  font: 500 0.62rem/1.3 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  font-style: normal;
}
.gr-policy-cite span {
  font: 500 0.46rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #59646b;
  white-space: nowrap;
}

/* ---------- side ---------- */
.gr-policy-side {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.gr-policy-mini {
  margin: 0;
  padding: 12px 14px 10px;
  background: #0e1114;
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
}
.gr-policy-mini p {
  margin: 7px 0 0;
  font: 700 0.88rem/1.45 var(--font-body);
  color: var(--fg);
}
.gr-policy-mini .gr-policy-cite {
  margin-top: 8px;
  padding-top: 8px;
}
.gr-policy-mini .gr-policy-cite cite {
  color: rgba(238, 241, 242, 0.64);
}

.gr-policy-tags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border: 1px solid var(--line);
  border-bottom: 0;
  border-right: 0;
}
.gr-policy-tags span {
  padding: 7px 8px 6px;
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  font: 600 0.62rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg);
  text-align: center;
  transition: background 0.18s ease, color 0.18s ease;
}

.gr-policy-note {
  flex: 1;
  min-height: 0;
  padding: 9px 12px;
  background: #0b0d0f;
  border: 1px solid var(--line);
  overflow: hidden;
}
.gr-policy-note-k {
  font: 600 0.52rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-policy-note p {
  margin: 6px 0 0;
  font: 500 0.68rem/1.5 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- conclusion ---------- */
.gr-policy-conclusion {
  position: relative;
  z-index: 1;
  flex: none;
  min-height: 48px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  margin-top: 10px;
  padding: 6px 12px 6px 14px;
  border-top: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.gr-policy-conclusion-tag {
  font: 600 0.54rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-policy-conclusion strong {
  font: 700 0.86rem/1.2 var(--font-body);
  color: var(--fg);
}
.gr-policy-chain {
  display: flex;
  align-items: center;
  gap: 6px;
  font: 600 0.56rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-policy-chain em {
  font-style: normal;
  padding: 4px 5px 3px;
  border: 1px solid #39444b;
}
.gr-policy-chain i {
  font-style: normal;
  color: var(--accent);
}

/* ---------- motion ---------- */
.gr-policy.is-active .gr-policy-quote {
  animation: gr-policy-quote-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-policy.is-active .gr-policy-mini,
.gr-policy.is-active .gr-policy-tags,
.gr-policy.is-active .gr-policy-note {
  animation: gr-policy-side-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-policy.is-active .gr-policy-mini { animation-delay: 120ms; }
.gr-policy.is-active .gr-policy-tags { animation-delay: 190ms; }
.gr-policy.is-active .gr-policy-note { animation-delay: 250ms; }
.gr-policy.is-active .gr-policy-conclusion {
  position: relative;
  z-index: 1;
  animation: gr-policy-side-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) 310ms both;
}

@keyframes gr-policy-quote-in {
  from { opacity: 0; clip-path: inset(0 0 100% 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes gr-policy-side-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}

@media (hover: hover) {
  .gr-policy-tags span:hover {
    background: #171c20;
    color: var(--accent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gr-policy.is-active .gr-policy-quote,
  .gr-policy.is-active .gr-policy-mini,
  .gr-policy.is-active .gr-policy-tags,
  .gr-policy.is-active .gr-policy-note,
  .gr-policy.is-active .gr-policy-conclusion {
  position: relative;
  z-index: 1;
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}

@media print {
  .gr-policy-quote,
  .gr-policy-mini,
  .gr-policy-tags,
  .gr-policy-note,
  .gr-policy-conclusion {
  position: relative;
  z-index: 1;
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
