<template>
  <section class="gr-pq" :class="{ 'is-active': isActive }">
    <div v-if="bg" class="gr-pq-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
    <div v-if="bg" class="gr-pq-veil" aria-hidden="true" />

    <p class="gr-pq-kicker"><i aria-hidden="true" /><b>05</b><span>政策指引</span></p>

    <div class="gr-pq-grid">
      <article
        v-for="(p, i) in policies"
        :key="p.no"
        class="gr-pq-item"
        :style="{ '--i': i }"
      >
        <div class="gr-pq-k">{{ p.no }}</div>

        <div v-if="p.head" class="gr-pq-doc">
          <span class="gr-pq-att">{{ p.head.att }}</span>
          <b>{{ p.head.title }}</b>
          <em>{{ p.head.sub }}</em>
        </div>

        <p class="gr-pq-text">{{ p.text }}</p>
        <footer v-if="p.doc" class="gr-pq-src">
          <b>{{ p.doc }}</b>
          <em v-if="p.issuer">{{ p.issuer }}</em>
        </footer>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({
  bg: { type: String, default: 'data-3.jpg' },
})
const bgUrl = computed(() => (props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : ''))
const isActive = useIsSlideActive()

const policies = [
  {
    no: '政策一',
    head: {
      att: '附件',
      title: '“十五五”消防科技创新工作指导意见',
      sub: '（征求意见稿）',
    },
    text: '重点研究火灾风险识别、监测预警探测、快速响应抑制、非现场执法、火灾调查和数字消防等技术。',
    doc: '',
    issuer: '',
  },
  {
    no: '政策二',
    text: '应急机器人可提升复杂危险场景中救援效率与安全性，实现「人灾直接对抗」向「机器人减人换人」转变。',
    doc: '《关于加快应急机器人发展的指导意见》',
    issuer: '应急管理部 · 工业和信息化部',
  },
]
</script>

<style scoped>
.gr-pq {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 16px;
}

.gr-pq-bg {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  filter: grayscale(0.9) brightness(0.5) contrast(1.06);
}
.gr-pq-veil {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.94) 0%, rgba(7, 9, 10, 0.86) 55%, rgba(7, 9, 10, 0.78) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.72) 0%, rgba(7, 9, 10, 0.55) 45%, rgba(7, 9, 10, 0.88) 100%);
}

.gr-pq-kicker {
  max-width: none;
  width: 100%;
  position: relative;
  z-index: 1;
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--line);
}
.gr-pq-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gr-pq-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gr-pq-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gr-pq-grid {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;
  padding-top: 18px;
}

.gr-pq-item {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 20px 22px 18px;
  background: rgba(23, 30, 34, 0.88);
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
}

.gr-pq-k {
  flex: none;
  font: 700 1rem/1 var(--font-body);
  letter-spacing: 0.16em;
  color: var(--accent);
}

.gr-pq-doc {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin: 18px 0 4px;
  text-align: center;
}
.gr-pq-att {
  font: 500 0.78rem/1 var(--font-body);
  letter-spacing: 0.3em;
  color: var(--fg-dim);
}
.gr-pq-doc b {
  font: 700 1.18rem/1.5 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--accent);
}
.gr-pq-doc em {
  font: 500 0.86rem/1 var(--font-body);
  font-style: normal;
  color: #eef1f2;
}

.gr-pq-text {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  margin: 12px 0 10px;
  font: 700 1.12rem/1.72 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg);
}

.gr-pq-src {
  flex: none;
  margin-top: 14px;
  padding-top: 11px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gr-pq-src b {
  font: 700 1.05rem/1.35 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--accent);
}
.gr-pq-src em {
  font: 600 0.85rem/1.35 var(--font-body);
  font-style: normal;
  letter-spacing: 0.02em;
  color: #eef1f2;
}

.gr-pq.is-active .gr-pq-item {
  animation: gr-pq-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.12s + var(--i) * 0.12s);
}
@keyframes gr-pq-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-pq-item { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
