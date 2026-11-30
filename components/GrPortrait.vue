<template>
  <div class="gr-figure">
    <div class="gr-fig-tag">PORTRAIT {{ id }} · PLACEHOLDER</div>
    <div class="gr-fig-body">
      <div class="gr-fig-shadow" />
      <div class="gr-fig-head" />
      <div class="gr-fig-torso" />
      <div class="gr-fig-rim" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({ i: { type: Number, default: 0 } })
const id = computed(() => String(props.i + 1).padStart(2, '0'))
</script>
