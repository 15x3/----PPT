<template>
  <div class="gmem">
    <div class="gmem-bg" :style="{ backgroundImage: `url(${bg})` }" aria-hidden="true" />
    <div class="gmem-veil" aria-hidden="true" />

    <div class="gmem-body">
      <p class="gmem-kicker"><i aria-hidden="true" /><b>01</b><span>事故警醒</span></p>

      <p class="gmem-when">
        <time>2026.07.09</time>
        <span>某公司鞋厂发生火灾</span>
      </p>

      <p class="gmem-line">
        <b>28</b><span>条生命定格在这场火灾里</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const bg = `${import.meta.env.BASE_URL}media/memorial-fire.jpg`
</script>

<style scoped>
.gmem {
  position: relative;
  isolation: isolate;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6px 56px 0;
  box-sizing: border-box;
}
.gmem-bg {
  position: absolute;
  inset: -92px -56px -54px;
  z-index: 0;
  background-position: center 42%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.85) brightness(0.62);
}
.gmem-veil {
  position: absolute;
  inset: -92px -56px -54px;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.94) 0%, rgba(7, 9, 10, 0.78) 46%, rgba(7, 9, 10, 0.34) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.72) 0%, rgba(7, 9, 10, 0.18) 40%, rgba(7, 9, 10, 0.82) 100%);
}

.gmem-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding-bottom: 10px;
}

.gmem-kicker {
  max-width: none;
  width: 100%;
  margin: 0 0 4px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.gmem-kicker i {
  width: 30px;
  height: 3px;
  background: var(--accent);
}
.gmem-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gmem-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gmem-when {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 18px;
}
.gmem-when time {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--accent);
}
.gmem-when span {
  font: 500 1.08rem/1.3 var(--font-body);
  color: #e2e7e9;
}

.gmem-line {
  margin: 0;
  display: flex;
  align-items: flex-end;
  gap: 20px;
}
.gmem-line b {
  font: 700 9.4rem/0.78 var(--font-display);
  letter-spacing: -0.07em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
.gmem-line span {
  padding-bottom: 0.22em;
  font: 700 1.55rem/1.25 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg);
}
</style>
