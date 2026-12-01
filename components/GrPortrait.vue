<template>
  <div class="gr-figure">
    <div class="gr-fig-tag">PORTRAIT {{ id }} · TEAM</div>
    <div class="gr-fig-body">
      <img class="gr-fig-img" :src="src" :alt="`队员 ${id}`" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({ i: { type: Number, default: 0 } })
const id = computed(() => String(props.i + 1).padStart(2, '0'))
const src = computed(() => `${import.meta.env.BASE_URL}team/member-${props.i + 1}.png`)
</script>
