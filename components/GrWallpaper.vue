<template>
  <div class="gr-wall">
    <!-- lens / radar motif: one ring, four cardinal ticks, two blips -->
    <svg class="gr-wall-radar" viewBox="0 0 980 551" aria-hidden="true">
      <circle class="ring" cx="490" cy="275.5" r="250" />
      <circle class="ring ring-far" cx="490" cy="275.5" r="330" />
      <g class="ticks">
        <line x1="490" y1="25.5" x2="490" y2="43.5" />
        <line x1="490" y1="507.5" x2="490" y2="525.5" />
        <line x1="240" y1="275.5" x2="258" y2="275.5" />
        <line x1="722" y1="275.5" x2="740" y2="275.5" />
      </g>
      <circle class="blip" cx="667" cy="98" r="4.5" />
      <circle class="blip blip-dim" cx="313" cy="452" r="3.5" />
    </svg>

    <div class="gr-wall-main">
      <div class="gr-wall-eyebrow">NATIONAL VOCATIONAL SKILLS COMPETITION · 2026</div>
      <h1 class="gr-wall-title"><span class="accent">侦火</span>驰援</h1>
      <div class="gr-wall-bar" />
      <div class="gr-wall-sub">基于多模态的厂区火灾防控与救灾平台</div>
      <div class="gr-wall-tags">
        <span>摄像头防控</span><i /><span>机器狗巡检</span><i /><span>火场先锋</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gr-wall {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.gr-wall-radar {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.ring {
  fill: none;
  stroke: var(--fg);
  stroke-opacity: 0.1;
  stroke-width: 1;
}
.ring-far {
  stroke-opacity: 0.05;
}
.ticks line {
  stroke: var(--accent);
  stroke-opacity: 0.55;
  stroke-width: 1.5;
}
.blip {
  fill: var(--accent);
}
.blip-dim {
  fill-opacity: 0.45;
}

.gr-wall-main {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.gr-wall-eyebrow {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.22em;
  color: var(--fg-dim);
}

.gr-wall-title {
  margin: 18px 0 0;
  font: 700 5.2rem/1.18 var(--font-display);
  letter-spacing: 0.04em;
  color: var(--fg);
}
.gr-wall-title .accent {
  color: var(--accent);
}

.gr-wall-bar {
  width: 120px;
  height: 4px;
  margin-top: 20px;
  background: var(--accent);
}

.gr-wall-sub {
  margin-top: 20px;
  font: 500 1.15rem/1.3 var(--font-body);
  letter-spacing: 0.06em;
  color: var(--fg);
}

.gr-wall-tags {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 26px;
  font: 500 0.78rem/1.3 var(--font-body);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gr-wall-tags i {
  width: 4px;
  height: 4px;
  background: var(--accent);
}
</style>
