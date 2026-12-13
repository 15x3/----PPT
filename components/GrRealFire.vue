<template>
  <div class="grf" :class="{ 'is-active': isActive }">
    <header class="grf-head">
      <h2 class="grf-title">夜间真火实景测试<span class="grf-dot">.</span></h2>
      <p class="grf-note">夜间 · 真火 · 实景</p>
    </header>

    <div class="grf-videos">
      <figure v-for="(v, i) in slots" :key="v.no" class="grf-slot" :style="{ '--i': i }">
        <div class="grf-frame">
          <video
            :ref="(el) => (videos[i] = el as HTMLVideoElement | null)"
            class="grf-video"
            :src="v.src"
            muted
            loop
            playsinline
            preload="metadata"
            @click.stop="togglePlay(i)"
          />
          <button
            class="grf-snd"
            :class="{ on: !muted[i] }"
            type="button"
            :aria-label="muted[i] ? '开启声音' : '关闭声音'"
            @click.stop="toggleSound(i)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h3.5L12 5v14L7.5 15H4z" />
              <path v-if="muted[i]" class="slash" d="M16 9.5l5 5M21 9.5l-5 5" />
              <template v-else>
                <path class="wave" d="M15.5 8.5a5 5 0 010 7" />
                <path class="wave" d="M18.5 6a9 9 0 010 12" />
              </template>
            </svg>
          </button>
          <span class="grf-tag">{{ v.no }}</span>
        </div>
        <figcaption>{{ v.cap }}</figcaption>
      </figure>
    </div>

    <footer class="grf-foot">
      <i aria-hidden="true" />
      <p>为验证模型在夜间真火场景下的识别效果，我们开展本次测试，请评委观看视频。测试已获领导审批，全程配备安全设备，在安全可控条件下进行。</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const slots = [
  { no: '视频 01', src: '/media/p35-v1.mp4', cap: '夜间真火场景 · 识别过程' },
  { no: '视频 02', src: '/media/p35-v2.mp4', cap: '夜间真火场景 · 实机表现' },
]

const videos = ref<Array<HTMLVideoElement | null>>([null, null])
const muted = reactive([true, true])

function playAll() {
  videos.value.forEach((v) => { if (v) { v.muted = true; v.play().catch(() => {}) } })
  muted[0] = true
  muted[1] = true
}

function pauseAll() {
  videos.value.forEach((v) => v && v.pause())
}

function togglePlay(i: number) {
  const v = videos.value[i]
  if (!v) return
  if (v.paused) v.play().catch(() => {})
  else v.pause()
}

function toggleSound(i: number) {
  const v = videos.value[i]
  if (!v) return
  muted[i] = !muted[i]
  v.muted = muted[i]
  if (!v.muted) v.play().catch(() => {})
}

watch(isActive, (on) => { if (on) playAll(); else pauseAll() })
onMounted(() => { if (isActive.value) playAll() })
</script>

<style scoped>
.grf {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 14px;
  box-sizing: border-box;
}

.grf-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.grf-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.grf-dot { color: var(--accent); }
.grf-note {
  margin: 0;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.grf-videos {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  padding: 12px 0;
}

.grf-slot {
  margin: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.grf-frame {
  position: relative;
  overflow: hidden;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed rgba(255, 255, 255, 0.22);
  background:
    radial-gradient(120% 90% at 50% 110%, rgba(255, 90, 31, 0.14), transparent 70%),
    #12171a;
}
.grf-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #0b0f12;
}

.grf-snd {
  position: absolute;
  right: 10px;
  bottom: 8px;
  width: 30px;
  height: 26px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(10, 14, 17, 0.72);
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.grf-snd svg {
  width: 18px;
  height: 18px;
  fill: #eef1f2;
  stroke: #eef1f2;
  stroke-width: 1.6;
  fill-rule: nonzero;
}
.grf-snd svg .slash,
.grf-snd svg .wave { fill: none; stroke: var(--accent); }
.grf-snd.on { border-color: var(--accent); }
.grf-tag {
  position: absolute;
  left: 12px;
  bottom: 10px;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.5);
}
.grf-slot figcaption {
  flex: none;
  margin-top: 8px;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  text-align: center;
}

.grf-foot {
  flex: none;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.grf-foot i {
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 8px;
  background: var(--accent);
}
.grf-foot p {
  margin: 0;
  max-width: none;
  font: 500 0.86rem/1.55 var(--font-body);
  color: var(--fg);
}

.grf.is-active .grf-slot {
  animation: grf-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.08s * var(--i));
}
@keyframes grf-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .grf-slot { animation: none !important; }
}
</style>
