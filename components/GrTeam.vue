<template>
  <div class="gr-team" :class="{ 'is-active': isActive }">
    <div class="gr-team-head">
      <div class="gr-eyebrow">ACT 01 · TEAM ROSTER</div>
      <h1 class="gr-title">团队成员<span class="gr-title-dot">·</span>工种定位</h1>
    </div>

    <div class="gr-team-grid">
      <div
        v-for="(m, i) in members"
        :key="m.name"
        class="gr-member"
        :style="{ '--i': i }"
      >
        <div class="gr-ghost">{{ String(i + 1).padStart(2, '0') }}</div>
        <GrPortrait :i="i" />
        <div class="gr-name">{{ m.name }}</div>
        <div class="gr-role">{{ m.role }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const members = [
  {
    name: '主讲人兼\n机械狗算法工程师',
    role: 'DOG ALGORITHM ENGINEER',
  },
  {
    name: '强化学习训练工程师',
    role: 'RL ALGORITHM ENGINEER',
  },
  {
    name: '人工智能模型训练师',
    role: 'AI MODEL TRAINER',
  },
  {
    name: '项目集成管理工程师',
    role: 'INTEGRATION ENGINEER',
  },
]
</script>
