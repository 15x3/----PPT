<template>
  <header class="gr-topbar">
    <nav class="gr-tabs" aria-label="章节导航">
      <span
        v-for="c in chapters"
        :key="c.no"
        class="gr-tab"
        :class="{ on: c.no === activeNo }"
      >
        <i>{{ c.no }}</i>{{ c.name }}
      </span>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps({
  act: { type: Number, default: 0 },
  kicker: { type: String, default: '' },
})

// 六幕结构，参照参考稿：开场与背景 / 架构与流程 / 基础与建模 / 算法与感知 / 实机与演练 / 成果与展望
const chapters = [
  { no: '01', name: '开场与背景', from: 1, to: 12 },
  { no: '02', name: '架构与流程', from: 13, to: 18 },
  { no: '03', name: '基础与建模', from: 19, to: 24 },
  { no: '04', name: '算法与感知', from: 25, to: 33 },
  { no: '05', name: '实机与演练', from: 34, to: 36 },
  { no: '06', name: '成果与展望', from: 37, to: 45 },
]

const { $page } = useSlideContext()

const activeNo = computed(() => {
  const p = Number($page.value || 1)
  const hit = chapters.find(c => p >= c.from && p <= c.to)
  return hit ? hit.no : ''
})
</script>
