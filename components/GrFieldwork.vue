<template>
  <div class="gfl">
    <header class="gfl-head">
      <h1 class="gfl-title">调研本地企业，研究国家文件</h1>
    </header>

    <div class="gfl-body">
      <figure class="gfl-shot">
        <img :src="main" alt="团队走进生产车间实地勘察" />
        <span class="gfl-tag">厂区车间 · 实地勘察</span>
        <figcaption>通道被物料挤占，巡检仍靠一双脚。</figcaption>

        <div class="gfl-inset">
          <img :src="inset" alt="团队在实验室讨论机器狗方案" />
          <span>实验室 · 方案讨论</span>
        </div>
      </figure>

      <ol class="gfl-steps">
        <li v-for="s in steps" :key="s.no">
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
const base = import.meta.env.BASE_URL
const main = `${base}media/scene-factory.jpg`
const inset = `${base}media/scene-team.jpg`

const steps = [
  { no: '01', name: '现场勘察', desc: '走进车间，记录通道、堆料与设备布局' },
  { no: '02', name: '事故分析', desc: '复盘两起火灾，标出浓烟与通道阻断点' },
  { no: '03', name: '资料查阅', desc: '梳理公开报道、事故通报与技术标准' },
  { no: '04', name: '讨论推敲', desc: '一次次争论，把方案改到能落地' },
]
</script>

<style scoped>
.gfl {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 4px 56px 0;
  box-sizing: border-box;
}
.gfl-head { flex: none; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.gfl-kicker {
  font: 600 0.56rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--accent);
}
.gfl-title {
  margin: 2px 0 0;
  font: 700 1.5rem/1.16 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gfl-sub {
  margin: 8px 0 0;
  font: 500 0.76rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

.gfl-body {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 448px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 34px;
  padding: 14px 0 26px;
}

.gfl-shot {
  position: relative;
  margin: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #10161a;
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
  font: 600 0.52rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--ink);
  background: var(--accent);
}
.gfl-shot figcaption {
  position: absolute;
  left: 14px;
  right: 170px;
  bottom: 12px;
  z-index: 2;
  margin: 0;
  font: 500 0.68rem/1.45 var(--font-body);
  color: #e7ebec;
}

.gfl-inset {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 3;
  width: 156px;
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
  font: 600 0.5rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}

.gfl-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.gfl-steps li {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 14px 0;
  border-top: 1px solid var(--line);
}
.gfl-steps em {
  font: 700 0.58rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gfl-steps b { display: block; font: 700 0.98rem/1.3 var(--font-body); color: var(--fg); }
.gfl-steps p {
  margin: 3px 0 0;
  font: 500 0.7rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.slidev-layout.gr.is-active .gfl-steps li {
  animation: gfl-row-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(160ms + var(--i, 0) * 100ms);
}
.gfl-steps li:nth-child(1) { --i: 0; }
.gfl-steps li:nth-child(2) { --i: 1; }
.gfl-steps li:nth-child(3) { --i: 2; }
.gfl-steps li:nth-child(4) { --i: 3; }
@keyframes gfl-row-in {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: none; }
}
</style>
