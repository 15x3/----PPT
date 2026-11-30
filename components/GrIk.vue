<template>
  <div class="gr-ik" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-ik-head">
      <div>
        <div class="gr-eyebrow">TASK 03 / INVERSE KINEMATICS</div>
        <h2 class="gr-ik-title">数值迭代求解逆运动学<span class="gr-dot">.</span></h2>
      </div>
      <p class="gr-ik-head-r">不推导解析公式，用雅可比矩阵<br>把足端误差反推成关节弧度</p>
    </header>

    <div class="gr-ik-code">
      <GrCode :code="lines" file="ik_solver.py" meta="TASK 03 · IK / CORE LOOP" />
    </div>

    <div class="gr-ik-bottom">
      <GrFormula
        :active="active"
        title="雅可比反解"
        :total="total"
        :terms="terms"
      />

      <figure class="gr-ik-figure">
        <figcaption class="gr-fig-cap">FIG. 03 / 足端目标 → 关节增量</figcaption>
        <svg class="gr-fig-svg" viewBox="0 0 426 189" role="img" aria-label="足端目标点、误差向量 e，经雅可比映射为关节增量 delta q">
          <defs>
            <marker id="gr-ik-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#ff5a1f" />
            </marker>
          </defs>

          <!-- leg -->
          <g class="gr-fig-leg">
            <line x1="72" y1="34" x2="52" y2="92" />
            <line x1="52" y1="92" x2="92" y2="152" />
            <rect x="66" y="26" width="12" height="8" />
            <line x1="82" y1="155" x2="104" y2="155" />
          </g>

          <!-- target -->
          <g class="gr-fig-target" :class="{ lit: active === 0 }">
            <circle cx="330" cy="52" r="7" />
            <line x1="330" y1="38" x2="330" y2="66" />
            <line x1="316" y1="52" x2="344" y2="52" />
            <text class="gr-fig-tx" x="346" y="49">p*</text>
            <text class="gr-fig-tx gr-fig-mini" x="330" y="30">TARGET</text>
          </g>

          <!-- error vector -->
          <g class="gr-fig-err" :class="{ lit: active >= 1 }">
            <line
              x1="98"
              y1="148"
              x2="318"
              y2="60"
              pathLength="1"
              marker-end="url(#gr-ik-arrow)"
            />
            <text class="gr-fig-tx gr-fig-e" x="188" y="88">e</text>
            <text class="gr-fig-tx gr-fig-mini" x="188" y="100">err = target - site</text>
          </g>

          <!-- jacobian mapping back to the joint -->
          <g class="gr-fig-jac" :class="{ lit: active === 2 }">
            <path d="M330 78 C 296 148, 150 178, 64 112" fill="none" stroke-dasharray="4 4" marker-end="url(#gr-ik-arrow)" />
            <text class="gr-fig-tx gr-fig-mini" x="150" y="182">J&#7488;(JJ&#7488;+&#949;I)&#8315;&#185;</text>
          </g>

          <!-- joint delta -->
          <g class="gr-fig-dq" :class="{ lit: active === 2 }">
            <path d="M58.5 73.1 A20 20 0 0 1 63.1 108.6" fill="none" />
            <text class="gr-fig-tx gr-fig-dq-t" x="72" y="98">&#916;q</text>
          </g>

          <text class="gr-fig-tx gr-fig-mini" x="60" y="170">p_site</text>
        </svg>
      </figure>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const lines = [
  { code: 'for _ in range(8):', note: '' },
  { code: 'mujoco.mj_forward(m, d)', note: '' },
  { code: "err = target - d.site_xpos[leg['site']]", note: '误差 e' },
  { code: "jac = mujoco.mj_jacSite(m, d, jac, None, leg['site'])", note: '雅可比 J' },
  { code: 'delta = j.T @ solve(j @ j.T + eye(3) * 1e-6, err)', note: '增量 Δq' },
]

const total = '\\Delta q = J^{\\top}(JJ^{\\top}+\\varepsilon I)^{-1}\\,e'

const terms = [
  { tex: 'e = p_{\\mathrm{target}} - p_{\\mathrm{site}}', label: '给定目标 / 步态程序告诉足端下一步去哪里' },
  { tex: 'J = \\partial p_{\\mathrm{site}} / \\partial q', label: '求误差与雅可比 / mj_jacSite 取足端位置雅可比' },
  { tex: 'J^{\\top}(JJ^{\\top}+\\varepsilon I)^{-1}\\,e', label: '反推关节量 / 三维误差反推两个关节弧度' },
]
</script>

<style scoped>
.gr-ik {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  padding: 12px 56px;
  display: flex;
  flex-direction: column;
}

/* ---------- head ---------- */
.gr-ik-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gr-ik-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1;
  letter-spacing: -0.035em;
}
.gr-dot { color: var(--accent); }
.gr-ik-head-r {
  margin: 0 0 2px;
  text-align: right;
  font: 500 0.58rem/1.55 var(--font-mono);
  letter-spacing: 0.03em;
  color: var(--fg-dim);
}

/* ---------- code strip ---------- */
.gr-ik-code {
  margin-top: 7px;
}

/* tighter term rhythm so the three steps sit inside the body */
.gr-ik :deep(.gr-term) {
  gap: 5px;
  padding: 5px 8px;
}

/* ---------- bottom: formula + vector figure ---------- */
.gr-ik-bottom {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 24px;
  padding-top: 6px;
}

.gr-ik-figure {
  position: relative;
  margin: 0;
  min-width: 0;
  border-left: 1px solid var(--line);
  padding-left: 20px;
  display: flex;
  flex-direction: column;
}
.gr-fig-cap {
  font: 700 0.5rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
  margin-bottom: 4px;
}
.gr-fig-svg {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 0;
  overflow: visible;
}

.gr-fig-leg line {
  stroke: #8b959c;
  stroke-width: 2;
  stroke-linecap: butt;
}
.gr-fig-leg rect {
  fill: none;
  stroke: #8b959c;
  stroke-width: 1;
}

.gr-fig-tx {
  font-family: var(--font-mono);
  font-size: 10.5px;
  fill: #77828a;
  transition: fill 0.22s ease;
}
.gr-fig-mini { font-size: 9px; letter-spacing: 0.04em; }
.gr-fig-e { font-style: italic; font-size: 12.5px; }

.gr-fig-target circle,
.gr-fig-target line {
  stroke: #cfd6da;
  stroke-width: 1;
  fill: none;
  opacity: 0.55;
  transition: stroke 0.22s ease, opacity 0.22s ease;
}
.gr-fig-target.lit circle,
.gr-fig-target.lit line {
  stroke: var(--accent);
  opacity: 1;
}
.gr-fig-target.lit .gr-fig-tx { fill: var(--accent); }

.gr-fig-err line {
  stroke: var(--accent);
  stroke-width: 1.5;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  opacity: 0.4;
  transition: opacity 0.22s ease;
}
.gr-fig-err.lit line { opacity: 1; }
.gr-fig-err.lit .gr-fig-e,
.gr-fig-err.lit .gr-fig-mini { fill: var(--accent); }

.gr-fig-jac path {
  stroke: var(--accent);
  stroke-width: 1;
  opacity: 0.38;
  transition: opacity 0.22s ease;
}
.gr-fig-jac.lit path {
  opacity: 1;
}
.gr-fig-jac.lit .gr-fig-mini { fill: rgba(255, 90, 31, 0.75); }

.gr-fig-dq path {
  stroke: #8b959c;
  stroke-width: 1.4;
  opacity: 0.45;
  transition: stroke 0.22s ease, opacity 0.22s ease;
}
.gr-fig-dq.lit path {
  stroke: var(--accent);
  opacity: 1;
}
.gr-fig-dq-t {
  font-size: 10px;
}
.gr-fig-dq.lit .gr-fig-dq-t { fill: var(--accent); }

/* ---------- entrance ---------- */
.gr-ik.is-active .gr-ik-head {
  animation: gr-ik-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-ik.is-active .gr-fig-err line {
  animation: gr-ik-draw 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.55s both;
}
.gr-ik.is-active .gr-ik-bottom {
  animation: gr-ik-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) 0.18s both;
}
@keyframes gr-ik-head-in {
  from { opacity: 0; transform: translateY(-7px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-ik-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes gr-ik-rise {
  from { transform: translateY(10px); }
  to { transform: none; }
}

@media print {
  .gr-ik-head,
  .gr-ik-bottom,
  .gr-fig-err line {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    stroke-dashoffset: 0 !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-ik-head,
  .gr-ik-bottom,
  .gr-fig-err line {
    animation: none !important;
  }
}
</style>
