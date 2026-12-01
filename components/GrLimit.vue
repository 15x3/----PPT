<template>
  <div class="gr-limit" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-limit-head">
      <div>
        <div class="gr-eyebrow">TASK 03 / DOUBLE LIMIT</div>
        <h2 class="gr-limit-title">双层限幅 · 不移位不串位<span class="gr-dot">.</span></h2>
      </div>
    </header>

    <div class="gr-limit-cols">
      <section class="gr-lay gr-lay-l" :class="{ cur: active === 0, past: active >= 1 }">
        <div class="gr-lay-no">第一层 / LAYER 01</div>
        <h3 class="gr-lay-title">增量限幅</h3>
        <div class="gr-lay-code">
          <div class="gr-lay-chip">np.clip(delta, -0.15, 0.15)</div>
          <div class="gr-lay-sym">&#916;q &#8592; clip(&#916;q, &#8722;&#948;, &#948;)　&#948; = 0.15</div>
        </div>
        <div class="gr-lay-h">限制单次迭代的关节增量</div>
        <p class="gr-lay-p">避免数值发散导致步态突变</p>
      </section>

      <div class="gr-limit-div" aria-hidden="true" />

      <section class="gr-lay gr-lay-r" :class="{ cur: active === 1, past: active >= 2 }">
        <div class="gr-lay-no">第二层 / LAYER 02</div>
        <h3 class="gr-lay-title">关节位置限幅</h3>
        <div class="gr-lay-code">
          <div class="gr-lay-chip">m.jnt_range[leg['joints']]</div>
          <div class="gr-lay-sym">q &#8592; clip(q, q_min, q_max)</div>
        </div>
        <div class="gr-lay-h">限制关节角的物理上下界</div>
        <p class="gr-lay-p">保证每条腿不移位、不串位</p>
      </section>
    </div>

    <section class="gr-range" aria-label="关节角范围与双限幅">
      <div class="gr-range-head">
        <span class="gr-range-k">RANGE / 双限幅示意</span>
        <span class="gr-range-note">LIMIT ±2 rad ≈ ±115°　·　&#948; = 0.15</span>
      </div>

      <svg class="gr-range-svg" viewBox="0 0 868 96" role="img" aria-label="上行为单步增量限幅，下行为关节角 0 到 180 度范围，安全区间 0 到 115 度">
        <defs>
          <pattern id="gr-limit-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#39434a" stroke-width="1" />
          </pattern>
        </defs>

        <!-- row A: delta clip -->
        <g class="gr-row gr-row-a" :class="{ lit: active === 0, done: active > 0 }">
          <text class="gr-range-label" x="0" y="23">&#916;q / 单步增量</text>

          <line class="gr-track-line" x1="128" y1="19" x2="488" y2="19" />
          <rect class="gr-delta-band" x="261" y="11" width="108" height="16" />
          <line class="gr-delta-edge" x1="261" y1="8" x2="261" y2="30" />
          <line class="gr-delta-edge" x1="369" y1="8" x2="369" y2="30" />
          <line class="gr-delta-zero" x1="315" y1="13" x2="315" y2="25" />
          <text class="gr-range-mini" x="261" y="40" text-anchor="middle">-0.15</text>
          <text class="gr-range-mini" x="369" y="40" text-anchor="middle">+0.15</text>

          <g transform="translate(315,0)">
            <g class="gr-delta-mark" transform="translate(54,0)">
              <rect x="-1.5" y="7" width="3" height="24" />
              <rect x="-4" y="4" width="8" height="6" />
            </g>
          </g>
        </g>

        <!-- row B: joint clip -->
        <g class="gr-row gr-row-b" :class="{ lit: active === 1, done: active > 1 }">
          <text class="gr-range-label" x="0" y="71">q / 关节角</text>

          <rect class="gr-joint-track" x="128" y="60" width="700" height="18" />
          <rect class="gr-safe" x="128" y="60" width="447" height="18" />
          <rect class="gr-danger" x="575" y="60" width="253" height="18" />

          <line class="gr-tick" x1="128" y1="60" x2="128" y2="78" />
          <line class="gr-tick" x1="244.7" y1="60" x2="244.7" y2="78" />
          <line class="gr-tick" x1="361.3" y1="60" x2="361.3" y2="78" />
          <line class="gr-tick" x1="478" y1="60" x2="478" y2="78" />
          <line class="gr-tick" x1="594.7" y1="60" x2="594.7" y2="78" />
          <line class="gr-tick" x1="711.3" y1="60" x2="711.3" y2="78" />
          <line class="gr-tick" x1="828" y1="60" x2="828" y2="78" />

          <line class="gr-limit-tick" x1="575" y1="54" x2="575" y2="84" />
          <text class="gr-limit-tx" x="575" y="51" text-anchor="middle">115°</text>

          <text class="gr-range-mini" x="128" y="93" text-anchor="middle">0°</text>
          <text class="gr-range-mini" x="244.7" y="93" text-anchor="middle">30°</text>
          <text class="gr-range-mini" x="361.3" y="93" text-anchor="middle">60°</text>
          <text class="gr-range-mini" x="478" y="93" text-anchor="middle">90°</text>
          <text class="gr-range-mini" x="594.7" y="93" text-anchor="middle">120°</text>
          <text class="gr-range-mini" x="711.3" y="93" text-anchor="middle">150°</text>
          <text class="gr-range-mini" x="828" y="93" text-anchor="middle">180°</text>

          <g transform="translate(128,0)">
            <g class="gr-needle" transform="translate(447,0)">
              <line x1="0" y1="56" x2="0" y2="82" />
              <rect x="-4" y="53" width="8" height="5" />
            </g>
          </g>
        </g>
      </svg>

      <div class="gr-range-legend">
        <span class="gr-lg"><i class="gr-lg-safe" />安全区间 0°–115°</span>
        <span class="gr-lg"><i class="gr-lg-clip" />超出限位 / CLIPPED</span>
      </div>
    </section>

    <div class="gr-limit-foot" :class="{ cur: active === 2 }">
      <span class="gr-foot-k">容差 <b>1e-5</b> 提前终止循环 · <b>8</b> 次迭代内收敛</span>
      <span class="gr-foot-q">遗留问题：平地稳定，但跨越障碍时通过性不足 → 交给二号队员的 PPO 强化学习</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-limit {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  padding: 12px 56px;
  display: flex;
  flex-direction: column;
}

/* ---------- head ---------- */
.gr-limit-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-limit-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1;
  letter-spacing: -0.035em;
}
.gr-dot { color: var(--accent); }
.gr-limit-head-r {
  margin: 0 0 2px;
  font: 500 0.54rem/1.4 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- two columns, not cards ---------- */
.gr-limit-cols {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 28px;
  padding: 14px 0 12px;
}
.gr-limit-div {
  background: var(--line);
  width: 1px;
}
.gr-lay {
  position: relative;
  padding-top: 10px;
  border-top: 2px solid var(--line);
  opacity: 0.4;
  transition: opacity 0.24s ease, border-color 0.24s ease;
}
.gr-lay.past { opacity: 0.76; border-top-color: #4a555d; }
.gr-lay.cur { opacity: 1; border-top-color: var(--accent); }
.gr-lay-no {
  font: 700 0.54rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-no { color: var(--accent); }
.gr-lay-title {
  margin: 7px 0 9px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.34rem;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-title,
.gr-lay.past .gr-lay-title { color: var(--fg); }
.gr-lay-code {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gr-lay-chip {
  align-self: flex-start;
  padding: 6px 10px;
  background: #0a0c0e;
  border: 1px solid var(--line);
  border-left: 2px solid #3d474e;
  font: 500 0.62rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: #cfd6da;
  white-space: nowrap;
}
.gr-lay.cur .gr-lay-chip {
  border-left-color: var(--accent);
  color: var(--fg);
}
.gr-lay-sym {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-sym { color: rgba(255, 90, 31, 0.85); }
.gr-lay-h {
  margin-top: 11px;
  font: 600 0.74rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-h { color: var(--fg); }
.gr-lay-p {
  margin: 4px 0 0;
  font: 500 0.68rem/1.45 var(--font-body);
  color: #6c777e;
}

/* ---------- range ---------- */
.gr-range {
  padding-top: 9px;
  border-top: 1px solid var(--line);
}
.gr-range-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 4px;
}
.gr-range-k {
  font: 700 0.54rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}
.gr-range-note {
  font: 500 0.54rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.34);
}
.gr-range-svg {
  display: block;
  width: 100%;
  height: auto;
}

.gr-range-label {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.04em;
  fill: #6c777e;
  transition: fill 0.24s ease;
}
.gr-range-mini {
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.04em;
  fill: #5b666d;
}
.gr-track-line {
  stroke: #2a3238;
  stroke-width: 1;
  stroke-dasharray: 2 4;
}
.gr-delta-band {
  fill: rgba(255, 90, 31, 0.12);
  stroke: rgba(255, 90, 31, 0.55);
  stroke-width: 1;
}
.gr-delta-edge {
  stroke: rgba(255, 90, 31, 0.55);
  stroke-width: 1;
}
.gr-delta-zero {
  stroke: #4a555d;
  stroke-width: 1;
}
.gr-delta-mark rect {
  fill: #8b959c;
  transition: fill 0.24s ease;
}
.gr-row-a.lit .gr-delta-mark rect { fill: var(--accent); }
.gr-row-a.lit .gr-range-label { fill: var(--accent); }

.gr-joint-track {
  fill: #0b0e10;
  stroke: #2a3238;
  stroke-width: 1;
}
.gr-safe {
  fill: rgba(255, 90, 31, 0.3);
  stroke: rgba(255, 90, 31, 0.45);
  stroke-width: 1;
}
.gr-danger {
  fill: url(#gr-limit-hatch);
}
.gr-tick {
  stroke: #3a444c;
  stroke-width: 1;
}
.gr-limit-tick {
  stroke: rgba(255, 90, 31, 0.75);
  stroke-width: 1;
}
.gr-limit-tx {
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.04em;
  fill: var(--accent);
}
.gr-row-b .gr-range-label { transition: fill 0.24s ease; }
.gr-row-b.lit .gr-range-label { fill: var(--accent); }

.gr-needle line {
  stroke: #cfd6da;
  stroke-width: 2;
}
.gr-needle rect {
  fill: #cfd6da;
}
.gr-row-b.lit .gr-needle line { stroke: var(--accent); }
.gr-row-b.lit .gr-needle rect { fill: var(--accent); }
.gr-row.done { opacity: 0.72; }

/* ---------- footer ---------- */
.gr-limit-foot {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 500 0.56rem/1.4 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  transition: opacity 0.24s ease;
}
.gr-limit-foot.cur { color: var(--fg); }
.gr-limit-foot.cur .gr-foot-k { color: var(--accent); }
.gr-foot-k b {
  font-weight: 700;
  color: var(--fg);
}
.gr-foot-q {
  color: #7d878e;
  text-align: right;
  font-size: 1.12rem;
  line-height: 1.45;
}
.gr-limit-foot.cur .gr-foot-q {
  color: var(--fg);
  box-shadow: inset 0 -1px 0 rgba(255, 90, 31, 0.5);
}


/* ---------- range legend ---------- */
.gr-range-legend {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-top: 6px;
  font: 500 0.54rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
}
.gr-lg {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.gr-lg i {
  width: 14px;
  height: 8px;
  display: block;
}
.gr-lg-safe { background: rgba(255, 90, 31, 0.22); border: 1px solid rgba(255, 90, 31, 0.55); }
.gr-lg-clip {
  border: 1px solid #39434a;
  background-image: repeating-linear-gradient(45deg, #39434a 0 1px, transparent 1px 4px);
}
.gr-range-legend .gr-lg + .gr-lg { margin-left: 8px; }

/* ---------- animations ---------- */
.gr-limit.is-active .gr-limit-head {
  animation: gr-limit-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-limit.is-active .gr-lay {
  animation: gr-limit-col-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-limit.is-active .gr-lay-l { animation-delay: 0.14s; }
.gr-limit.is-active .gr-lay-r { animation-delay: 0.22s; }

.gr-limit.is-active .gr-delta-mark {
  animation: gr-delta-hit 1.25s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both;
}
.gr-limit.is-active .gr-needle {
  animation: gr-needle-hit 1.9s cubic-bezier(0.2, 0.8, 0.2, 1) 1.35s both;
}
.gr-limit.is-active .gr-limit-tick {
  animation: gr-tick-flash 1.9s steps(1) 1.35s both;
}

@keyframes gr-limit-head-in {
  from { opacity: 0; transform: translateY(-7px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-limit-col-in {
  from { transform: translateY(9px); }
  to { transform: none; }
}
@keyframes gr-delta-hit {
  0% { transform: translateX(0); }
  46% { transform: translateX(76px); }
  58% { transform: translateX(76px); }
  100% { transform: translateX(54px); }
}
@keyframes gr-needle-hit {
  0% { transform: translateX(0); }
  42% { transform: translateX(583px); }
  52% { transform: translateX(583px); }
  100% { transform: translateX(447px); }
}
@keyframes gr-tick-flash {
  0%, 40% { stroke: rgba(255, 90, 31, 0.75); stroke-width: 1; }
  44%, 58% { stroke: var(--accent); stroke-width: 2.5; }
  100% { stroke: rgba(255, 90, 31, 0.75); stroke-width: 1; }
}

@media print {
  .gr-limit-head,
  .gr-lay,
  .gr-delta-mark,
  .gr-needle,
  .gr-limit-tick {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-delta-mark { transform: translate(54px, 0) !important; }
  .gr-needle { transform: translate(447px, 0) !important; }
  .gr-lay { opacity: 0.9 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-limit-head,
  .gr-lay,
  .gr-delta-mark,
  .gr-needle,
  .gr-limit-tick {
    animation: none !important;
  }
}
</style>
