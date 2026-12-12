<template>
  <div class="gfl" :class="{ 'is-active': isActive }">
    <p class="gfl-kicker"><i aria-hidden="true" /><b>03</b><span>实地调研</span></p>

    <div class="gfl-body">
      <figure class="gfl-shot">
        <img :src="main" alt="团队走进生产车间实地勘察" />
        <span class="gfl-tag">厂区车间 · 实地勘察</span>
        <figcaption>物料挤占通道，巡检仍靠双脚。</figcaption>

        <div class="gfl-inset">
          <img :src="inset" alt="团队在实验室讨论机器狗方案" />
          <span>实验室 · 方案讨论</span>
        </div>
      </figure>

      <ol class="gfl-steps">
        <li v-for="(s, i) in steps" :key="s.no" :style="{ '--i': i }">
          <em>{{ s.no }}</em>
          <div>
            <b>{{ s.name }}</b>
            <p>{{ s.desc }}</p>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
const base = import.meta.env.BASE_URL
const main = `${base}media/scene-factory.jpg`
const inset = `${base}media/scene-team.jpg`

const steps = [
  { no: '01', name: '实地走访', desc: '走进本地服装企业仓库' },
  { no: '02', name: '数据调研', desc: '调阅市政府公开数据' },
  { no: '03', name: '文件研读', desc: '梳理相关政策与技术文件' },
]
</script>

<style scoped>
.gfl {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}

.gfl-kicker {
  max-width: none;
  width: 100%;
  flex: none;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}
.gfl-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gfl-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gfl-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

.gfl-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 448px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 36px;
  padding: 20px 0 22px;
}

.gfl-shot {
  position: relative;
  margin: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #1a242a;
}
.gfl-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 58%;
  filter: saturate(0.96) contrast(1.02);
}
.gfl-shot::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(7, 9, 10, 0) 42%, rgba(7, 9, 10, 0.88) 100%);
}
.gfl-tag {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  padding: 5px 9px;
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--ink);
  background: var(--accent);
}
.gfl-shot figcaption {
  position: absolute;
  left: 14px;
  right: 190px;
  bottom: 12px;
  z-index: 2;
  margin: 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: #e7ebec;
}
.gfl-inset {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 3;
  width: 164px;
  padding: 4px;
  background: var(--ink-2);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.6);
}
.gfl-inset img {
  display: block;
  width: 100%;
  height: 104px;
  object-fit: cover;
  object-position: center 40%;
}
.gfl-inset span {
  display: block;
  padding: 5px 2px 2px;
  font: 600 0.78rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gfl-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
}
.gfl-steps li {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  gap: 14px;
  align-items: baseline;
  padding: 16px 0 14px;
  border-top: 1px solid var(--line);
}
.gfl-steps li:last-child { border-bottom: 1px solid var(--line); }
.gfl-steps em {
  font: 700 0.9rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gfl-steps b {
  display: block;
  font: 700 1.15rem/1.2 var(--font-body);
  color: var(--fg);
}
.gfl-steps p {
  margin: 6px 0 0;
  font: 500 0.82rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

.gfl.is-active .gfl-shot {
  animation: gfl-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gfl.is-active .gfl-steps li {
  animation: gfl-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.18s + var(--i) * 0.14s);
}
@keyframes gfl-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gfl-shot, .gfl-steps li { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
