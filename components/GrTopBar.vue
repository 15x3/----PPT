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

const props = defineProps({
  act: { type: Number, default: 0 },
  kicker: { type: String, default: '' },
})

const chapters = [
  { no: '01', name: '项目亮相' },
  { no: '02', name: '情景导入' },
  { no: '03', name: '方案架构' },
  { no: '04', name: '工作流程' },
  { no: '05', name: '核心技能' },
  { no: '06', name: '整体演示' },
  { no: '07', name: '成果总结' },
]

const activeNo = computed(() => {
  if (props.act) return String(props.act).padStart(2, '0')
  const m = String(props.kicker || '').match(/^(\d+)/)
  return m ? m[1].padStart(2, '0') : ''
})
</script>
