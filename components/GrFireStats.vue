<template>
  <div class="gfs" :class="{ 'is-active': isActive }">
    <p class="gfl-kicker"><i aria-hidden="true" /><b>03</b><span>实地调研</span></p>

    <div class="gfs-grid">
      <section
        v-for="(p, pi) in panels"
        :key="p.title"
        class="gfs-panel"
        :style="{ '--pi': pi }"
      >
        <header class="gfs-head">
          <b>{{ p.title }}</b>
          <em>{{ p.unit }}</em>
        </header>

        <div class="gfs-bars">
          <div
            v-for="(b, bi) in p.bars"
            :key="b.year"
            class="gfs-bar"
            :class="{ last: bi === p.bars.length - 1 }"
            :style="{ '--bi': bi, height: (b.value / p.max * 100) + '%' }"
          >
            <span class="gfs-val">{{ b.label }}</span>
            <i class="gfs-col" />
            <span class="gfs-year">{{ b.year }}</span>
          </div>
        </div>
      </section>
    </div>

    <footer class="gfs-foot">
      <span>数据来源：国家消防救援局全国火灾情况通报</span>
      <span>2023 年为通报口径：87,954 起 · 4,569 人 · 7,923 人 · 1,246 亿元</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const panels = [
  {
    title: '火灾起数', unit: '万起', max: 90.8,
    bars: [
      { year: '2023', value: 8.8, label: '8.8' },
      { year: '2024', value: 90.8, label: '90.8' },
      { year: '2025', value: 84.1, label: '84.1' },
    ],
  },
  {
    title: '死亡人数', unit: '人', max: 4569,
    bars: [
      { year: '2023', value: 4569, label: '4,569' },
      { year: '2024', value: 2001, label: '2,001' },
      { year: '2025', value: 1827, label: '1,827' },
    ],
  },
  {
    title: '受伤人数', unit: '人', max: 7923,
    bars: [
      { year: '2023', value: 7923, label: '7,923' },
      { year: '2024', value: 2665, label: '2,665' },
      { year: '2025', value: 2161, label: '2,161' },
    ],
  },
  {
    title: '直接财产损失', unit: '亿元', max: 1246,
    bars: [
      { year: '2023', value: 1246, label: '1,246' },
      { year: '2024', value: 77.4, label: '77.4' },
      { year: '2025', value: 85.3, label: '85.3' },
    ],
  },
]
</script>

<style scoped>
.gfs {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 12px;
}

.gfl-kicker {
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.gfl-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gfl-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gfl-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gfs-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px 26px;
  padding: 14px 0 10px;
}

.gfs-panel {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gfs-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.gfs-head b {
  font: 700 0.94rem/1 var(--font-display);
  color: var(--fg);
}
.gfs-head em {
  font: 600 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}

.gfs-bars {
  flex: 1;
  min-height: 0;
  display:flex;
  align-items: flex-end;
  gap: 22px;
  padding: 24px 6px 1.4em;
  border-bottom: 1px solid var(--line);
}
.gfs-bar {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: stretch;
  max-width: 92px;
}
.gfs-col {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.9), rgba(255, 90, 31, 0.22));
  transform-origin: bottom;
  transform: scaleY(0);
}
.gfs-bar.last .gfs-col {
  background: linear-gradient(180deg, #ff7a3f, rgba(200, 241, 53, 0.85));
}
.gfs.is-active .gfs-col {
  animation: gfs-grow 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.1s + var(--pi) * 0.08s + var(--bi) * 0.1s);
}
@keyframes gfs-grow {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}

.gfs-val {
  position: absolute;
  bottom: calc(100% + 5px);
  left: 50%;
  transform: translateX(-50%);
  font: 700 0.84rem/1 var(--font-mono);
  color: var(--fg);
  white-space: nowrap;
}
.gfs-year {
  position: absolute;
  bottom: -1.35em;
  left: 50%;
  transform: translateX(-50%);
  font: 600 0.8rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gfs-foot {
  flex: none;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
</style>
