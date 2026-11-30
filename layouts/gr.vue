<template>
  <div class="slidev-layout gr" :class="{ 'gr-chrome': showChrome }">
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

const props = defineProps({
  chrome: { type: [Boolean, String], default: true },
  kicker: { type: String, default: '' },
  meta: { type: String, default: 'SYSTEM ONLINE' },
})

const showChrome = computed(() => !(props.chrome === false || props.chrome === 'false'))
</script>
