<template>
  <div class="gds" :class="{ 'is-active': isActive }">
    <header class="gds-head">
      <h2 class="gds-title"><span class="gds-no">任务十一</span> · 数据看板的呈现与测试<span class="gds-dot">.</span></h2>
    </header>

    <p class="gds-cap">数据看板图</p>

    <figure class="gds-shot">
      <img src="/media/p33-dashboard.png" alt="机器狗数据看板实时界面">
    </figure>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()
</script>

<style scoped>
.gds {
  height: 100%;
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr);
  gap: 8px;
  padding: 12px 56px 10px;
  box-sizing: border-box;
}

.gds-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}
.gds-title {
  margin: 0;
  font: 700 1.6rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
  white-space: nowrap;
}
.gds-no, .gds-dot { color: var(--accent); }
.gds-cap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font: 700 0.8rem/1 var(--font-body);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.gds-cap::before {
  content: '';
  width: 14px;
  height: 2px;
  background: var(--accent);
}

.gds-shot {
  position: relative;
  margin: 0;
  min-height: 0;
  border: 1px solid #3a444b;
  background: #0b0f12;
  overflow: hidden;
}
.gds-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 46%;
}
</style>
