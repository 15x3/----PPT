<template>
  <div class="gpn">
    <div v-if="bg" class="gpn-bg" :style="{ backgroundImage: `url(${bgUrl})` }" aria-hidden="true" />
    <div v-if="bg" class="gpn-veil" aria-hidden="true" />

    <h1 class="gpn-title">仓库火灾现场<span>四大痛点</span></h1>

    <div class="gpn-grid">
      <article v-for="p in pains" :key="p.key" class="gpn-col">
        <span class="gpn-no">痛点 {{ p.no }}</span>
        <h2 class="gpn-key">{{ p.key }}</h2>
        <p class="gpn-sub">{{ p.sub }}</p>
        <p class="gpn-cause">{{ p.cause }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  bg: { type: String, default: '' },
})
const bgUrl = computed(() => props.bg ? `${import.meta.env.BASE_URL}media/${props.bg}` : '')

const pains = [
  {
    no: '01',
    key: '进不去',
    sub: '复杂空间限制救援',
    cause: '晋江厂房周边道路狭窄，大型装备展开受限；宁德隧道狭长、车辆受阻。',
  },
  {
    no: '02',
    key: '看不见',
    sub: '高温浓烟遮蔽现场',
    cause: '两起火灾烟气扩散快，救援人员难以迅速判断火点、通道和人员被困情况。',
  },
  {
    no: '03',
    key: '靠不近',
    sub: '环境变化增加风险',
    cause: '晋江火灾存在烘烤和风向变化，宁德隧道浓烟影响疏散救援。',
  },
  {
    no: '04',
    key: '传不出',
    sub: '网络中断影响回传',
    cause: '火灾可能伴随供电异常或通信设施受损，部分厂房和隧道也可能缺少稳定的外部网络覆盖。',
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

.gpn-title {
  position: relative;
  z-index: 1;
  flex: none;
  margin: 2px 0 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gpn-title span { color: var(--accent); }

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
  padding: 10px 22px;
  border-left: 1px solid var(--line);
}
.gpn-col:first-child { border-left: 0; padding-left: 0; }
.gpn-col:last-child { padding-right: 0; }

.gpn-no {
  font: 600 0.54rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--accent);
}
.gpn-key {
  margin: 14px 0 0;
  font: 700 2.55rem/1 var(--font-display);
  letter-spacing: -0.045em;
  color: var(--fg);
}
.gpn-sub {
  margin: 14px 0 0;
  font: 600 0.86rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gpn-cause {
  margin: 24px 0 0;
  min-height: 5.9rem;
  font: 500 0.8rem/1.8 var(--font-body);
  text-wrap: pretty;
  color: rgba(238, 241, 242, 0.72);
}
</style>
