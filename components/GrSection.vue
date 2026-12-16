<template>
  <div class="gr-section" :class="{ 'is-grey': grey, 'has-video': !!bgVideo }">
    <template v-if="bgVideo">
      <div class="gr-section-bgwrap">
        <video
          class="gr-section-video"
          :src="videoUrl"
          :style="zoom > 1 ? { transform: `scale(${zoom})`, transformOrigin: 'top left' } : null"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
        />
      </div>
      <div class="gr-section-veil" aria-hidden="true" />
    </template>
    <template v-else-if="bg">
      <div class="gr-section-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
      <div class="gr-section-veil" aria-hidden="true" />
    </template>
    <GrTopBar :act="act" />
    <div v-if="numbered" class="gr-section-ghost">{{ pad(act) }}</div>
    <div class="gr-section-body">
      <div v-if="numbered" class="gr-eyebrow">ACT {{ pad(act) }} / 06</div>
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
  bg: { type: String, default: '' },
  bgVideo: { type: String, default: '' },
  grey: { type: Boolean, default: false },
  numbered: { type: Boolean, default: true },
  zoom: { type: Number, default: 1 },
})

const bgUrl = computed(() => props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : '')
const videoUrl = computed(() => props.bgVideo ? `${import.meta.env.BASE_URL}media/${props.bgVideo}` : '')

const pad = (n: number) => String(n).padStart(2, '0')
const act = computed(() => props.act)
</script>