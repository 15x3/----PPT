<template>
  <div class="gr-dash" :class="{ 'is-active': isActive }">
    <header class="gr-dh">
      <div>
        <div class="gr-eyebrow">TRAINING DASHBOARD / READOUT</div>
        <div class="gr-dh-title">任务六 <span class="sep">/</span> 训练看板与核心读数</div>
      </div>
      <div class="gr-dh-live">
        <span class="dot" />
        <span class="live-t">LIVE READOUT</span>
        <span class="live-n">顶部四项读数现场实时读取</span>
      </div>
    </header>

    <div class="gr-dash-main">
      <figure class="gr-shot">
        <div class="gr-shot-mask">
          <img src="/media/s28-291b8ac400.png" alt="PuppyPi PPO 训练看板实时截图">
        </div>
        <span class="ck tl" /><span class="ck tr" /><span class="ck bl" /><span class="ck br" />
        <figcaption>
          <span class="cap-tag">SIM VIEW</span>
          <span>平地与障碍双场景 · 训练回放实测日志</span>
        </figcaption>
      </figure>

      <div class="gr-reads">
        <div v-for="(r, i) in reads" :key="r.key" class="gr-read" :class="{ key: i === 2, good: i === 3 }">
          <div class="gr-read-key">{{ r.key }}</div>
          <div class="gr-read-val">
            <span class="num">{{ shown[i] }}</span>
            <span v-if="r.tail" class="tail">{{ r.tail }}</span>
            <span v-if="r.sub" class="sub">{{ r.sub }}</span>
          </div>
          <div class="gr-read-label">{{ r.label }}</div>
          <div class="gr-read-note">{{ r.note }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { onSlideEnter, useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const reads = [
  { key: 'STEPS', label: '累计训练步数', note: '反映训练规模', tail: '/ 301,056' },
  { key: 'EPISODES', label: '训练回合数', note: '反映训练规模' },
  { key: 'SUCCESS', label: '障碍跨越成功率', note: '最近若干回合统计', sub: '（20 回合）' },
  { key: 'FALL RATE', label: '跌倒率', note: '越低稳定性越好' },
]

const TARGETS = [176051, 354, 40, 0]
const counts = ref([0, 0, 0, 0])

const shown = computed(() => [
  counts.value[0].toLocaleString('en-US'),
  String(counts.value[1]),
  `${counts.value[2]}%`,
  `${counts.value[3]}%`,
])

const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
let raf = 0

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

function run() {
  cancelAnimationFrame(raf)
  if (REDUCE) {
    counts.value = [...TARGETS]
    return
  }
  counts.value = [0, 0, 0, 0]
  const t0 = performance.now()
  const DUR = 1450
  const tick = () => {
    const p = Math.min(1, (performance.now() - t0) / DUR)
    const e = easeOut(p)
    counts.value = TARGETS.map(t => Math.round(t * e))
    if (p < 1)
      raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onSlideEnter(() => run())
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.gr-dash {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 16px 56px 12px;
  gap: 14px;
}

/* ---------- header ---------- */
.gr-dh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gr-dh-title {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.56rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.gr-dh-title .sep { color: var(--accent); padding: 0 2px; }
.gr-dh-live {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 4px;
}
.gr-dh-live .dot {
  width: 6px;
  height: 6px;
  background: var(--good);
  box-shadow: 0 0 9px rgba(200, 241, 53, 0.5);
  animation: gr-pulse 2.2s ease-in-out infinite;
}
@keyframes gr-pulse { 50% { opacity: 0.35; } }
.live-t {
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--good);
}
.live-n {
  font: 500 0.58rem/1 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- layout ---------- */
.gr-dash-main {
  display: grid;
  grid-template-columns: 1fr 322px;
  gap: 26px;
  flex: 1;
  min-height: 0;
}

/* ---------- screenshot ---------- */
.gr-shot {
  position: relative;
  margin: 0;
  align-self: start;
  border: 1px solid #39434a;
  background: #000;
  box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.62);
}
.gr-shot-mask {
  position: relative;
  overflow: hidden;
  clip-path: inset(0 0 0 0);
}
.gr-dash.is-active .gr-shot-mask {
  animation: gr-shot-open 0.72s cubic-bezier(0.2, 0.8, 0.2, 1) 160ms both;
}
@keyframes gr-shot-open {
  from { clip-path: inset(100% 0 0 0); }
  to { clip-path: inset(0 0 0 0); }
}
.gr-shot img {
  display: block;
  width: 100%;
  height: auto;
}
.gr-shot-mask::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, transparent 62%, rgba(7, 9, 10, 0.86));
}
.gr-shot figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px;
  border-top: 1px solid #2a333a;
  font: 500 0.56rem/1 var(--font-body);
  color: #cfd6da;
  background: rgba(7, 9, 10, 0.82);
}
.cap-tag {
  padding: 2px 5px;
  background: var(--accent);
  color: #08090a;
  font: 700 0.44rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
}

/* orange corner brackets */
.ck {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 0 solid var(--accent);
  z-index: 3;
}
.ck.tl { left: -1px; top: -1px; border-left-width: 3px; border-top-width: 3px; }
.ck.tr { right: -1px; top: -1px; border-right-width: 3px; border-top-width: 3px; }
.ck.bl { left: -1px; bottom: -1px; border-left-width: 3px; border-bottom-width: 3px; }
.ck.br { right: -1px; bottom: -1px; border-right-width: 3px; border-bottom-width: 3px; }

/* ---------- readouts ---------- */
.gr-reads {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 0;
}
.gr-read {
  position: relative;
  padding: 4px 0 5px 12px;
  border-left: 2px solid #2c343a;
  opacity: 0;
}
.gr-dash.is-active .gr-read {
  animation: gr-read-in 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(240ms + var(--r, 0) * 90ms);
}
.gr-read:nth-child(1) { --r: 0; }
.gr-read:nth-child(2) { --r: 1; }
.gr-read:nth-child(3) { --r: 2; }
.gr-read:nth-child(4) { --r: 3; }
@keyframes gr-read-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: none; }
}
.gr-read.key { border-left-color: var(--accent); }
.gr-read.good { border-left-color: rgba(200, 241, 53, 0.6); }

.gr-read-key {
  font: 700 0.44rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: #59646c;
}
.gr-read-val {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 2px;
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}
.gr-read-val .num {
  font-size: 1.9rem;
  letter-spacing: -0.045em;
  color: var(--fg);
  font-variant-numeric: tabular-nums;
}
.gr-read.key .num { color: var(--accent); }
.gr-read.good .num { color: var(--good); }
.gr-read-val .tail {
  font: 500 0.62rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: #59646c;
}
.gr-read-val .sub {
  font: 500 0.56rem/1 var(--font-body);
  color: var(--fg-dim);
}
.gr-read-label {
  margin-top: 4px;
  font: 500 0.68rem/1.2 var(--font-body);
  color: #cfd6da;
}
.gr-read-note {
  margin-top: 1px;
  font: 500 0.6rem/1.2 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}

@media (prefers-reduced-motion: reduce) {
  .gr-shot-mask, .gr-read, .gr-dash.is-active .gr-shot-mask, .gr-dash.is-active .gr-read {
    animation: none !important;
    clip-path: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-dh-live .dot { animation: none; }
}
@media print {
  .gr-shot-mask, .gr-read { animation: none !important; opacity: 1 !important; clip-path: none !important; transform: none !important; }
}
</style>
