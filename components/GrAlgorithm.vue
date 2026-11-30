<template>
  <div class="gr-algo" :data-active="active">
    <GrFormula :active="active" />
    <GrCode />
    <div class="gr-ascii">
      <span>TASK 04 · REWARD SHAPING</span>
      <span>STEPS <b>1,000,000</b></span>
      <span>EPISODE <b>354</b></span>
      <span>REWARD <b>0.82</b></span>
      <span>LOSS <b>0.0031</b></span>
      <span>POLICY <b>PPO</b></span>
      <span>SIM <b>MUJOCO</b></span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({ active: { type: Number, default: 0 } })
</script>
