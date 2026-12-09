<template>
  <div class="gpv">
    <header class="gpv-head">
      <h1 class="gpv-title">
        面对危险，技术还能为<span class="gpv-mark">生命</span>做些什么？
      </h1>
    </header>

    <div class="gpv-body">
      <section class="gpv-scene">
        <div class="gpv-label"><i />现场</div>

        <article class="gpv-scene-card">
          <div class="gpv-icon" v-html="scene.icon" />
          <div class="gpv-scene-text">
            <b>{{ scene.name }}</b>
            <p>{{ scene.trait }}</p>
          </div>
        </article>

        <p class="gpv-note">
          这场火灾发生在可燃物集中、结构复杂的厂房，由于救援人员无法摸清楚场所内部火灾实际情况，更别提以身试险。
        </p>
      </section>

      <section class="gpv-ask">
        <div class="gpv-label"><i />结论</div>

        <p class="gpv-quote">
          火灾救援不仅是与火势较量，<br />
          也是与<span class="gpv-mark">信息不足</span>的较量。
        </p>

      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const scene = {
  name: '生产厂房',
  trait: '可燃物集中 · 结构复杂',
  icon: `<svg viewBox="0 0 100 64" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M6 56h88" />
      <path d="M10 56V26l20 10V26l20 10V26l20 10v20" />
      <path d="M76 56V18h10v38" />
      <circle cx="81" cy="11" r="4" opacity=".7" />
      <path d="M16 48h6M30 48h6M44 48h6" opacity=".8" />
    </svg>`,
}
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
  font: 700 1.78rem/1.22 var(--font-display);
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
  align-items: start;
  gap: 40px;
  padding: 34px 0 8px;
}
.gpv-scene, .gpv-ask { display: flex; flex-direction: column; min-height: 0; }

.gpv-label {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font: 600 0.78rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  margin-bottom: 12px;
}
.gpv-label i { width: 14px; height: 2px; background: var(--accent); }

.gpv-scene-card {
  position: relative;
  flex: none;
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr);
  align-items: center;
  gap: 18px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.018);
}
.gpv-icon { width: 100px; height: 62px; color: var(--accent); }
.gpv-icon :deep(svg) { width: 100%; height: 100%; display: block; }
.gpv-scene-text b { display: block; font: 700 1.18rem/1.25 var(--font-body); color: var(--fg); }
.gpv-scene-text p { margin: 8px 0 0; font: 500 0.82rem/1.45 var(--font-body); color: var(--fg-dim); }

.gpv-note {
  flex: none;
  min-height: 0;
  margin: 18px 0 0;
  padding: 16px 0 0 16px;
  border-top: 1px solid var(--line);
  border-left: 2px solid var(--accent);
  font: 500 0.82rem/1.62 var(--font-body);
  color: var(--fg-dim);
}

.gpv-ask { padding-left: 38px; border-left: 1px solid var(--line); }
.gpv-quote {
  margin: 6px 0 0;
  font: 700 1.55rem/1.5 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}
</style>
