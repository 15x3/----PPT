<template>
  <div class="gr-ik" :class="{ 'is-active': isActive }" :data-step="active">
    <header class="gr-ik-head">
      <div class="gr-ik-headl">
        <h2 class="gr-ik-title"><span class="gr-task-no">任务三</span> · IK值的编写<span class="gr-task-dot">.</span></h2>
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

        <div class="gr-ik-note">
          <div class="gr-col-cap">代码原理</div>
          <ul>
            <li>最多 8 轮，每轮先更新正运动学，取当前足端位置</li>
            <li>目标点减足端，得到三维误差 e</li>
            <li>求雅可比 J，按阻尼最小二乘解出增量 &Delta;q</li>
            <li>增量叠回关节角，误差小于容差即提前结束</li>
          </ul>
        </div>
      </section>

      <!-- the three steps: the point of the page -->
      <section class="gr-ik-steps" aria-label="三步迭代">
        <div class="gr-col-cap">重要变量</div>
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
.gr-ik-note {
  flex: none;
  margin-top: 12px;
  min-height: 0;
}
.gr-ik-note ul {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gr-ik-note li {
  position: relative;
  margin: 0;
  padding-left: 14px;
  font: 500 0.8rem/1.45 var(--font-body);
  color: var(--fg-dim);
}
.gr-ik-note li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.58em;
  width: 6px;
  height: 6px;
  background: var(--accent);
}

.gr-fig-photo {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0e1317;
}
.gr-fig-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  filter: brightness(1.55) contrast(1.06) saturate(1.05);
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
