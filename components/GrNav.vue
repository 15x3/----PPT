<template>
  <nav class="gr-nav" :class="{ 'is-expanded': expanded }" aria-label="幕次导航">
    <div class="gr-nav-track">
      <span
        v-for="(l, i) in acts"
        :key="i"
        class="gr-nav-tab"
        :class="{ on: act === i + 1, 'is-other': act !== i + 1 }"
      >
        <b>{{ String(i + 1).padStart(2, '0') }}</b>
        <em>{{ l }}</em>
      </span>
      <span class="gr-nav-sweep" aria-hidden="true" />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'

const props = defineProps({
  act: { type: Number, default: 1 },
  animate: { type: Boolean, default: false },
})

const acts = ['项目亮相', '项目背景', '方案架构', '工作流程', '核心技能', '整体演示', '成果总结']

const expanded = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

onSlideEnter(() => {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  if (!props.animate) {
    expanded.value = false
    return
  }
  expanded.value = true
  timer = setTimeout(() => {
    expanded.value = false
  }, 1150)
})

onBeforeUnmount(() => {
  if (timer)
    clearTimeout(timer)
})
</script>
