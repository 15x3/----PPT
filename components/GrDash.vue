<template>
  <div class="gr-dash" :class="{ 'is-active': isActive }">
    <header class="d-head">
      <h2 class="d-title"><span class="gr-task-no">任务六</span> · 强化学习训练<span class="gr-task-dot">.</span></h2>
    </header>

    <figure class="d-shot">
      <img src="/media/p27-ppo.png" alt="PuppyPi PPO 训练看板截图">
    </figure>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-dash {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 14px;
}

.d-head {
  flex: none;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.d-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }

.d-shot {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 12px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.d-shot img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0e1114;
}
</style>
