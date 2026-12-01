<template>
  <div class="gr-team" :class="{ 'is-active': isActive }">
    <div class="gr-team-head">
      <div class="gr-eyebrow">ACT 01 · TEAM ROSTER</div>
      <h1 class="gr-title">四人一体<span class="gr-title-dot">·</span>四岗协同</h1>
      <div class="gr-sub">FOUR ROLES / ONE CHAIN · 从网络底座到数据呈现</div>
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
        <ul class="gr-tasks">
          <li v-for="t in m.tasks" :key="t">{{ t }}</li>
        </ul>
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
    tasks: ['IK 值编写', 'MuJoCo 仿真测试', '整体统筹与串场'],
  },
  {
    name: '强化学习训练工程师',
    role: 'RL ALGORITHM ENGINEER',
    tasks: ['PPO 奖励机制', '强化学习训练', 'Sim2Real 实机修正'],
  },
  {
    name: '人工智能模型训练师',
    role: 'AI MODEL TRAINER',
    tasks: ['URDF 模型编写', '数据标注与 YOLO', 'RDK 边缘算力接入'],
  },
  {
    name: '项目集成管理工程师',
    role: 'INTEGRATION ENGINEER',
    tasks: ['交换机配置', '看板编写与数据接入', '最终呈现与测试'],
  },
]
</script>
