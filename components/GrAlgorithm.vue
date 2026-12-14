<template>
  <div class="gr-algo" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="ga-head">
      <h2 class="ga-title"><span class="gr-task-no">任务四</span> · PPO 奖励塑形<span class="gr-task-dot">.</span></h2>
    </header>

    <div class="ga-main">
      <section class="ga-code" aria-label="奖励函数代码">
        <div class="ga-code-bar">
          <i /><i /><i />
          <span class="ga-file">reward_shaping.py</span>
          <span class="ga-meta">PPO / TASK 04</span>
        </div>

        <div class="ga-code-body">
          <div
            v-for="(l, i) in code"
            :key="i"
            class="ga-line"
            :class="{ lit: l.term !== null && active === l.term }"
          >
            <span class="ga-line-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="ga-line-code">{{ l.code }}</span>
            <span class="ga-line-note">{{ l.note }}</span>
          </div>
        </div>

        <div class="ga-code-foot">
          <span>14 LINES</span>
          <span>RETURN r * dt</span>
        </div>
      </section>
      <section class="ga-terms" aria-label="五项奖励塑形">
        <div class="ga-terms-head">
          <b>奖励与惩罚目标</b>
        </div>

        <ul class="ga-list">
          <li
            v-for="(t, i) in terms"
            :key="t.en"
            class="ga-term"
            :class="{ cur: active === i, done: active > i }"
            :style="{ '--i': i }"
          >
            <span class="ga-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="ga-coef">{{ t.w }}</span>
            <span class="ga-label">
              <b>{{ t.cn }}</b>
              <em>{{ t.en }}</em>
            </span>
          </li>
        </ul>

      </section>

    </div>

    <div class="ga-status">
      <span>TASK 04 · REWARD SHAPING</span>
      <span>STEPS <b>1,000,000</b></span>
      <span>EPISODE <b>354</b></span>
      <span>REWARD <b>0.82</b></span>
      <span>LOSS <b>0.0031</b></span>
      <span>POLICY <b>PPO</b></span>
      <span>SIM <b>MUJOCO</b></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const terms = [
  { cn: '前进奖励', en: 'FORWARD', w: '+1.5' },
  { cn: '直立姿态', en: 'UPRIGHT', w: '+0.8' },
  { cn: '速度偏移', en: 'VELOCITY', w: '−0.35' },
  { cn: '能量惩罚', en: 'ENERGY', w: '−0.12' },
  { cn: '动作幅度', en: 'ACTION', w: '−0.025' },
]

const code = [
  { code: 'def reward(obs, act):', note: '', term: null },
  { code: '    v = obs["forward_speed"]', note: '', term: null },
  { code: '    u = obs["upright"]', note: '', term: null },
  { code: '    e = obs["energy"]', note: '', term: null },
  { code: '    r  = 1.5 * clip(v, -0.5, 1.0)', note: 'FORWARD', term: 0 },
  { code: '    r += 0.8 * u', note: 'UPRIGHT', term: 1 },
  { code: '    r -= 0.35 * abs(v - TARGET)', note: 'VELOCITY', term: 2 },
  { code: '    r -= 0.12 * e', note: 'ENERGY', term: 3 },
  { code: '    r -= 0.025 * abs(act) ** 2', note: 'ACTION', term: 4 },
  { code: '    self.steps += 1', note: 'STEPS', term: null },
  { code: '    self.episode_forward += progress', note: '', term: null },
  { code: '    self.episode_upright += upright', note: '', term: null },
  { code: '    self.episode_energy += energy', note: '', term: null },
  { code: '    return r * dt', note: '', term: null },
]
</script>

<style scoped>
.gr-algo {
  position: relative;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 12px 56px 10px;
  overflow: hidden;
}

/* ---------- head ---------- */
.ga-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.ga-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.ga-head-note {
  flex: none;
  padding-bottom: 3px;
  font: 500 0.78rem/1.2 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.ga-head-note b {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--fg);
}

/* ---------- two panels ---------- */
.ga-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 0.98fr 1.12fr;
  gap: 24px;
}

.ga-terms {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.ga-terms-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.ga-terms-head b {
  font: 700 0.9rem/1 var(--font-body);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.ga-total {
  flex: none;
  font-size: 0.65rem;
  line-height: 1;
  color: var(--fg-dim);
}

.ga-list {
  flex: none;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ga-term {
  box-sizing: border-box;
  margin: 0;
  height: 56px;
  display: grid;
  grid-template-columns: 26px 150px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding: 0 8px 0 6px;
  border-bottom: 1px solid #262d32;
  border-left: 2px solid transparent;
  background: transparent;
  transition: background 0.22s ease, border-color 0.22s ease;
}
.ga-term.cur {
  border-left-color: var(--accent);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.09), transparent 68%);
}
.ga-no {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: #636f77;
}
.ga-term.cur .ga-no { color: var(--accent); }
.ga-coef {
  min-width: 0;
  font: 700 1.06rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: #cfd6da;
  white-space: nowrap;
  text-align: right;
}
.ga-term.cur .ga-coef { color: var(--accent); }
.ga-label {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  text-align: right;
  line-height: 1;
}
.ga-label b {
  font: 600 0.82rem/1.2 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.ga-label em {
  font: 600 0.65rem/1.1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: #78848c;
}
.ga-term.cur .ga-label em { color: rgba(255, 90, 31, 0.85); }

.ga-note {
  flex: 1;
  display: flex;
  align-items: flex-end;
  padding-top: 7px;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
}
.ga-note b {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--fg);
}

/* ---------- code panel ---------- */
.ga-code {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #161b1f;
  border: 1px solid var(--line);
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.5);
}
.ga-code-bar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--line);
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.ga-code-bar i {
  width: 5px;
  height: 5px;
  background: #333d44;
}
.ga-code-bar i:first-child { background: var(--accent); }
.ga-file {
  margin-left: 4px;
  color: var(--fg);
  text-transform: uppercase;
}
.ga-meta {
  margin-left: auto;
  white-space: nowrap;
}

.ga-code-body {
  flex: 1;
  min-height: 0;
  padding: 8px 10px 6px;
  font: 500 0.65rem/1.6 var(--font-mono);
  overflow: hidden;
}
.ga-line {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) 76px;
  align-items: baseline;
  gap: 8px;
  height: 18.25px;
  line-height: 18.25px;
  white-space: pre;
}
.ga-line.lit {
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.12), transparent 72%);
}
.ga-line-no { color: rgba(255, 255, 255, 0.2); text-align: right; }
.ga-line-code { color: #cfd6da; }
.ga-line.lit .ga-line-code { color: var(--fg); }
.ga-line-note {
  overflow: hidden;
  font-size: 0.65rem;
  letter-spacing: 0.04em;
  color: rgba(200, 241, 53, 0.58);
  text-align: right;
}
.ga-code-foot {
  flex: none;
  display: flex;
  justify-content: space-between;
  padding: 4px 10px 5px;
  border-top: 1px solid #262d32;
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: #5e6a72;
}

/* ---------- telemetry strip ---------- */
.ga-status {
  flex: none;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: rgba(200, 241, 53, 0.38);
  white-space: nowrap;
  overflow: hidden;
}
.ga-status b {
  font-weight: 500;
  color: rgba(200, 241, 53, 0.68);
}

/* ---------- motion ---------- */
.gr-algo.is-active .ga-head { animation: ga-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.gr-algo.is-active .ga-term,
.gr-algo.is-active .ga-code { animation: ga-rise-in 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.gr-algo.is-active .ga-term { animation-delay: calc(80ms + var(--i, 0) * 34ms); }
.gr-algo.is-active .ga-code { animation-delay: 120ms; }

@keyframes ga-head-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
}
@keyframes ga-rise-in {
  from { transform: translateY(7px); }
  to { transform: none; }
}

@media print {
  .gr-algo.is-active .ga-head,
  .gr-algo.is-active .ga-term,
  .gr-algo.is-active .ga-code {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-algo.is-active .ga-head,
  .gr-algo.is-active .ga-term,
  .gr-algo.is-active .ga-code {
    animation: none !important;
  }
}
</style>
