<template>
  <div class="gsc" :class="{ 'is-active': isActive }">
    <header class="gsc-head">
      <h2 class="gsc-title">夜间厂房例行巡检<span class="gsc-dot">.</span></h2>
    </header>

    <div class="gsc-body">
      <figure class="gsc-shot">
        <img src="/media/s37-2cde30d9bc.png" alt="夜间厂房例行巡检现场">
      </figure>

      <section class="gsc-side">
        <div class="gsc-k">场景设定</div>
        <p class="gsc-p">
          夜间厂房例行巡检，由摄像头进行监控，触发预警后派出机械狗进行灾情判断。
        </p>

        <ol class="gsc-flow">
          <li v-for="(s, i) in flow" :key="s" :style="{ '--i': i }">
            <em>{{ String(i + 1).padStart(2, '0') }}</em>
            <b>{{ s }}</b>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const flow = ['摄像头监控', '触发预警', '派出机械狗', '灾情判断']
</script>

<style scoped>
.gsc {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 10px 56px 14px;
  box-sizing: border-box;
}

.gsc-head {
  flex: none;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gsc-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gsc-dot { color: var(--accent); }

.gsc-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 430px minmax(0, 1fr);
  gap: 34px;
  padding: 16px 0 4px;
}

.gsc-shot {
  margin: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #12181c;
}
.gsc-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 52%;
  filter: saturate(0.95) contrast(1.02);
}

.gsc-side {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gsc-k {
  font: 700 1rem/1 var(--font-body);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gsc-p {
  margin: 12px 0 0;
  font: 500 1.02rem/1.7 var(--font-body);
  color: var(--fg);
}

.gsc-flow {
  margin: auto 0 6px;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: 0;
  border-top: 1px solid var(--line);
}
.gsc-flow li {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 5px 12px 7px;
  border-bottom: 1px solid var(--line);
}
.gsc-flow li + li {
  border-left: 1px solid var(--line);
}
.gsc-flow li + li::before {
  content: '';
  position: absolute;
  left: -1px;
  top: 50%;
  width: 7px;
  height: 7px;
  margin-top: -3.5px;
  background: var(--accent);
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.gsc-flow em {
  font: 700 0.78rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gsc-flow b {
  font: 700 0.9rem/1.25 var(--font-body);
  color: var(--fg);
}

.gsc.is-active .gsc-shot { animation: gsc-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.gsc.is-active .gsc-flow li {
  animation: gsc-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.25s + var(--i) * 0.12s);
}
@keyframes gsc-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gsc-shot, .gsc-flow li { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
