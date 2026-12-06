<template>
  <div class="gr-agenda" :class="{ 'is-active': isActive }">
    <div class="gr-agenda-head">
      <div>
        <div class="gr-eyebrow">AGENDA / SEVEN ACTS</div>
        <h1 class="gr-title">汇报议程<span class="gr-title-dot">·</span>七幕展演</h1>
      </div>
      <div class="gr-agenda-total">
        <span>预计</span>
        <b>55</b>
        <span>MIN</span>
      </div>
    </div>

    <div class="gr-agenda-list">
      <div
        v-for="(a, i) in acts"
        :key="a.title"
        class="gr-agenda-row"
        :style="{ '--i': i }"
      >
        <span class="gr-agenda-no">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="gr-agenda-title">{{ a.title }}</span>
        <span class="gr-agenda-desc">{{ a.desc }}</span>
        <span class="gr-agenda-time">{{ a.time }}</span>
      </div>
    </div>

    <div class="gr-agenda-foot">
      <span>七幕递进 · 从问题到方案，从技能到成果</span>
      <span>CLICK → TO ADVANCE</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const acts = [
  { title: '开场亮相', desc: '团队与项目定位', time: '约 2 min' },
  { title: '情景导入', desc: '行业形势与三大核心痛点', time: '约 3 min' },
  { title: '方案总述', desc: '三层架构与数据流转', time: '约 3 min' },
  { title: '工作流程展示', desc: '五阶段与十一项任务全景', time: '串场' },
  { title: '核心技能展示', desc: '十一项任务逐一实操汇报', time: '约 40 min' },
  { title: '整体演示', desc: '夜间巡检火情全链路演练', time: '约 4 min' },
  { title: '成果总结', desc: '量化成绩与未来展望', time: '约 3 min' },
]
</script>
