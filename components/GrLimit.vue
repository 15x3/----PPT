<template>
  <div class="gr-limit" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-limit-head">
      <h2 class="gr-limit-title"><span class="gr-task-no">任务三</span> · 双层限幅<span class="gr-task-dot">.</span></h2>
      <p class="gr-limit-note"><b>两层保险</b>防数值发散 · 防物理越界</p>
    </header>

    <div class="gr-limit-cols">
      <article class="gr-lay" :class="{ cur: active === 0, past: active >= 1 }">
        <div class="gr-lay-top">
          <span class="gr-lay-no">LAYER 01</span>
          <span class="gr-lay-cn">第一层</span>
        </div>

        <div class="gr-lay-head">
          <h3 class="gr-lay-title">增量限幅</h3>
          <b class="gr-lay-num">&#948; = 0.15</b>
        </div>

        <div class="gr-lay-chip">np.clip(delta, -0.15, 0.15)</div>

        <svg class="gr-lay-svg" viewBox="0 0 380 96" role="img" aria-label="单步增量被夹在负 0.15 到正 0.15 之间">
          <line class="gr-track-line" x1="24" y1="34" x2="356" y2="34" />
          <rect class="gr-delta-band" x="152" y="24" width="76" height="20" />
          <line class="gr-delta-edge" x1="152" y1="17" x2="152" y2="55" />
          <line class="gr-delta-edge" x1="228" y1="17" x2="228" y2="55" />
          <line class="gr-delta-zero" x1="190" y1="27" x2="190" y2="41" />
          <text class="gr-svg-num" x="152" y="78" text-anchor="middle">-0.15</text>
          <text class="gr-svg-num gr-svg-zero" x="190" y="78" text-anchor="middle">0</text>
          <text class="gr-svg-num" x="228" y="78" text-anchor="middle">+0.15</text>

          <g transform="translate(190,0)">
            <g class="gr-delta-mark">
              <rect x="-1.5" y="18" width="3" height="32" />
              <rect x="-4.5" y="12" width="9" height="7" />
            </g>
          </g>
        </svg>

        <p class="gr-lay-p">限制单次迭代的关节增量，避免数值发散导致步态突变</p>
      </article>

      <article class="gr-lay" :class="{ cur: active === 1, past: active >= 2 }">
        <div class="gr-lay-top">
          <span class="gr-lay-no">LAYER 02</span>
          <span class="gr-lay-cn">第二层</span>
        </div>

        <div class="gr-lay-head">
          <h3 class="gr-lay-title">关节位置限幅</h3>
          <b class="gr-lay-num">&#177;2 rad &#8776; &#177;115&#176;</b>
        </div>

        <div class="gr-lay-chip">m.jnt_range[leg['joints']]</div>

        <svg class="gr-lay-svg" viewBox="0 0 380 96" role="img" aria-label="关节角在 0 到 180 度范围内，安全区间 0 到 115 度，超出部分被夹住">
          <defs>
            <pattern id="gr-limit-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#414c54" stroke-width="1" />
            </pattern>
          </defs>

          <rect class="gr-joint-track" x="24" y="24" width="332" height="20" />
          <rect class="gr-safe" x="24" y="24" width="212" height="20" />
          <rect class="gr-danger" x="236" y="24" width="120" height="20" />

          <line class="gr-limit-tick" x1="236" y1="15" x2="236" y2="55" />
          <text class="gr-svg-num gr-svg-hot" x="236" y="78" text-anchor="middle">115&#176;</text>
          <text class="gr-svg-num" x="24" y="78" text-anchor="middle">0&#176;</text>
          <text class="gr-svg-num" x="356" y="78" text-anchor="middle">180&#176;</text>

          <g transform="translate(24,0)">
            <g class="gr-needle">
              <line x1="0" y1="16" x2="0" y2="52" />
              <rect x="-4.5" y="10" width="9" height="6" />
            </g>
          </g>
        </svg>

        <p class="gr-lay-p">把关节角限制在物理上下界，保证每条腿不移位、不串位</p>
      </article>
    </div>

    <div class="gr-limit-bottom">
      <figure class="gr-ik-fig">
        <figcaption>IK原理展示</figcaption>
        <img src="/media/p32-1.png" alt="机器狗腿部实物">
      </figure>

      <div class="gr-limit-foot" :class="{ cur: active >= 2 }">
        <div class="gr-foot-row">
          <span class="gr-foot-k">遗留问题</span>
          <p class="gr-foot-q">平地稳定，但跨越障碍时通过性不足</p>
        </div>
        <div class="gr-foot-row">
          <span class="gr-foot-arrow" aria-hidden="true">&#8594;</span>
          <p class="gr-foot-to">交给二号队员的 PPO 强化学习</p>
        </div>
      </div>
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
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-limit-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.gr-limit-note {
  margin: 0 0 2px;
  font: 500 0.78rem/1.3 var(--font-mono);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-limit-note b {
  margin-right: 9px;
  font-weight: 700;
  color: var(--accent);
}

/* ---------- two layers ---------- */
.gr-limit-cols {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding: 12px 0 12px;
}
.gr-lay {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 12px 14px 12px;
  border: 1px solid var(--line);
  border-top: 2px solid var(--line);
  background: #171e22;
  opacity: 0.52;
  transition: opacity 0.24s ease, border-color 0.24s ease, background 0.24s ease;
}
.gr-lay.past { opacity: 0.8; border-top-color: #525e67; }
.gr-limit[data-active='2'] .gr-lay { opacity: 1; border-top-color: #525e67; }
.gr-lay.cur {
  opacity: 1;
  border-top-color: var(--accent);
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.07), transparent 46%);
}
.gr-lay-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.gr-lay-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-no { color: var(--accent); }
.gr-lay-cn {
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}
.gr-lay-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
}
.gr-lay-title {
  margin: 0;
  font: 700 1.5rem/1.05 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-lay.cur .gr-lay-title,
.gr-lay.past .gr-lay-title { color: var(--fg); }
.gr-lay-num {
  font: 700 1.12rem/1 var(--font-mono);
  letter-spacing: -0.01em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-lay-chip {
  align-self: flex-start;
  margin-top: 14px;
  padding: 6px 10px;
  background: #161b1f;
  border: 1px solid var(--line);
  border-left: 2px solid #455058;
  font: 500 0.7rem/1 var(--font-mono);
  letter-spacing: 0.01em;
  color: #cfd6da;
  white-space: nowrap;
}
.gr-lay.cur .gr-lay-chip {
  border-left-color: var(--accent);
  color: var(--fg);
}
.gr-lay-svg {
  display: block;
  width: 100%;
  max-height: 62px;
  height: auto;
  margin-top: 14px;
  overflow: visible;
}
.gr-lay-p {
  margin: 14px 0 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
}
.gr-lay.cur .gr-lay-p { color: var(--fg); }

/* ---------- svg ---------- */
.gr-svg-num {
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.02em;
  fill: #758189;
}
.gr-svg-zero { fill: #525e67; }
.gr-svg-hot { fill: var(--accent); }

.gr-track-line {
  stroke: #333d44;
  stroke-width: 1;
  stroke-dasharray: 2 4;
}
.gr-delta-band {
  fill: rgba(255, 90, 31, 0.12);
  stroke: rgba(255, 90, 31, 0.55);
  stroke-width: 1;
}
.gr-delta-edge {
  stroke: rgba(255, 90, 31, 0.6);
  stroke-width: 1;
}
.gr-delta-zero {
  stroke: #525e67;
  stroke-width: 1;
}
.gr-delta-mark rect {
  fill: #95a0a8;
  transition: fill 0.24s ease;
}
.gr-lay.cur .gr-delta-mark rect { fill: var(--accent); }

.gr-joint-track {
  fill: #171e22;
  stroke: #333d44;
  stroke-width: 1;
}
.gr-safe {
  fill: rgba(255, 90, 31, 0.3);
  stroke: rgba(255, 90, 31, 0.45);
  stroke-width: 1;
}
.gr-danger { fill: url(#gr-limit-hatch); }
.gr-limit-tick {
  stroke: rgba(255, 90, 31, 0.8);
  stroke-width: 1;
}
.gr-needle line {
  stroke: #cfd6da;
  stroke-width: 2;
}
.gr-needle rect { fill: #cfd6da; }
.gr-lay.cur .gr-needle line { stroke: var(--accent); }
.gr-lay.cur .gr-needle rect { fill: var(--accent); }

/* ---------- hand-off ---------- */
.gr-limit-bottom {
  flex: none;
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr);
  gap: 14px;
  height: 104px;
}

.gr-ik-fig {
  margin: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gr-ik-fig figcaption {
  flex: none;
  font: 700 0.8rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-ik-fig img {
  display: block;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  object-fit: cover;
  object-position: center 42%;
  border: 1px solid rgba(255, 255, 255, 0.08);
  filter: brightness(1.5) contrast(1.05) saturate(1.05);
}

.gr-foot-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.gr-limit-foot {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 9px;
  padding: 0 16px;
  height: 100%;
  border: 1px solid rgba(255, 90, 31, 0.4);
  background: rgba(255, 90, 31, 0.06);
  opacity: 0.5;
  transition: opacity 0.24s ease, border-color 0.24s ease;
}
.gr-limit-foot.cur {
  opacity: 1;
  border-color: rgba(255, 90, 31, 0.62);
}
.gr-foot-k {
  flex: none;
  padding: 5px 9px;
  background: var(--accent);
  color: #15171a;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.06em;
}
.gr-foot-q {
  margin: 0;
  font: 700 0.95rem/1.2 var(--font-display);
  color: var(--fg);
  white-space: nowrap;
}
.gr-foot-arrow {
  flex: none;
  font: 700 1rem/1 var(--font-mono);
  color: var(--accent);
}
.gr-foot-to {
  margin: 0;
  font: 500 0.9rem/1.2 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-limit-foot.cur .gr-foot-to { color: var(--fg); }

/* ---------- animations ---------- */
.gr-limit.is-active .gr-limit-head {
  animation: gr-limit-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-limit.is-active .gr-lay {
  animation: gr-limit-col-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-limit.is-active .gr-lay:nth-child(2) { animation-delay: 0.08s; }

.gr-limit.is-active .gr-delta-mark {
  animation: gr-delta-hit 1.25s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both;
}
.gr-limit.is-active .gr-needle {
  animation: gr-needle-hit 1.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.7s both;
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
  100% { transform: translateX(38px); }
}
@keyframes gr-needle-hit {
  0% { transform: translateX(0); }
  42% { transform: translateX(300px); }
  52% { transform: translateX(300px); }
  100% { transform: translateX(212px); }
}

@media print {
  .gr-limit-head,
  .gr-lay,
  .gr-limit-foot,
  .gr-delta-mark,
  .gr-needle {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-delta-mark { transform: translateX(38px) !important; }
  .gr-needle { transform: translateX(212px) !important; }
  .gr-lay { opacity: 0.9 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-limit.is-active .gr-limit-head,
  .gr-limit.is-active .gr-lay,
  .gr-limit.is-active .gr-delta-mark,
  .gr-limit.is-active .gr-needle {
    animation: none !important;
  }
}
</style>
