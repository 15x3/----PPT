<template>
  <div class="gpv" :class="{ 'is-active': isActive }">
    <p class="gpv-a">面对危险，技术还能为<span class="gpv-mark">生命</span>做些什么？</p>
    <p v-if="step >= 1" class="gpv-b">
      火灾救援不仅是与火势较量，<br />
      也是与<span class="gpv-mark">信息不足</span>的较量。
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $clicks } = useSlideContext()
const step = computed(() => Number($clicks.value ?? 0))
</script>

<style scoped>
.gpv {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 56px;
  padding: 0 112px 26px;
  box-sizing: border-box;
}

.gpv-a {
  margin: 0;
  font: 700 2.2rem/1.28 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}

.gpv-b {
  margin: 0;
  padding-left: 24px;
  border-left: 3px solid var(--accent);
  font: 700 1.55rem/1.5 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg);
}

.gpv-mark { color: var(--accent); }

.gpv.is-active .gpv-a {
  animation: gpv-in 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s both;
}
.gpv-b {
  animation: gpv-in 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes gpv-in {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gpv-a, .gpv-b { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
