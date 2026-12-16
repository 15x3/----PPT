<template>
  <div class="gpn">
    <div v-if="bg" class="gpn-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
    <div v-if="bg" class="gpn-veil" aria-hidden="true" />

    <h1 class="gpn-title"><i aria-hidden="true" /><em>01</em><span>痛点分析</span></h1>

    <div class="gpn-grid">
      <article v-for="p in pains" :key="p.key" class="gpn-col">
        <div class="gpn-vid">
          <video
            :ref="(el) => (videos[p.no - 1] = el as HTMLVideoElement | null)"
            :src="p.vid"
            muted
            loop
            playsinline
            preload="metadata"
            @click.stop="toggle(p.no - 1)"
          />
        </div>
        <span class="gpn-no">痛点 {{ p.no }}</span>
        <h2 class="gpn-key">{{ p.key }}</h2>
        <p class="gpn-sub">{{ p.sub }}</p>
        <p class="gpn-cause">{{ p.cause }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({
  bg: { type: String, default: '' },
})
const bgUrl = computed(() => props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : '')

const isActive = useIsSlideActive()
const videos = ref<Array<HTMLVideoElement | null>>([null, null, null, null])

function playAll() { videos.value.forEach((v) => v && v.play().catch(() => {})) }
function pauseAll() { videos.value.forEach((v) => v && v.pause()) }
function toggle(i: number) {
  const v = videos.value[i]
  if (!v) return
  if (v.paused) v.play().catch(() => {})
  else v.pause()
}

watch(isActive, (on) => { if (on) playAll(); else pauseAll() })
onMounted(() => { if (isActive.value) playAll() })
onBeforeUnmount(() => pauseAll())

const pains = [
  {
    no: '01',
    vid: '/media/p11-1.mp4',
    key: '进不去',
    sub: '复杂空间限制救援',
    cause: '通道被封堵，人员出不来、救援进不去。',
  },
  {
    no: '02',
    vid: '/media/p11-2.mp4',
    key: '看不见',
    sub: '高温浓烟遮蔽现场',
    cause: '浓烟遮蔽，火点与通道难以判断。',
  },
  {
    no: '03',
    vid: '/media/p11-3.mp4',
    key: '靠不近',
    sub: '环境变化增加风险',
    cause: '风向一变，安全区变危险区。',
  },
  {
    no: '04',
    vid: '/media/p11-4.mp4',
    key: '传不出',
    sub: '网络中断影响回传',
    cause: '外部网络一断，信息就传不回来。',
  },
]
</script>

<style scoped>
.gpn {
  position: relative;
  isolation: isolate;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 2px 56px 0;
  box-sizing: border-box;
}
.gpn-bg {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(1.05) brightness(1.35);
}
.gpn-veil {
  position: absolute;
  inset: -92px -56px -52px;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.8) 0%, rgba(7, 9, 10, 0.6) 52%, rgba(7, 9, 10, 0.4) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.5) 0%, rgba(7, 9, 10, 0.12) 46%, rgba(7, 9, 10, 0.66) 100%);
}

.gpn-vid {
  position: relative;
  flex: none;
  width: auto;
  margin: 0 -22px 12px;
  height: 112px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  margin-bottom: 12px;
  background: #0e1215;
}
.gpn-vid video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
}
.gpn-vid::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(7, 9, 10, 0.05), rgba(7, 9, 10, 0.55));
  pointer-events: none;
}

.gpn-title {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 2px 0 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gpn-title i {
  flex: none;
  width: 30px;
  height: 3px;
  background: var(--accent);
}
.gpn-title em {
  font: 700 1.05rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gpn-title span { color: var(--fg); }

.gpn-grid {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.gpn-col {
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 8px 22px;
  border-left: 1px solid var(--line);
}
.gpn-col:first-child { border-left: 0; padding-left: 0; }
.gpn-col:last-child { padding-right: 0; }
.gpn-col:first-child .gpn-vid { margin-left: 0; }
.gpn-col:last-child .gpn-vid { margin-right: 0; }

.gpn-no {
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--accent);
}
.gpn-key {
  margin: 10px 0 0;
  font: 700 2.2rem/1 var(--font-display);
  letter-spacing: -0.045em;
  color: var(--accent);
  text-shadow: 0 0 26px rgba(255, 90, 31, 0.38);
}
.gpn-sub {
  margin: 10px 0 0;
  display: inline-block;
  padding: 3px 8px 4px;
  border-left: 2px solid var(--accent);
  background: rgba(255, 90, 31, 0.12);
  font: 600 0.86rem/1.35 var(--font-body);
  color: var(--fg);
}
.gpn-cause {
  margin: 14px 0 0;
  min-height: 0;
  font: 500 0.8rem/1.8 var(--font-body);
  text-wrap: pretty;
  color: rgba(238, 241, 242, 0.72);
}
</style>
