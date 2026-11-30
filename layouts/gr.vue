<template>
  <div
    class="slidev-layout gr"
    :class="{ 'gr-chrome': showChrome, 'is-active': isActive }"
    :data-reveal="reveal"
  >
    <SlideBg />
    <div class="gr-ticks" aria-hidden="true"><i /><i /><i /><i /></div>

    <header v-if="showChrome" class="gr-topbar">
      <span class="gr-kicker">{{ kicker }}</span>
      <span class="gr-topmeta"><i class="gr-online" />{{ meta }}</span>
    </header>

    <main class="gr-body">
      <slot />
    </main>

    <Foot v-if="showChrome" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const props = defineProps({
  chrome: { type: [Boolean, String], default: true },
  kicker: { type: String, default: '' },
  meta: { type: String, default: 'SYSTEM ONLINE' },
})

const showChrome = computed(() => !(props.chrome === false || props.chrome === 'false'))

const { $page } = useSlideContext()
const isActive = useIsSlideActive()

// Three generic page-entrance motions, chosen deterministically per page so
// exports stay stable. Pages alternate instead of every slide using the same
// pop/highlight rhythm.
const revealVariants = ['rise', 'slide', 'wipe'] as const
const reveal = computed(() => {
  const n = Number($page.value || 1)
  return revealVariants[((n * 1000000001) >>> 0) % revealVariants.length]
})
</script>

