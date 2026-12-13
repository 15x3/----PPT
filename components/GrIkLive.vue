<template>
  <div class="gil" :class="{ 'is-active': isActive }">
    <header class="gil-head">
      <h2 class="gil-title"><span class="gil-no">任务三</span> · IK值的编写<span class="gil-dot">.</span></h2>
      <p class="gil-note"><b>数值迭代</b>误差 → 雅可比 → 增量，一轮轮逼近目标点</p>
    </header>

    <div class="gil-body">
      <figure class="gil-photo">
        <img src="/media/p23-dog.png" alt="机器狗实机">
        <figcaption>机器狗前腿目标位姿</figcaption>
      </figure>

      <section class="gil-live">
        <div class="gil-cap">IK值的动态原理</div>
        <svg class="gil-svg" viewBox="0 0 380 250" role="img" aria-label="两连杆腿部按阻尼最小二乘迭代逼近目标点">
          <defs>
            <marker id="gil-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill="#ff5a1f" />
            </marker>
          </defs>

          <!-- ground -->
          <line class="gil-ground" x1="20" y1="232" x2="360" y2="232" />

          <!-- target -->
          <g class="gil-target">
            <circle :cx="target.x" :cy="target.y" r="9" />
            <line :x1="target.x - 15" :y1="target.y" :x2="target.x + 15" :y2="target.y" />
            <line :x1="target.x" :y1="target.y - 15" :x2="target.x" :y2="target.y + 15" />
          </g>

          <!-- error -->
          <line
            class="gil-err"
            :x1="foot.x" :y1="foot.y"
            :x2="target.x" :y2="target.y"
            marker-end="url(#gil-arrow)"
          />
          <text class="gil-tx" :x="(foot.x + target.x) / 2" :y="(foot.y + target.y) / 2 - 8">e = {{ errPx }}</text>

          <!-- leg -->
          <line class="gil-thigh" :x1="hip.x" :y1="hip.y" :x2="knee.x" :y2="knee.y" />
          <line class="gil-shin" :x1="knee.x" :y1="knee.y" :x2="foot.x" :y2="foot.y" />
          <circle class="gil-joint" :cx="hip.x" :cy="hip.y" r="5" />
          <circle class="gil-joint" :cx="knee.x" :cy="knee.y" r="4.5" />
          <circle class="gil-foot" :cx="foot.x" :cy="foot.y" r="5" />

          <!-- delta chip -->
          <text class="gil-tx gil-tx-d" :x="knee.x + 10" :y="knee.y - 10">&#916;q {{ dqTxt }}</text>
          <text class="gil-tx gil-tx-dim" x="20" y="24">迭代 {{ iters }} / 8</text>
          <text class="gil-tx gil-tx-limit" x="360" y="24" text-anchor="end">
            单步限幅 ±{{ DQ_MAX.toFixed(2) }} rad{{ clamped ? '（已限幅）' : '' }}
          </text>
        </svg>

        <div class="gil-stats">
          <div class="gil-stat">
            <span>误差 e</span>
            <b>{{ errPx }}</b>
            <em>px</em>
          </div>
          <div class="gil-stat">
            <span>关节增量 Δq</span>
            <b>{{ dqTxt }}</b>
            <em>rad</em>
          </div>
          <div class="gil-stat">
            <span>迭代次数</span>
            <b>{{ iters }}</b>
            <em>轮</em>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const L1 = 105
const L2 = 105
const hip = { x: 70, y: 62 }

const q = reactive({ a1: 0.42, a2: 1.05 })
const target = reactive({ x: 300, y: 196 })
const iters = ref(0)
const dq = ref(0)
const clamped = ref(false)
const DQ_MAX = 0.15

const pose = computed(() => {
  const kx = hip.x + L1 * Math.cos(q.a1)
  const ky = hip.y + L1 * Math.sin(q.a1)
  const fx = kx + L2 * Math.cos(q.a1 + q.a2)
  const fy = ky + L2 * Math.sin(q.a1 + q.a2)
  return { knee: { x: kx, y: ky }, foot: { x: fx, y: fy } }
})
const knee = computed(() => pose.value.knee)
const foot = computed(() => pose.value.foot)

const errPx = computed(() => {
  const dx = target.x - foot.value.x
  const dy = target.y - foot.value.y
  return Math.round(Math.hypot(dx, dy))
})
const dqTxt = computed(() => dq.value.toFixed(3))

let timer: number | undefined
let resting = false

function newTarget() {
  // always inside the reachable ring (L1 + L2 = 210)
  const ang = 0.35 + Math.random() * 0.85
  const rad = 128 + Math.random() * 52
  target.x = Math.round(hip.x + Math.cos(ang) * rad)
  target.y = Math.round(hip.y + Math.sin(ang) * rad)
}

function reset() {
  q.a1 = 0.2 + Math.random() * 0.4
  q.a2 = 0.9 + Math.random() * 0.5
  iters.value = 0
  dq.value = 0
  clamped.value = false
  newTarget()
}

function step() {
  const { knee: k, foot: f } = pose.value
  const ex = target.x - f.x
  const ey = target.y - f.y
  if (iters.value >= 8) {
    if (!resting) {
      resting = true
      window.setTimeout(() => { resting = false; reset() }, 1100)
    }
    return
  }

  const s1 = Math.sin(q.a1)
  const c1 = Math.cos(q.a1)
  const s12 = Math.sin(q.a1 + q.a2)
  const c12 = Math.cos(q.a1 + q.a2)

  // Jacobian of the foot position wrt (a1, a2)
  const j11 = -L1 * s1 - L2 * s12
  const j12 = -L2 * s12
  const j21 = L1 * c1 + L2 * c12
  const j22 = L2 * c12

  // damped least squares: dq = J^T (J J^T + lambda I)^-1 e
  const lam = 14
  const a = j11 * j11 + j12 * j12 + lam
  const b = j11 * j21 + j12 * j22
  const d = j21 * j21 + j22 * j22 + lam
  const det = a * d - b * b
  if (Math.abs(det) < 1e-6) return

  const ux = (d * ex - b * ey) / det
  const uy = (a * ey - b * ex) / det

  const g1 = (j11 * ux + j21 * uy) * 0.45
  const g2 = (j12 * ux + j22 * uy) * 0.45

  const a1 = Math.max(-DQ_MAX, Math.min(DQ_MAX, g1))
  const a2 = Math.max(-DQ_MAX, Math.min(DQ_MAX, g2))
  clamped.value = Math.abs(g1) > DQ_MAX + 1e-6 || Math.abs(g2) > DQ_MAX + 1e-6

  q.a1 += a1
  q.a2 += a2
  dq.value = Math.hypot(a1, a2)
  iters.value += 1
}

onMounted(() => {
  reset()
  timer = window.setInterval(() => { if (isActive.value) step() }, 160)
})

onBeforeUnmount(() => { if (timer) window.clearInterval(timer) })
</script>

<style scoped>
.gil {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 14px;
  box-sizing: border-box;
}

.gil-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gil-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
  white-space: nowrap;
}
.gil-no, .gil-dot { color: var(--accent); }
.gil-note {
  margin: 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gil-note b { color: var(--fg); margin-right: 8px; }

.gil-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 22px;
  padding-top: 10px;
}

/* ---------- photo ---------- */
.gil-photo {
  position: relative;
  margin: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}
.gil-photo::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 48%;
  width: 92%;
  height: 82%;
  transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(255, 90, 31, 0.24), rgba(255, 90, 31, 0.05) 60%, transparent 80%);
  pointer-events: none;
}
.gil-photo img {
  position: relative;
  display: block;
  width: 100%;
  max-height: 100%;
  object-fit: contain;
  filter: brightness(1.5) contrast(1.05) saturate(1.05) drop-shadow(0 18px 24px rgba(0, 0, 0, 0.55));
}
.gil-photo figcaption {
  position: relative;
  margin-top: 8px;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  text-align: center;
}

/* ---------- live demo ---------- */
.gil-live {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.gil-cap {
  flex: none;
  margin-bottom: 6px;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gil-svg {
  display: block;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;
  overflow: visible;
}

.gil-ground {
  stroke: #2d353b;
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
.gil-target circle {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.4;
}
.gil-target line {
  stroke: var(--accent);
  stroke-opacity: 0.7;
  stroke-width: 1.2;
}
.gil-err {
  stroke: #ff8a5c;
  stroke-width: 1.4;
  stroke-dasharray: 5 4;
}
.gil-thigh,
.gil-shin {
  stroke: #eef1f2;
  stroke-width: 3.2;
  stroke-linecap: round;
}
.gil-shin { stroke: #cfd6da; }
.gil-joint {
  fill: #12171a;
  stroke: var(--accent);
  stroke-width: 2;
}
.gil-foot {
  fill: var(--accent);
}
.gil-tx {
  font-family: var(--font-mono);
  font-size: 12.5px;
  fill: #ffb394;
}
.gil-tx-d { fill: #9aa5ac; }
.gil-tx-dim { fill: #6f7b82; }
.gil-tx-limit { fill: #ff8a5c; }

/* ---------- stats ---------- */
.gil-stats {
  flex: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 8px;
}
.gil-stat {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  background: #161c21;
}
.gil-stat span {
  font: 500 0.8rem/1.2 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gil-stat b {
  margin-left: auto;
  font: 700 1rem/1.1 var(--font-display);
  color: var(--fg);
  font-variant-numeric: tabular-nums;
}
.gil-stat em {
  font: 500 0.8rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}
</style>
