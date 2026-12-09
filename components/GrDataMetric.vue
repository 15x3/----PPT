<template>
  <div class="gm">
    <div
      v-for="(d, i) in items"
      :key="`bg-${d.label}`"
      class="gm-bg"
      :class="{ on: active === i }"
      :style="{ backgroundImage: `url(${d.img})` }"
      aria-hidden="true"
    />
    <div class="gm-bg-veil" aria-hidden="true" />

    <header class="gm-head">
      <div class="gm-kicker">[ 04 DATA POINTS / FIELD ]</div>
      <h1 class="gm-title">制造业大国背后的园区火情</h1>
    </header>

    <div class="gm-stage">
      <div
        v-for="(d, i) in items"
        :key="d.label"
        class="gm-metric"
        :class="{ on: active === i }"
      >
        <div class="gm-num">
          <b>{{ d.value }}</b><em>{{ d.unit }}</em>
        </div>
        <div class="gm-context">
          <span>[ 0{{ i + 1 }} / 04 ] · {{ d.label }}</span>
          <p>{{ d.text }}</p>
        </div>
      </div>
    </div>

    <footer class="gm-foot">
      <span class="gm-progress">
        <i v-for="(d, i) in items" :key="d.label" :class="{ on: active >= i }" />
      </span>
      <span>数据来源：国家消防救援局通报</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const base = import.meta.env.BASE_URL

const items = [
  { value: '15', unit: '年', label: '制造业增加值', text: '连续 15 年位居全球第一，占全球比重约 30%，园区厂房体量巨大', img: `${base}media/data-1.jpg` },
  { value: '58', unit: '起', label: '2025 年较大亡人火灾', text: '全国共发生 58 起，工业园区厂房隐患点位密集', img: `${base}media/data-2.jpg` },
  { value: '43', unit: '起', label: '初期处置不力', text: '58 起中 43 起存在该问题，发现晚、处置慢，错失黄金窗口', img: `${base}media/data-3.jpg` },
  { value: '63.8', unit: '%', label: '延迟报警', text: '火灾发生 10 分钟以后才报警，灾情上报不及时，辅助决策缺数据', img: `${base}media/data-4.jpg` },
]

const active = computed(() => Math.min(Math.max(Number($clicks.value ?? 0), 0), items.length - 1))
</script>

<style scoped>
.gm {
  position: relative;
  isolation: isolate;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}
.gm-bg {
  position: absolute;
  inset: -6px -56px -6px;
  z-index: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  transform: scale(1.02);
  filter: saturate(0.9) brightness(0.55);
  transition: opacity 0.55s ease, transform 0.9s ease;
  pointer-events: none;
}
.gm-bg.on { opacity: 1; transform: scale(1); }
.gm-bg-veil {
  position: absolute;
  inset: -6px -56px -6px;
  z-index: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.9) 0%, rgba(7, 9, 10, 0.66) 55%, rgba(7, 9, 10, 0.32) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.75) 0%, rgba(7, 9, 10, 0.35) 40%, rgba(7, 9, 10, 0.85) 100%);
}
.gm-head, .gm-stage, .gm-foot { position: relative; z-index: 1; }
.gm-head { flex: none; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.gm-kicker {
  font: 600 0.56rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gm-title {
  margin: 12px 0 0;
  font: 700 2.1rem/1.05 var(--font-display);
  letter-spacing: -0.04em;
  color: var(--fg);
}

.gm-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  place-items: center;
}
.gm-metric {
  grid-area: 1 / 1;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: 40px;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.32s ease, transform 0.32s ease;
  pointer-events: none;
}
.gm-metric.on { opacity: 1; transform: none; }

.gm-num { display: flex; align-items: flex-start; gap: 8px; }
.gm-num b {
  font: 700 6.4rem/0.9 var(--font-display);
  letter-spacing: -0.06em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
.gm-num em {
  font: 700 1.6rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
  margin-top: 8px;
}

.gm-context span {
  font: 600 0.55rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gm-context p {
  margin: 14px 0 0;
  max-width: 24ch;
  font: 600 1.5rem/1.35 var(--font-body);
  color: var(--fg);
}

.gm-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0 0;
  border-top: 1px solid var(--line);
  font: 500 0.55rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gm-progress { display: flex; gap: 6px; }
.gm-progress i {
  width: 22px;
  height: 3px;
  background: #343f48;
  transition: background 0.2s ease;
}
.gm-progress i.on { background: var(--accent); }
</style>
