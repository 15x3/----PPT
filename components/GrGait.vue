<template>
  <div class="gr-gait" :class="{ 'is-active': isActive }" :data-dir="cur">
    <header class="gr-gh">
      <div>
        <div class="gr-eyebrow">GAIT VALIDATION / 04 DIRECTIONS</div>
        <div class="gr-gh-title">前进 <span class="sl">/</span> 左转 <span class="sl">/</span> 右转 <span class="sl">/</span> 倒退</div>
      </div>
      <div class="gr-gh-score">
        <span class="en">MUJOCO TEST</span>
        <span class="sq on" v-for="i in 4" :key="i" />
        <span class="num">4 / 4 PASS</span>
      </div>
    </header>

    <div class="gr-stage">
      <div class="gr-canvas">
        <div class="gr-canvas-hud">
          <span class="hud-l">GAIT SIM / SIDE VIEW</span>
          <span class="hud-r">
            <i class="hud-dot" />
            MOTION · {{ d.en }}
          </span>
        </div>

        <svg class="gr-dog-svg" viewBox="118 42 376 168" role="img" :aria-label="`机器狗${d.name}步态示意`">
          <!-- ground -->
          <line class="gr-ground" x1="104" y1="194" x2="512" y2="194" />
          <line v-for="gx in [140, 200, 260, 320, 380, 440, 496]" :key="gx" class="gr-ground-tick" :x1="gx" y1="194" :x2="gx" y2="199" />

          <g class="gr-tilt">
            <g :key="cur" class="gr-dog" :class="{ rev: d.reverse }">
              <g class="gr-bob">
                <!-- far legs -->
                <g
                  v-for="l in farLegs"
                  :key="l.id"
                  class="gr-leg far"
                  :class="{ hot: d.hot.includes(l.id) }"
                  :style="legStyle(l)"
                >
                  <line class="thigh" :x1="l.hip[0]" :y1="l.hip[1]" :x2="l.knee[0]" :y2="l.knee[1]" />
                  <line class="shin" :x1="l.knee[0]" :y1="l.knee[1]" :x2="l.foot[0]" :y2="l.foot[1]" />
                  <line class="paw" :x1="l.foot[0] - 6" :y1="l.foot[1]" :x2="l.foot[0] + 7" :y2="l.foot[1]" />
                  <circle class="joint" :cx="l.hip[0]" :cy="l.hip[1]" r="4.2" />
                  <circle class="joint" :cx="l.knee[0]" :cy="l.knee[1]" r="3.2" />
                  <circle class="joint" :cx="l.foot[0]" :cy="l.foot[1]" r="2.4" />
                </g>

                <!-- body -->
                <g class="gr-torso">
                  <path class="dog-tail" d="M196 100 L160 82 L155 92 L190 110 Z" />
                  <path class="dog-body" d="M202 92 L396 84 L406 104 L400 132 L208 140 L188 120 Z" />
                  <path class="dog-line" d="M210 106 L392 98" />
                  <path class="dog-line" d="M214 122 L396 116" />
                  <path class="dog-head" d="M398 82 L434 70 L458 82 L456 102 L430 114 L400 110 Z" />
                  <path class="dog-ear" d="M410 79 L415 59 L428 73 Z" />
                  <rect class="dog-visor" x="434" y="86" width="15" height="7" />
                  <circle class="dog-bolt" cx="212" cy="112" r="2.2" />
                  <circle class="dog-bolt" cx="394" cy="104" r="2.2" />
                </g>

                <!-- near legs -->
                <g
                  v-for="l in nearLegs"
                  :key="l.id"
                  class="gr-leg near"
                  :class="{ hot: d.hot.includes(l.id) }"
                  :style="legStyle(l)"
                >
                  <line class="thigh" :x1="l.hip[0]" :y1="l.hip[1]" :x2="l.knee[0]" :y2="l.knee[1]" />
                  <line class="shin" :x1="l.knee[0]" :y1="l.knee[1]" :x2="l.foot[0]" :y2="l.foot[1]" />
                  <line class="paw" :x1="l.foot[0] - 6" :y1="l.foot[1]" :x2="l.foot[0] + 7" :y2="l.foot[1]" />
                  <circle class="joint" :cx="l.hip[0]" :cy="l.hip[1]" r="5" />
                  <circle class="joint" :cx="l.knee[0]" :cy="l.knee[1]" r="3.8" />
                  <circle class="joint" :cx="l.foot[0]" :cy="l.foot[1]" r="2.8" />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>

      <aside class="gr-info">
        <div class="gr-info-top">
          <span class="no">0{{ cur + 1 }}</span>
          <span class="en">{{ d.en }}</span>
        </div>
        <div class="gr-info-name">{{ d.name }}</div>
        <div class="gr-info-lines">
          <div>{{ d.l1 }}</div>
          <div>{{ d.l2 }}</div>
        </div>

        <div class="gr-meters">
          <div v-for="m in meters" :key="m.id" class="gr-meter">
            <span class="k">{{ m.id }}</span>
            <span class="track"><i :style="{ width: d.amp[m.id] + '%' }" /></span>
            <span class="v">{{ d.amp[m.id] > 60 ? '大' : '小' }}</span>
          </div>
        </div>

        <div class="gr-info-state">
          <i class="ok" />
          <span>PASS</span>
          <span class="sub">无失衡 / 无滑步</span>
        </div>
      </aside>
    </div>

    <div class="gr-tabs">
      <div v-for="(t, i) in dirs" :key="t.name" class="gr-tab" :class="{ on: i === cur, past: i < cur }">
        <span class="n">0{{ i + 1 }}</span>
        <span class="t">{{ t.name }}</span>
        <span class="en">{{ t.en }}</span>
        <span class="ok" />
      </div>
    </div>

    <div class="gr-conc">
      <div class="gr-conc-l">
        <div class="gr-conc-k">结论</div>
        <div class="gr-conc-t">四个方向全部通过</div>
      </div>
      <div class="gr-conc-r">
        <div class="cur">
          <b>0{{ cur + 1 }}</b>{{ d.name }} · {{ d.l1 }} / {{ d.l2 }}
        </div>
        <div class="all">机器狗能在预定环境下正常完成多方向移动，MuJoCo 测试成功</div>
      </div>
      <div class="gr-conc-step">
        <span>CLICK</span>
        <b>{{ cur + 1 }}</b>
        <span>/ 04</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const dirs = [
  {
    name: '前进',
    en: 'FORWARD',
    l1: '四肢小幅摆动',
    l2: '姿态稳定无失衡',
    deg: { FL: 9, FR: 9, RL: 8, RR: 8 } as Record<string, number>,
    amp: { FL: 58, FR: 58, RL: 52, RR: 52 } as Record<string, number>,
    delay: { FL: 0, FR: -380, RL: -380, RR: 0 } as Record<string, number>,
    hot: ['FL'],
    tilt: 0,
    reverse: false,
  },
  {
    name: '左转',
    en: 'TURN LEFT',
    l1: '左前肢幅度小',
    l2: '右前肢幅度大',
    deg: { FL: 5, FR: 15, RL: 9, RR: 7 },
    amp: { FL: 26, FR: 88, RL: 48, RR: 38 },
    delay: { FL: 0, FR: -380, RL: -380, RR: 0 },
    hot: ['FR'],
    tilt: -1.5,
    reverse: false,
  },
  {
    name: '右转',
    en: 'TURN RIGHT',
    l1: '转向对称',
    l2: '左右转步态正常',
    deg: { FL: 15, FR: 5, RL: 7, RR: 9 },
    amp: { FL: 88, FR: 26, RL: 38, RR: 48 },
    delay: { FL: 0, FR: -380, RL: -380, RR: 0 },
    hot: ['FL'],
    tilt: 1.5,
    reverse: false,
  },
  {
    name: '倒退',
    en: 'REVERSE',
    l1: '反关节最易出错',
    l2: '步态得当，训练成功',
    deg: { FL: 10, FR: 10, RL: 13, RR: 13 },
    amp: { FL: 55, FR: 55, RL: 74, RR: 74 },
    delay: { FL: 0, FR: -380, RL: -380, RR: 0 },
    hot: ['RL', 'RR'],
    tilt: 0,
    reverse: true,
  },
]

const cur = computed(() => Math.min(Math.max(props.active, 0), 3))
const d = computed(() => dirs[cur.value])

// side view from the dog's left flank → the near legs are the left ones
const legs = [
  { id: 'FR', group: 'far', hip: [356, 120], knee: [366, 152], foot: [354, 186] },
  { id: 'RR', group: 'far', hip: [206, 124], knee: [196, 154], foot: [210, 186] },
  { id: 'FL', group: 'near', hip: [374, 126], knee: [386, 158], foot: [372, 190] },
  { id: 'RL', group: 'near', hip: [222, 130], knee: [210, 160], foot: [226, 190] },
]
const farLegs = legs.filter(l => l.group === 'far')
const nearLegs = legs.filter(l => l.group === 'near')

const meters = [{ id: 'FL' }, { id: 'FR' }, { id: 'RL' }, { id: 'RR' }]

function legStyle(l: { id: string, hip: number[] }) {
  const dir = d.value
  return {
    '--amp': `${dir.deg[l.id]}deg`,
    '--d': `${dir.delay[l.id]}ms`,
    '--ox': `${l.hip[0]}px`,
    '--oy': `${l.hip[1]}px`,
  }
}
</script>

<style scoped>
.gr-gait {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 13px 56px 10px;
  gap: 8px;
}

/* ---------- header ---------- */
.gr-gh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-gh-title {
  margin-top: 5px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.34rem;
  line-height: 1.05;
  letter-spacing: -0.02em;
}
.gr-gh-title .sl { color: #4d585f; font-weight: 400; }
.gr-gh-score {
  display: flex;
  align-items: center;
  gap: 5px;
  padding-bottom: 2px;
}
.gr-gh-score .en {
  margin-right: 6px;
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #4d585f;
}
.gr-gh-score .sq {
  width: 7px;
  height: 7px;
  border: 1px solid #39434a;
  background: transparent;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.gr-gh-score .sq.on { background: var(--good); border-color: var(--good); }
.gr-gh-score .num {
  margin-left: 8px;
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--good);
}

/* ---------- stage ---------- */
.gr-stage {
  display: grid;
  grid-template-columns: 1fr 286px;
  gap: 22px;
  flex: 1;
  min-height: 0;
}
.gr-canvas {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid #1c2328;
  background: #090c0e;
  position: relative;
}
.gr-canvas::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 34px 34px, 34px 34px;
  opacity: 0.6;
}
.gr-canvas-hud {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  padding: 6px 10px 0;
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #4d585f;
}
.gr-dog-svg {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: auto;
  min-height: 0;
  flex: 1 1 auto;
}

/* dog */
.gr-ground { stroke: #2b343a; stroke-width: 1; stroke-dasharray: 4 5; }
.gr-ground-tick { stroke: #2b343a; stroke-width: 1; }

.gr-dog { transform-box: view-box; }
.gr-tilt {
  transform-box: view-box;
  transform-origin: 300px 130px;
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  transform: rotate(calc(var(--tilt, 0) * 1deg));
}
[data-dir='1'] .gr-tilt { --tilt: -1.5; }
[data-dir='2'] .gr-tilt { --tilt: 1.5; }

.gr-bob {
  animation: gr-bob 390ms ease-in-out infinite;
}
@keyframes gr-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(2.4px); }
}

.dog-tail, .dog-body, .dog-head, .dog-ear {
  fill: #1b242b;
  stroke: #ccd5da;
  stroke-width: 2.2;
  stroke-linejoin: miter;
}
.dog-line { stroke: #3a454d; stroke-width: 1; fill: none; }
.dog-visor { fill: #2b3540; stroke: #9aa5ad; stroke-width: 0.9; }
.dog-bolt { fill: #8f9aa2; }
.dog-tail { fill: #151c22; }

.gr-leg {
  transform-box: view-box;
  transform-origin: var(--ox) var(--oy);
  animation: gr-swing 760ms cubic-bezier(0.37, 0, 0.63, 1) infinite;
  animation-delay: var(--d);
}
.gr-dog.rev .gr-leg { animation-direction: reverse; }
@keyframes gr-swing {
  0%, 100% { transform: rotate(calc(var(--amp) * -1)); }
  50% { transform: rotate(var(--amp)); }
}
.gr-leg .thigh, .gr-leg .shin, .gr-leg .paw {
  stroke: #b9c3c9;
  stroke-linecap: butt;
}
.gr-leg.near .thigh { stroke-width: 11; }
.gr-leg.near .shin { stroke-width: 7; }
.gr-leg.near .paw { stroke-width: 4.2; }
.gr-leg.far .thigh { stroke-width: 8.5; }
.gr-leg.far .shin { stroke-width: 5.5; }
.gr-leg.far .paw { stroke-width: 3.2; }
.gr-leg.far .thigh, .gr-leg.far .shin, .gr-leg.far .paw { stroke: #59646c; }
.gr-leg .joint {
  fill: #090c0e;
  stroke: #d6dee3;
  stroke-width: 1.5;
}
.gr-leg.far .joint { stroke: #6c777f; }
.gr-leg.hot .thigh, .gr-leg.hot .shin, .gr-leg.hot .paw { stroke: var(--accent); }
.gr-leg.hot .joint { stroke: var(--accent); fill: var(--accent); }

.gr-canvas-hud .hud-r {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #7f8b93;
}
.hud-dot {
  width: 4px;
  height: 4px;
  background: var(--accent);
}

/* info */
.gr-info {
  display: flex;
  flex-direction: column;
  padding-left: 18px;
  border-left: 1px solid var(--line);
  min-width: 0;
}
.gr-info-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gr-info-top .no {
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-info-top .en {
  font: 500 0.42rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #4d585f;
}
.gr-info-name {
  margin-top: 4px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.72rem;
  line-height: 1;
  letter-spacing: -0.03em;
}
.gr-info-lines {
  margin-top: 7px;
  font: 500 0.66rem/1.6 var(--font-body);
  color: #b9c2c8;
}
.gr-info-lines div { border-top: 1px solid #1b2126; padding-top: 3px; }
.gr-info-lines div + div { margin-top: 3px; }

.gr-meters {
  margin-top: 10px;
  display: grid;
  gap: 4px;
}
.gr-meter {
  display: grid;
  grid-template-columns: 20px 1fr 16px;
  align-items: center;
  gap: 7px;
}
.gr-meter .k {
  font: 700 0.42rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #59646c;
}
.gr-meter .track {
  display: block;
  height: 4px;
  background: #1b2126;
}
.gr-meter .track i {
  display: block;
  height: 100%;
  background: #7f8b93;
  transition: width 0.36s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.2s ease;
}
.gr-meter .v {
  font: 500 0.4rem/1 var(--font-mono);
  color: #4d585f;
  text-align: right;
}

.gr-info-state {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 7px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--good);
}
.gr-info-state .ok {
  width: 6px;
  height: 6px;
  background: var(--good);
}
.gr-info-state .sub {
  margin-left: auto;
  font: 500 0.46rem/1 var(--font-body);
  letter-spacing: 0;
  color: #59646c;
}

/* ---------- direction tabs ---------- */
.gr-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.gr-tab {
  position: relative;
  display: flex;
  align-items: baseline;
  gap: 7px;
  padding: 8px 10px 7px;
  border: 1px solid #1c2328;
  background: #0b0e10;
  color: var(--fg-dim);
  transition: border-color 0.24s ease, background 0.24s ease, color 0.24s ease;
}
.gr-tab .n {
  font: 700 0.44rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #4d585f;
}
.gr-tab .t {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.76rem;
}
.gr-tab .en {
  margin-left: auto;
  font: 500 0.38rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #3f494f;
}
.gr-tab .ok {
  width: 5px;
  height: 5px;
  background: #2c343a;
  align-self: center;
}
.gr-tab.past { border-color: #26303a; color: #9aa4ab; }
.gr-tab.past .ok { background: rgba(200, 241, 53, 0.5); }
.gr-tab.on {
  border-color: rgba(255, 90, 31, 0.7);
  background: #17110d;
  color: var(--accent);
}
.gr-tab.on .n { color: var(--accent); }
.gr-tab.on .ok { background: var(--accent); }
.gr-tab.on::after {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  bottom: -1px;
  height: 2px;
  background: var(--accent);
}

/* ---------- conclusion ---------- */
.gr-conc {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  background: #0e1114;
}
.gr-conc-k {
  font: 700 0.42rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--accent);
}
.gr-conc-t {
  margin-top: 2px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.84rem;
  color: var(--fg);
}
.gr-conc-r {
  flex: 1;
  padding-left: 18px;
  border-left: 1px solid var(--line);
  min-width: 0;
}
.gr-conc-r .cur {
  font: 500 0.68rem/1.3 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gr-conc-r .cur b {
  margin-right: 6px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  color: var(--accent);
}
.gr-conc-r .all {
  margin-top: 2px;
  font: 500 0.55rem/1.3 var(--font-body);
  color: #7d878e;
  white-space: nowrap;
}
.gr-conc-step {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #4d585f;
}
.gr-conc-step b {
  font-size: 0.6rem;
  color: var(--accent);
}

@media (prefers-reduced-motion: reduce) {
  .gr-leg, .gr-bob { animation: none !important; }
}
@media print {
  .gr-leg, .gr-bob { animation: none !important; }
}
</style>
