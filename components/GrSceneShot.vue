<template>
  <div class="gr-shot" :class="`is-${fit}`">
    <img class="gr-shot-img" :src="src" :alt="alt" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  file: { type: String, required: true },
  alt: { type: String, default: '' },
  fit: { type: String, default: 'contain' },
})

const src = computed(() => `${import.meta.env.BASE_URL}media/${props.file}`)
</script>

<style scoped>
.gr-shot {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #161c21;
  overflow: hidden;
}
.gr-shot-img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-sizing: border-box;
}
.gr-shot.is-cover .gr-shot-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 0;
}
</style>
