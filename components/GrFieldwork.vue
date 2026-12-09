<template>
  <div class="gfl">
    <header class="gfl-head">
      <h1 class="gfl-title">需求调研：走访企业，研读文件</h1>
    </header>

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

      <section class="gfl-side">
        <p class="gfl-ask">
          能否让机器先行一步，<br />
          把现场信息<span>安全</span>带回来？
        </p>

        <p class="gfl-lead">
          带着这样的思考，领队老师带领我们实地走访本地服装企业仓库，调研市政府数据与相关文件，开展了一轮需求调研。
        </p>

        <ol class="gfl-steps">
          <li v-for="s in steps" :key="s.no">
            <em>{{ s.no }}</em><b>{{ s.name }}</b>
            <p>{{ s.desc }}</p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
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
  padding: 4px 56px 0;
  box-sizing: border-box;
}
.gfl-head { flex: none; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.gfl-title {
  margin: 2px 0 0;
  font: 700 1.5rem/1.16 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}

.gfl-body {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 428px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 34px;
  padding: 14px 0 20px;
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
  right: 198px;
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

.gfl-side {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.gfl-ask {
  flex: none;
  margin: 0;
  padding: 14px 16px 14px 18px;
  border-left: 3px solid var(--accent);
  background: rgba(255, 90, 31, 0.07);
  font: 700 1.12rem/1.5 var(--font-body);
  color: var(--fg);
}
.gfl-ask span { color: var(--accent); }

.gfl-lead {
  flex: none;
  margin: 16px 0 0;
  font: 500 0.82rem/1.6 var(--font-body);
  color: var(--fg-dim);
}

.gfl-steps {
  flex: none;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
}
.gfl-steps li {
  min-width: 0;
  padding: 12px 14px 10px 0;
  border-bottom: 1px solid var(--line);
}
.gfl-steps li + li {
  padding-left: 14px;
  border-left: 1px solid var(--line);
}
.gfl-steps em {
  font: 700 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gfl-steps b {
  margin-left: 8px;
  font: 700 0.95rem/1.25 var(--font-body);
  color: var(--fg);
}
.gfl-steps p {
  margin: 7px 0 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.slidev-layout.gr.is-active .gfl-steps li {
  animation: gfl-row-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(160ms + var(--i, 0) * 100ms);
}
.gfl-steps li:nth-child(1) { --i: 0; }
.gfl-steps li:nth-child(2) { --i: 1; }
.gfl-steps li:nth-child(3) { --i: 2; }
@keyframes gfl-row-in {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: none; }
}
</style>
