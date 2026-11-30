<template>
  <div class="raw-root" :class="{ 'anim-run': isCurrent }">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $nav, $page } = useSlideContext()

function unwrap(v: any): number {
  return typeof v === 'number' ? v : v?.value ?? -1
}

const currentPage = computed(() => unwrap(($nav as any).value.currentPage))
const ownPage = computed(() => unwrap($page))

// Animations are declared only while this page is the current one, so every
// visit (and every return to the page) re-runs the original build.
const isCurrent = computed(() => currentPage.value === ownPage.value)
</script>

<style scoped>
.raw-root {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #000;
}
</style>
