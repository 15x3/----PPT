<template>
  <div class="gr-cover">
    <div class="gr-cover-bg" :style="{ backgroundImage: `url(${bg})` }" aria-hidden="true" />
    <div class="gr-cover-veil" aria-hidden="true" />
    <div class="gr-cover-top">
      <span class="gr-eyebrow">NATIONAL VOCATIONAL SKILLS COMPETITION · 2026</span>
    </div>

    <div class="gr-cover-main">
      <div class="gr-cover-kicker">全国职业院校技能大赛 · 展演汇报</div>
      <h1 class="gr-cover-title"><span class="accent">侦火</span>驰援</h1>
      <div class="gr-cover-bar" />
      <div class="gr-cover-sub">基于多模态的厂区火灾防控与救灾机械狗</div>
      <div class="gr-cover-en">MULTIMODAL FIRE PREVENTION AND RESCUE PLATFORM FOR INDUSTRIAL PARKS</div>
    </div>

    <div class="gr-cover-foot">
      <span>摄像头防控</span><i /><span>机器狗巡检</span><i /><span>火场先锋</span>
    </div>

  </div>
</template>

<script setup lang="ts">
const bg = `${import.meta.env.BASE_URL}media/cover-hero.jpg`
</script>

<style scoped>
.gr-cover-bg {
  position: absolute;
  inset: 0;
  background-position: center 45%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.9) brightness(0.9);
}
.gr-cover-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.96) 0%, rgba(7, 9, 10, 0.86) 42%, rgba(7, 9, 10, 0.42) 74%, rgba(7, 9, 10, 0.18) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.8) 0%, rgba(7, 9, 10, 0) 25%, rgba(7, 9, 10, 0) 68%, rgba(7, 9, 10, 0.9) 100%);
}
.gr-cover > .gr-cover-top,
.gr-cover > .gr-cover-main,
.gr-cover > .gr-cover-foot {
  position: relative;
  z-index: 2;
}
</style>
