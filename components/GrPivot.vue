<template>
  <div class="gpv">
    <header class="gpv-head">
      <h1 class="gpv-title">
        火灾救援，不只与火势较量，<br />
        更是一场与<span class="gpv-mark">信息不足</span>的较量。
      </h1>
    </header>

    <div class="gpv-body">
      <section class="gpv-scenes">
        <div class="gpv-label"><i />两种场景</div>

        <article v-for="s in scenes" :key="s.no" class="gpv-scene">
          <div class="gpv-icon" v-html="s.icon" />
          <div class="gpv-scene-text">
            <b>{{ s.name }}</b>
            <p>{{ s.trait }}</p>
          </div>
        </article>
      </section>

      <section class="gpv-asks">
        <div class="gpv-label"><i />三个追问</div>

        <ol class="gpv-list">
          <li v-for="q in questions" :key="q.no">
            <em>{{ q.no }}</em>
            <p>{{ q.text }}</p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const scenes = [
  {
    no: '01',
    name: '生产厂房',
    trait: '可燃物集中 · 结构复杂 · 火势蔓延快',
    icon: `<svg viewBox="0 0 100 64" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M6 56h88" />
      <path d="M10 56V26l20 10V26l20 10V26l20 10v20" />
      <path d="M76 56V18h10v38" />
      <circle cx="81" cy="11" r="4" opacity=".7" />
      <path d="M16 48h6M30 48h6M44 48h6" opacity=".8" />
    </svg>`,
  },
  {
    no: '02',
    name: '公路隧道',
    trait: '空间狭长 · 浓烟积聚 · 通道单一',
    icon: `<svg viewBox="0 0 100 64" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M14 56V34a36 30 0 0 1 72 0v22" />
      <path d="M26 56V35a24 19 0 0 1 48 0v21" opacity=".55" />
      <path d="M50 56V40" stroke-dasharray="5 5" />
      <path d="M18 60h64" opacity=".45" />
    </svg>`,
  },
]

const questions = [
  { no: '01', text: '能否让机器狗先行一步，替人接近危险？' },
  { no: '02', text: '能否把现场信息，安全地带回来？' },
  { no: '03', text: '能否多看清一处环境、多掌握一条通道？' },
]
</script>

<style scoped>
.gpv {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 4px 56px 0;
  box-sizing: border-box;
}
.gpv-head { flex: none; padding-bottom: 18px; border-bottom: 1px solid var(--line); }
.gpv-title {
  margin: 8px 0 0;
  font: 700 1.62rem/1.2 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gpv-mark {
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
  padding-bottom: 1px;
}
.gpv-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 372px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 40px;
  padding: 26px 0 10px;
}
.gpv-scenes, .gpv-asks { display: flex; flex-direction: column; min-height: 0; }

.gpv-label {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font: 600 0.54rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
  margin-bottom: 12px;
}
.gpv-label i { width: 14px; height: 2px; background: var(--accent); }

.gpv-scene {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr);
  align-items: center;
  gap: 18px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.018);
}
.gpv-scene + .gpv-scene { margin-top: 14px; }
.gpv-icon { width: 100px; height: 62px; color: var(--accent); }
.gpv-icon :deep(svg) { width: 100%; height: 100%; display: block; }
.gpv-scene-text b { display: block; font: 700 1.1rem/1.25 var(--font-body); color: var(--fg); }
.gpv-scene-text p { margin: 8px 0 0; font: 500 0.7rem/1.5 var(--font-body); color: var(--fg-dim); }
.gpv-asks { padding-left: 38px; border-left: 1px solid var(--line); }

.gpv-list {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}
.gpv-list li {
  flex: 1;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  align-items: center;
  gap: 14px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
}
.gpv-list li:first-child { border-top: 0; }
.gpv-list li:last-child { border-bottom: 1px solid var(--line); }
.gpv-list em {
  font: 700 0.6rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gpv-list p {
  margin: 0;
  font: 600 1.02rem/1.45 var(--font-body);
  color: var(--fg);
  letter-spacing: 0.01em;
}

.slidev-layout.gr.is-active .gpv-list li {
  animation: gpv-row-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(140ms + var(--i, 0) * 120ms);
}
.gpv-list li:nth-child(1) { --i: 0; }
.gpv-list li:nth-child(2) { --i: 1; }
.gpv-list li:nth-child(3) { --i: 2; }
@keyframes gpv-row-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
</style>
