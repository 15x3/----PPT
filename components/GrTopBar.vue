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

// 六幕结构：项目背景 / 痛点分析 / 项目设计 / 核心技能 / 成果总结 / 创新与展望
const chapters = [
  { no: '01', name: '项目背景', from: 1, to: 10 },
  { no: '02', name: '痛点分析', from: 11, to: 12 },
  { no: '03', name: '项目设计', from: 13, to: 19 },
  { no: '04', name: '核心技能', from: 20, to: 38 },
  { no: '05', name: '成果总结', from: 39, to: 42 },
  { no: '06', name: '创新与展望', from: 43, to: 46 },
]

const { $page } = useSlideContext()

const activeNo = computed(() => {
  const p = Number($page.value || 1)
  const hit = chapters.find(c => p >= c.from && p <= c.to)
  return hit ? hit.no : ''
})
</script>
