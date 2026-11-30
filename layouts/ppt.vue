<template>
  <div class="ppt-root">
    <img class="ppt-img" :src="image" alt="" draggable="false" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ image?: string }>()
</script>

<style scoped>
.ppt-root {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #000;
}
.ppt-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  user-select: none;
}
</style>
