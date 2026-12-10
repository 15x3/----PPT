<template>
  <div class="gr-ik" :class="{ 'is-active': isActive }" :data-step="active">
    <header class="gr-ik-head">
      <div class="gr-ik-headl">
        <p class="gr-ik-kick"><i aria-hidden="true" />IK值的编写</p>
        <h2 class="gr-ik-title"><span class="gr-task-no">任务三</span> · 数值迭代求逆解<span class="gr-task-dot">.</span></h2>
      </div>
      <p class="gr-ik-why"><b>非线性 · 多解</b>不走解析公式，用数值迭代</p>
    </header>

    <div class="gr-ik-body">
      <!-- code + vector figure: the evidence -->
      <section class="gr-ik-main" aria-label="IK 迭代求解代码与示意">
        <div class="gr-col-cap">关键代码</div>
        <div class="gr-ik-code">
          <GrCode :code="lines" file="ik_solver.py" meta="TASK 03 · IK / CORE LOOP" />
        </div>

        <figure class="gr-ik-figure">
          <figcaption class="gr-fig-cap">IK原理展示</figcaption>
          <svg class="gr-fig-svg" viewBox="0 0 604 152" role="img" aria-label="足端目标点、误差向量 e，经阻尼雅可比映射为关节增量 delta q">
            <defs>
              <marker id="gr-ik-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#ff5a1f" />
              </marker>
            </defs>

            <!-- leg -->
            <g class="gr-fig-leg">
              <rect x="100" y="10" width="18" height="10" />
              <line x1="109" y1="20" x2="86" y2="62" />
              <g class="gr-fig-shank">
                <line x1="86" y1="62" x2="120" y2="114" />
                <line x1="106" y1="119" x2="134" y2="119" />
              </g>
            </g>
            <circle class="gr-fig-knee" cx="86" cy="62" r="6" />
            <text class="gr-fig-tx gr-fig-mini" x="128" y="143">p_site</text>

            <!-- joint delta -->
            <g class="gr-fig-dq" :class="{ lit: active >= 2 }">
              <path d="M100.7 51.7 A18 18 0 0 1 100.7 72.3" fill="none" />
              <text class="gr-fig-tx gr-fig-dq-t" x="112" y="66">&#916;q</text>
            </g>

            <!-- target -->
            <g class="gr-fig-target lit">
              <circle cx="500" cy="38" r="7" />
              <line x1="500" y1="24" x2="500" y2="52" />
              <line x1="486" y1="38" x2="514" y2="38" />
              <text class="gr-fig-tx gr-fig-mini" x="500" y="18" text-anchor="middle">TARGET</text>
              <text class="gr-fig-tx" x="514" y="34">p*</text>
            </g>

            <!-- error vector -->
            <g class="gr-fig-err lit">
              <line x1="124" y1="110" x2="491" y2="42" pathLength="1" marker-end="url(#gr-ik-arrow)" />
              <text class="gr-fig-tx gr-fig-e" x="300" y="64">e</text>
            </g>

            <!-- damped jacobian mapping back to the joint -->
            <g class="gr-fig-jac" :class="{ lit: active >= 1 }">
              <path d="M494 52 C 440 128, 240 150, 98 96" fill="none" stroke-dasharray="4 4" marker-end="url(#gr-ik-arrow)" />
              <text class="gr-fig-tx gr-fig-mini" x="330" y="147" text-anchor="middle">J&#7488;(JJ&#7488;+&#949;I)&#8315;&#185;</text>
            </g>
          </svg>
        </figure>
      </section>

      <!-- the three steps: the point of the page -->
      <section class="gr-ik-steps" aria-label="三步迭代">
        <article
          v-for="(s, i) in steps"
          :key="s.no"
          class="gr-step"
          :class="{ on: active >= i, cur: active === i }"
        >
          <div class="gr-step-top">
            <span class="gr-step-no">{{ s.no }}</span>
            <b class="gr-step-name">{{ s.cn }}</b>
            <em class="gr-step-en">{{ s.en }}</em>
          </div>
          <div class="gr-step-tex" v-html="tex(s.m)" />
          <p class="gr-step-v">{{ s.v }}</p>
        </article>

        <div class="gr-ik-result" :class="{ on: active >= 2 }">
          <b>8</b>
          <div class="gr-ik-result-tx">
            <strong>次迭代内收敛</strong>
            <span>误差小于容差即提前终止</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
import katex from 'katex'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const tex = (s: string) => katex.renderToString(s, { throwOnError: false, displayMode: false })

const lines = [
  { code: 'for _ in range(8):', note: '' },
  { code: 'mujoco.mj_forward(m, d)', note: '' },
  { code: "err = target - d.site_xpos[leg['site']]", note: '' },
  { code: "jac = mujoco.mj_jacSite(m, d, jac, None, leg['site'])", note: '' },
  { code: 'delta = j.T @ solve(j @ j.T + eye(3) * 1e-6, err)', note: '' },
]

const steps = [
  {
    no: '01',
    cn: '误差 e',
    en: 'ERROR',
    m: 'e = p^{*} - p_{\\mathrm{site}}',
    v: '目标点减当前足端，得到三维误差',
  },
  {
    no: '02',
    cn: '雅可比 J',
    en: 'JACOBIAN',
    m: 'J = \\partial p_{\\mathrm{site}} / \\partial q',
    v: '足端位置对关节角的偏导',
  },
  {
    no: '03',
    cn: '增量 Δq',
    en: 'DELTA',
    m: '\\Delta q = J^{\\top}(JJ^{\\top}+\\varepsilon I)^{-1} e',
    v: '阻尼最小二乘，反推关节弧度',
  },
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
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-ik-headl {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.gr-ik-kick {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gr-ik-kick i {
  width: 18px;
  height: 2px;
  background: var(--accent);
}
.gr-ik-title {
  margin: 0;
  font: 700 1.58rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.gr-ik-why {
  margin: 0 0 2px;
  font: 500 0.78rem/1.3 var(--font-mono);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-ik-why b {
  margin-right: 9px;
  font-weight: 700;
  color: var(--accent);
}

/* ---------- body ---------- */
.gr-ik-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 500px) minmax(0, 1fr);
  gap: 18px;
  padding-top: 10px;
}

/* ---------- left: code + figure ---------- */
.gr-ik-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  gap: 10px;
}
.gr-ik-code { min-width: 0; }
.gr-ik-code :deep(.gr-ide-bar) {
  padding: 6px 12px;
  font-size: 0.65rem;
}
.gr-ik-code :deep(.gr-ide-body) {
  padding: 10px 12px;
  font-size: 0.66rem;
  line-height: 1.75;
}
.gr-ik-code :deep(.gr-code-line) {
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 8px;
}
.gr-col-cap {
  margin: 0 0 5px;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-ik-code :deep(.gr-code-note) { display: none; }

.gr-ik-figure {
  margin: 0;
  min-width: 0;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
}
.gr-fig-cap {
  margin: 0 0 4px;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-fig-svg {
  display: block;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  max-height: 160px;
  overflow: visible;
}

.gr-fig-leg line {
  stroke: #95a0a8;
  stroke-width: 2;
  stroke-linecap: butt;
}
.gr-fig-leg rect {
  fill: none;
  stroke: #95a0a8;
  stroke-width: 1;
}
.gr-fig-knee {
  fill: #12171a;
  stroke: #95a0a8;
  stroke-width: 1.6;
}

.gr-fig-tx {
  font-family: var(--font-mono);
  font-size: 15px;
  fill: #818c95;
  transition: fill 0.22s ease;
}
.gr-fig-mini { font-size: 14.8px; letter-spacing: 0.02em; }
.gr-fig-e { font-style: italic; font-size: 17px; }

.gr-fig-target circle,
.gr-fig-target line {
  stroke: #cfd6da;
  stroke-width: 1;
  fill: none;
  opacity: 0.55;
  transition: stroke 0.22s ease, opacity 0.22s ease;
}
.gr-fig-target .gr-fig-tx { fill: #95a0a8; }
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
  opacity: 0.32;
  transition: opacity 0.22s ease;
}
.gr-fig-err.lit line { opacity: 1; }
.gr-fig-err.lit .gr-fig-e { fill: var(--accent); }

.gr-fig-jac path {
  stroke: var(--accent);
  stroke-width: 1;
  opacity: 0.32;
  transition: opacity 0.22s ease;
}
.gr-fig-jac.lit path { opacity: 1; }
.gr-fig-jac.lit .gr-fig-mini { fill: rgba(255, 90, 31, 0.75); }

.gr-fig-dq path {
  stroke: #95a0a8;
  stroke-width: 1.4;
  opacity: 0.45;
  transition: stroke 0.22s ease;
}
.gr-fig-dq.lit path {
  stroke: var(--accent);
  opacity: 1;
}
.gr-fig-dq-t { font-size: 15px; }
.gr-fig-dq.lit .gr-fig-dq-t { fill: var(--accent); }

/* ---------- right: three steps + result ---------- */
.gr-ik-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  min-height: 0;
}
.gr-step {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 6px 12px 7px 14px;
  border: 1px solid var(--line);
  border-left: 2px solid var(--line);
  background: #171e22;
  opacity: 0.55;
  transition: opacity 0.24s ease, border-color 0.24s ease, background 0.24s ease;
}
.gr-step.on { opacity: 0.84; }
.gr-ik[data-step='2'] .gr-step { opacity: 1; }
.gr-step.cur {
  opacity: 1;
  border-left-color: var(--accent);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.12), rgba(255, 90, 31, 0.02) 70%, transparent);
}
.gr-step-top {
  display: flex;
  align-items: baseline;
  gap: 9px;
  min-width: 0;
}
.gr-step-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-step-name {
  font: 700 0.94rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-step-en {
  margin-left: auto;
  font: 600 0.66rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-step-tex {
  font-size: 0.95rem;
  line-height: 1.1;
  color: rgba(255, 255, 255, 0.55);
  white-space: nowrap;
  overflow: hidden;
}
.gr-step-tex :deep(.katex) { font-size: 1em; color: inherit; }
.gr-step.cur .gr-step-tex { color: rgba(255, 255, 255, 0.88); }
.gr-step-v {
  margin: 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gr-step.cur .gr-step-v { color: var(--fg); }

.gr-ik-result {
  flex: 0 0 54px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 14px;
  border: 1px solid rgba(255, 90, 31, 0.42);
  background: rgba(255, 90, 31, 0.07);
  opacity: 0.45;
  transition: opacity 0.24s ease;
}
.gr-ik-result.on { opacity: 1; }
.gr-ik-result b {
  font: 700 2.05rem/1.15 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--accent);
}
.gr-ik-result-tx strong {
  display: block;
  font: 700 0.92rem/1.2 var(--font-display);
  color: var(--fg);
}
.gr-ik-result-tx span {
  display: block;
  margin-top: 3px;
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- code highlight per step (cumulative) ---------- */
.gr-ik[data-step='0'] :deep(.gr-code-line:nth-child(-n + 3)),
.gr-ik[data-step='1'] :deep(.gr-code-line:nth-child(-n + 4)),
.gr-ik[data-step='2'] :deep(.gr-code-line:nth-child(-n + 5)) {
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.07), transparent 80%);
}
.gr-ik[data-step='0'] :deep(.gr-code-line:nth-child(3)),
.gr-ik[data-step='1'] :deep(.gr-code-line:nth-child(4)),
.gr-ik[data-step='2'] :deep(.gr-code-line:nth-child(5)) {
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.18), rgba(255, 90, 31, 0.02) 76%, transparent);
  box-shadow: inset 2px 0 0 var(--accent);
}

/* ---------- entrance ---------- */
.gr-ik.is-active .gr-ik-head {
  animation: gr-ik-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-ik.is-active .gr-ik-main {
  animation: gr-ik-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) 0.12s both;
}
.gr-ik.is-active .gr-fig-err line {
  animation: gr-ik-draw 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.55s both;
}
.gr-ik.is-active .gr-step {
  animation: gr-ik-slide 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-ik.is-active .gr-step:nth-child(2) { animation-delay: 0.2s; }
.gr-ik.is-active .gr-step:nth-child(3) { animation-delay: 0.28s; }
.gr-ik.is-active .gr-ik-result { animation: gr-ik-slide 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.36s both; }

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
@keyframes gr-ik-slide {
  from { opacity: 0; transform: translateX(12px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .gr-ik-head,
  .gr-ik-main,
  .gr-step,
  .gr-ik-result,
  .gr-fig-err line {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    stroke-dashoffset: 0 !important;
  }
  .gr-step { opacity: 0.9 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-ik.is-active .gr-ik-head,
  .gr-ik.is-active .gr-ik-main,
  .gr-ik.is-active .gr-step,
  .gr-ik.is-active .gr-ik-result,
  .gr-ik.is-active .gr-fig-err line {
    animation: none !important;
  }
}
</style>
