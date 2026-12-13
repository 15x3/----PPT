<template>
  <div class="gpi" :class="{ 'is-active': isActive }">
    <p class="gpi-kicker"><i aria-hidden="true" /><b>02</b><span>初步构想</span></p>
    <div class="gpi-q">
      <p class="gpi-q-text">
        能否让机器先行一步，<br />
        把现场信息<span>安全</span>带回来？
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()
</script>

<style scoped>
.gpi {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}

.gpi-kicker {
  max-width: none;
  width: 100%;
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}
.gpi-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gpi-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gpi-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gpi-q {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-bottom: 40px;
}
.gpi-q-text {
  margin: 0;
  font: 700 2.25rem/1.45 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
}
.gpi-q span { color: var(--accent); }

.gpi.is-active .gpi-q {
  animation: gpi-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s both;
}
@keyframes gpi-in {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gpi-q { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
