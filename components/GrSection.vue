<template>
  <div class="gr-section">
    <GrNav :act="act" animate />
    <div class="gr-section-ghost">{{ pad(act) }}</div>
    <div class="gr-section-body">
      <div class="gr-eyebrow">ACT {{ pad(act) }} / 07</div>
      <h1 class="gr-section-title">{{ title }}</h1>
      <div class="gr-sub">{{ subtitle }}</div>
    </div>
    <div class="gr-section-line" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  act: { type: Number, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})

const pad = (n: number) => String(n).padStart(2, '0')
const act = computed(() => props.act)
</script>
