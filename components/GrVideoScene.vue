<template>
  <div class="gr-video">
    <video
      ref="videoEl"
      class="gr-video-el"
      :src="src"
      muted
      playsinline
      loop
      preload="auto"
      @click.stop="toggleSound"
    />

    <button
      class="gr-video-sound"
      :class="{ on: !muted }"
      type="button"
      :aria-label="muted ? '开启声音' : '关闭声音'"
      @click.stop="toggleSound"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h3.5L12 5v14L7.5 15H4z" />
        <path v-if="muted" class="slash" d="M16 9.5l5 5M21 9.5l-5 5" />
        <template v-else>
          <path class="wave" d="M15.5 8.5a5 5 0 010 7" />
          <path class="wave" d="M18.5 6a9 9 0 010 12" />
        </template>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
const videoEl = ref<HTMLVideoElement | null>(null)
const muted = ref(true)

const src = `${import.meta.env.BASE_URL}media/fire-scenario.mp4`

function play() {
  const v = videoEl.value
  if (!v) return
  v.currentTime = 0
  v.play().catch(() => {})
}

function toggleSound() {
  const v = videoEl.value
  if (!v) return
  muted.value = !muted.value
  v.muted = muted.value
  if (!muted.value) v.play().catch(() => {})
}

watch(isActive, (on) => {
  const v = videoEl.value
  if (!v) return
  if (on) play()
  else v.pause()
})

onMounted(() => {
  if (isActive.value) play()
})
</script>

<style scoped>
.gr-video {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #000;
}
.gr-video-el {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  cursor: pointer;
}

.gr-video-sound {
  position: absolute;
  right: 18px;
  bottom: 16px;
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  opacity: 0.55;
  transition: opacity 0.18s ease, color 0.18s ease;
}
.gr-video-sound:hover { opacity: 1; }
.gr-video-sound.on { color: var(--accent); opacity: 0.9; }
.gr-video-sound svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: square;
  stroke-linejoin: miter;
}
.gr-video-sound svg path:first-child { fill: currentColor; stroke: none; }
.gr-video-sound .wave { fill: none; stroke: currentColor; }
</style>
