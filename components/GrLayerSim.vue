<template>
  <div class="gr-sim" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-sim-head">
      <div class="gr-sim-head-l">
        <div class="gr-eyebrow">SIMULATION / DECISION LAYER</div>
        <h1 class="gr-sim-title">
          仿真决策层<span class="gr-sim-dot">·</span><em>让机器狗先学会走</em>
        </h1>
      </div>
      <div class="gr-sim-gate">
        <span class="gr-sim-gate-k">SIM → REAL GATE</span>
        <p>先在仿真里学会走，再上真机</p>
      </div>
    </header>

    <div class="gr-sim-flow">
      <template v-for="(n, i) in nodes" :key="n.code">
        <article
          class="gr-sim-node"
          :class="{ on: i <= active, cur: i === active }"
          :style="{ '--i': i }"
        >
          <div class="gr-sim-node-top">
            <span class="gr-sim-node-no">0{{ i + 1 }}</span>
            <span class="gr-sim-node-tag">{{ n.tag }}</span>
          </div>
          <div class="gr-sim-node-code">
            {{ n.code }}<em v-if="n.code2">{{ n.code2 }}</em>
          </div>
          <div class="gr-sim-node-cn">{{ n.cn }}</div>
          <p class="gr-sim-node-desc">{{ n.desc }}</p>
          <div class="gr-sim-node-foot"><i />{{ n.en }}</div>
        </article>
        <div v-if="i < nodes.length - 1" class="gr-sim-arrow" aria-hidden="true">
          <i />
        </div>
      </template>
    </div>

    <section class="gr-sim-loop" :class="{ on: active >= 3 }">
      <div class="gr-sim-loop-copy">
        <div class="gr-eyebrow">CLOSED LOOP</div>
        <div class="gr-sim-loop-title">仿真闭环</div>
        <p>场景 → 模型 → 求解 → 策略 → 回到场景</p>
        <span class="gr-sim-loop-hint">SCENE / MODEL / SOLVE / POLICY</span>
      </div>

      <div class="gr-sim-loop-track">
        <div class="gr-sim-rail gr-sim-rail-top" />
        <div class="gr-sim-rail gr-sim-rail-bottom" />
        <div class="gr-sim-rail gr-sim-rail-left" />
        <div class="gr-sim-rail gr-sim-rail-right" />

        <div
          v-for="(s, i) in loopStops"
          :key="s.cn"
          class="gr-sim-stop"
          :style="{ left: `${11 + i * 26}%` }"
        >
          <b>{{ s.cn }}</b>
          <em>{{ s.en }}</em>
          <span class="gr-sim-stop-dot" />
        </div>

        <span class="gr-sim-loop-return">RETURN / 回到场景</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })

const isActive = useIsSlideActive()

const nodes = [
  {
    code: 'URDF',
    code2: '/ MJCF',
    cn: '数字模型',
    desc: '基于 URDF 与 MJCF 建立 PuppyPi 四足机器狗模型',
    en: 'DIGITAL TWIN',
    tag: 'MODEL',
  },
  {
    code: 'MuJoCo',
    code2: '',
    cn: '工厂场景',
    desc: '在 MuJoCo 中搭建与真实厂区一致的数字化场景',
    en: 'SCENE BUILD',
    tag: 'SCENE',
  },
  {
    code: 'IK',
    code2: '',
    cn: '底层求解',
    desc: '阻尼最小二乘逆运动学，把足端目标翻译成关节弧度',
    en: 'DLS SOLVER',
    tag: 'SOLVER',
  },
  {
    code: 'PPO',
    code2: '',
    cn: '上层学习',
    desc: 'PPO 强化学习自主优化步态，攻克障碍跨越',
    en: 'REWARD / GAIT',
    tag: 'POLICY',
  },
]

const loopStops = [
  { cn: '场景', en: 'SCENE' },
  { cn: '模型', en: 'MODEL' },
  { cn: '求解', en: 'SOLVE' },
  { cn: '策略', en: 'POLICY' },
]
</script>

<style scoped>
.gr-sim {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px 56px 12px;
}

.gr-sim-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex: 0 0 auto;
}

.gr-sim-title {
  margin: 7px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.95rem;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.gr-sim-title em {
  margin-left: 10px;
  font-style: normal;
  font-size: 1.12rem;
  font-weight: 700;
  color: #b9c1c6;
  letter-spacing: 0.01em;
}

.gr-sim-dot {
  margin-left: 6px;
  color: var(--accent);
}

.gr-sim-gate {
  flex: 0 0 196px;
  padding-left: 13px;
  border-left: 1px solid var(--line);
  text-align: right;
}

.gr-sim-gate-k {
  font: 700 0.55rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}

.gr-sim-gate p {
  margin: 7px 0 0;
  font: 600 0.7rem/1.35 var(--font-body);
  color: var(--fg);
}

.gr-sim-flow {
  display: flex;
  align-items: stretch;
  margin-top: 18px;
  min-height: 176px;
  flex: 0 0 176px;
}

.gr-sim-node {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 13px 11px;
  background: #0e1114;
  border: 1px solid var(--line);
  border-top: 0;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.26s ease,
    transform 0.26s ease;
}

.gr-sim-node::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: -1px;
  height: 3px;
  background: var(--accent);
  opacity: 0.25;
  transition: opacity 0.2s ease;
}

.gr-sim-node.on {
  background: #111518;
  border-color: #3d302b;
}

.gr-sim-node.on::before {
  opacity: 1;
}

/* popup: the current node lifts off the row with a hard pop */
.gr-sim-node.cur {
  z-index: 3;
  background: #151a1e;
  border-color: var(--accent);
  box-shadow:
    0 18px 36px rgba(0, 0, 0, 0.48),
    0 0 0 1px rgba(255, 90, 31, 0.28);
  transform: translateY(-7px) scale(1.025);
  animation: gr-sim-pop 0.38s cubic-bezier(0.2, 0.9, 0.25, 1.1) both;
}
.gr-sim-node.cur::before {
  height: 4px;
  opacity: 1;
}

@keyframes gr-sim-pop {
  0% { transform: translateY(0) scale(0.94); }
  62% { transform: translateY(-10px) scale(1.035); }
  100% { transform: translateY(-7px) scale(1.025); }
}

.gr-sim-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.gr-sim-node-no {
  font: 700 0.56rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}

.gr-sim-node.on .gr-sim-node-no {
  color: var(--accent);
}

.gr-sim-node-tag {
  font: 500 0.46rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #59636a;
}

.gr-sim-node-code {
  margin-top: 15px;
  font: 700 1.16rem/1 var(--font-mono);
  letter-spacing: -0.03em;
  color: var(--fg);
  white-space: nowrap;
}

.gr-sim-node-code em {
  font-style: normal;
  font-size: 0.68rem;
  letter-spacing: 0.02em;
  color: var(--fg-dim);
}

.gr-sim-node-cn {
  margin-top: 9px;
  font: 700 0.82rem/1.2 var(--font-body);
  color: var(--fg);
}

.gr-sim-node-desc {
  margin: 8px 0 0;
  font: 500 0.73rem/1.5 var(--font-body);
  color: var(--fg-dim);
}

.gr-sim-node-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 9px;
  font: 500 0.46rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #5e686e;
}

.gr-sim-node-foot i {
  width: 4px;
  height: 4px;
  background: #3e474d;
}

.gr-sim-node.on .gr-sim-node-foot i {
  background: var(--accent);
}

.gr-sim-arrow {
  position: relative;
  flex: 0 0 28px;
  display: flex;
  align-items: center;
}

.gr-sim-arrow i {
  position: relative;
  display: block;
  width: 100%;
  height: 1px;
  background: #39434a;
  transform-origin: left center;
}

.gr-sim-arrow i::after {
  content: '';
  position: absolute;
  right: -1px;
  top: -3px;
  border-left: 6px solid #5d6a72;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

.gr-sim.is-active .gr-sim-arrow {
  animation: gr-sim-arrow-in 0.3s ease-out both;
  animation-delay: calc(150ms + var(--i) * 110ms);
}

@keyframes gr-sim-arrow-in {
  from { opacity: 0; transform: scaleX(0.25); }
  to { opacity: 1; transform: none; }
}

/* ---------- closed loop ---------- */
.gr-sim-loop {
  display: grid;
  grid-template-columns: 208px 1fr;
  gap: 18px;
  margin-top: auto;
  padding: 12px 16px 10px;
  background: #0a0c0e;
  border: 1px solid var(--line);
}

.gr-sim-loop-copy {
  padding-right: 12px;
  border-right: 1px solid var(--line);
}

.gr-sim-loop-title {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
}

.gr-sim-loop-copy p {
  margin: 6px 0 0;
  font: 500 0.58rem/1.5 var(--font-mono);
  color: var(--fg-dim);
}

.gr-sim-loop-hint {
  display: block;
  margin-top: 8px;
  font: 500 0.45rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #525d64;
}

.gr-sim-loop-track {
  position: relative;
  height: 72px;
  min-width: 0;
}

.gr-sim-rail {
  position: absolute;
  background: #303a41;
  transition: background 0.25s ease;
}

.gr-sim-rail-top {
  left: 0;
  right: 0;
  top: 30px;
  height: 1px;
}

.gr-sim-rail-bottom {
  left: 0;
  right: 0;
  top: 67px;
  height: 1px;
}

.gr-sim-rail-left {
  left: 0;
  top: 30px;
  width: 1px;
  height: 38px;
}

.gr-sim-rail-right {
  right: 0;
  top: 30px;
  width: 1px;
  height: 38px;
}

.gr-sim-rail-top::after {
  content: '';
  position: absolute;
  right: -1px;
  top: -3px;
  border-left: 6px solid #56636b;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

.gr-sim-rail-bottom::after {
  content: '';
  position: absolute;
  left: -1px;
  top: -3px;
  border-right: 6px solid #56636b;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

.gr-sim-loop.on .gr-sim-rail {
  background: var(--accent);
}

.gr-sim-loop.on .gr-sim-rail-top::after {
  border-left-color: var(--accent);
}

.gr-sim-loop.on .gr-sim-rail-bottom::after {
  border-right-color: var(--accent);
}

.gr-sim-stop {
  position: absolute;
  top: 0;
  width: 96px;
  transform: translateX(-50%);
  text-align: center;
  background: #0a0c0e;
  padding: 0 4px 4px;
}

.gr-sim-stop b {
  display: block;
  font: 700 0.7rem/1.1 var(--font-body);
  color: var(--fg);
}

.gr-sim-stop em {
  display: block;
  margin-top: 3px;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #606b72;
}

.gr-sim-stop-dot {
  position: absolute;
  left: 50%;
  top: 28px;
  width: 7px;
  height: 7px;
  transform: translate(-50%, -50%);
  background: #0a0c0e;
  border: 1px solid #56636b;
}

.gr-sim-loop.on .gr-sim-stop-dot {
  background: var(--accent);
  border-color: var(--accent);
}

.gr-sim-loop-return {
  position: absolute;
  left: 50%;
  top: 58px;
  transform: translateX(-50%);
  padding: 0 8px;
  background: #0a0c0e;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #566169;
  white-space: nowrap;
}

.gr-sim.is-active .gr-sim-loop {
  animation: gr-sim-loop-in 0.45s ease-out 0.62s both;
}

@keyframes gr-sim-loop-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-sim.is-active .gr-sim-node,
  .gr-sim.is-active .gr-sim-arrow,
  .gr-sim.is-active .gr-sim-loop {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}

@media print {
  .gr-sim-node,
  .gr-sim-arrow,
  .gr-sim-loop {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
