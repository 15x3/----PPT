<template>
  <div class="gr-pe" :class="{ 'is-active': isActive }">
    <header class="pe-head">
      <h2 class="pe-title"><span class="gr-task-no">任务四</span> · 摔倒判定与终止<span class="gr-task-dot">.</span></h2>
      <div class="pe-head-note"><b>3</b> 条规则 · 触发即结束</div>
    </header>

    <section class="pe-flow" aria-label="训练回合到结束的三条判定规则">
      <div class="pe-axis">
        <div class="pe-axis-meta">
          <span class="pe-axis-lab"><b>训练回合</b><em>EPISODE</em></span>
          <span class="pe-axis-lab mid"><b>判定</b><em>CHECK</em></span>
          <span class="pe-axis-lab end"><b>结束</b><em>RESET</em></span>
        </div>
        <span class="pe-axis-line" aria-hidden="true">
          <i /><i /><i />
        </span>
      </div>

      <div class="pe-cards">
        <article class="pe-card">
          <div class="pe-card-head">
            <span class="pe-no">01</span>
            <span class="pe-card-title"><b>摔倒判定</b><em>FALL</em></span>
          </div>
          <p class="pe-sentence">
            直立分 &lt; 0.55，或机身低于初始高度<br>0.15 m → 判定摔倒
          </p>
          <div class="pe-bottom-box">
            <div class="pe-result"><i />判定摔倒 · 结束回合</div>
            <div class="pe-code">
              <span class="pe-code-k">PY</span>
              <code>fell = upright &lt; 0.55<br>  or height &lt; spawn - 0.15</code>
            </div>
          </div>
        </article>

        <article class="pe-card">
          <div class="pe-card-head">
            <span class="pe-no">02</span>
            <span class="pe-card-title"><b>任务终止</b><em>TERMINATE</em></span>
          </div>
          <p class="pe-sentence">
            摔倒，或数值爆炸<br>→ 立即终止当前回合
          </p>
          <div class="pe-bottom-box">
            <div class="pe-result"><i />立即终止 · 结束回合</div>
            <div class="pe-code">
              <span class="pe-code-k">PY</span>
              <code>terminated = fell or not<br>  np.isfinite(qpos).all()</code>
            </div>
          </div>
        </article>

        <article class="pe-card">
          <div class="pe-card-head">
            <span class="pe-no">03</span>
            <span class="pe-card-title"><b>时间截断</b><em>TIME LIMIT</em></span>
          </div>
          <p class="pe-sentence">
            步数到 250 步 → 截断回合<br>保证每回合等长
          </p>
          <div class="pe-bottom-box">
            <div class="pe-result"><i />到时截断 · 结束回合</div>
            <div class="pe-code">
              <span class="pe-code-k">PY</span>
              <code>truncated = steps &gt;= 250<br>  # max_steps = 250</code>
            </div>
          </div>
        </article>
      </div>
    </section>

    <div class="pe-bottom">
      <div class="pe-note">
        <span class="pe-note-k">触发条件 · TRIGGER</span>
        <p>三条规则任一触发 → 本回合结束，重新采样下一回合</p>
      </div>

      <aside class="pe-rail" aria-label="计数器与摔倒罚分">
        <div class="pe-rail-head">
          <span>支撑信息</span>
          <em>SUPPORT</em>
        </div>
        <div class="pe-counters">
          <div class="pe-counter"><b>总步数</b><em>STEPS</em></div>
          <div class="pe-counter"><b>总位移</b><em>FORWARD</em></div>
          <div class="pe-counter"><b>平均直立</b><em>UPRIGHT</em></div>
          <div class="pe-counter"><b>平均能量</b><em>ENERGY</em></div>
        </div>
        <div class="pe-penalty">
          <span>摔倒罚分</span>
          <b>−1.0</b>
          <code>reward -= 1.0</code>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-pe {
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 10px;
  overflow: hidden;
}

/* ---------- head ---------- */
.pe-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.pe-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
.pe-head-note {
  flex: none;
  padding-bottom: 3px;
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.pe-head-note b {
  font: 700 0.9rem/1 var(--font-mono);
  color: var(--accent);
}

/* ---------- pipeline ---------- */
.pe-flow {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.pe-axis {
  flex: none;
  height: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.pe-axis-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.pe-axis-lab {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.pe-axis-lab b {
  font: 600 0.78rem/1 var(--font-body);
  letter-spacing: 0.02em;
  color: #cfd6da;
}
.pe-axis-lab em {
  font: 600 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #78848c;
}
.pe-axis-lab.end b { color: var(--fg); }
.pe-axis-lab.mid b { color: var(--fg-dim); }
.pe-axis-lab.mid em { color: #57636b; }
.pe-axis-line {
  position: relative;
  width: 100%;
  height: 1px;
  background: #525e67;
}
.pe-axis-line i {
  position: absolute;
  top: -2px;
  width: 5px;
  height: 5px;
  background: var(--accent);
}
.pe-axis-line i::after {
  content: '';
  position: absolute;
  top: 5px;
  left: 2px;
  width: 1px;
  height: 9px;
  background: #525e67;
}
.pe-axis-line i:nth-child(1) { left: 16.1%; }
.pe-axis-line i:nth-child(2) { left: 50%; }
.pe-axis-line i:nth-child(3) { left: 83.9%; }
.pe-axis-line::after {
  content: '';
  position: absolute;
  right: 0;
  top: -3px;
  border-top: 3.5px solid transparent;
  border-bottom: 3.5px solid transparent;
  border-left: 7px solid #78848c;
}

.pe-cards {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding-top: 10px;
}
.pe-card {
  position: relative;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px 14px 12px;
  background: #181c21;
  border: 1px solid var(--line);
  border-top: 2px solid #414d55;
  overflow: hidden;
}
.pe-card-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.pe-no {
  flex: none;
  font: 700 2.35rem/0.9 var(--font-display);
  letter-spacing: -0.06em;
  color: var(--accent);
}
.pe-card-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-top: 3px;
  min-width: 0;
}
.pe-card-title b {
  font: 700 1.06rem/1.1 var(--font-display);
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.pe-card-title em {
  font: 600 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #78848c;
}
.pe-sentence {
  margin: 8px 0;
  font: 500 0.8rem/1.5 var(--font-body);
  color: #b9c2c7;
}
.pe-bottom-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pe-result {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 7px;
  border-top: 1px solid #262d32;
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
}
.pe-result i {
  width: 5px;
  height: 5px;
  background: var(--accent);
}
.pe-code {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 5px 7px 6px;
  background: #13181d;
  border: 1px solid #283036;
  border-left: 2px solid #414d55;
  font: 500 0.65rem/1.5 var(--font-mono);
  color: #b8c1c6;
  white-space: pre;
  overflow: hidden;
}
.gr-pe .pe-code code,
.gr-pe .pe-penalty code {
  padding: 0;
  background: none;
  border-radius: 0;
  letter-spacing: 0;
  color: inherit;
}
.gr-pe .pe-code code {
  font: inherit;
  font-size: inherit;
  white-space: pre;
}
.gr-pe .pe-penalty code {
  font: 500 0.65rem/1 var(--font-mono);
  color: #78848c;
}
.pe-code-k {
  flex: none;
  padding-top: 1px;
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: #7d8a93;
}

/* ---------- bottom: note + support rail ---------- */
.pe-bottom {
  flex: none;
  height: 82px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  gap: 24px;
  margin-top: 12px;
}
.pe-note {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 13px;
  border-left: 2px solid var(--accent);
}
.pe-note-k {
  font: 600 0.78rem/1 var(--font-body);
  letter-spacing: 0.08em;
  color: var(--accent);
}
.pe-note p {
  margin: 5px 0 0;
  font: 500 0.82rem/1.4 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}

.pe-rail {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 12px 6px;
  overflow: hidden;
  background: #181c21;
  border: 1px solid var(--line);
}
.pe-rail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 2px;
  border-bottom: 1px solid #262d32;
}
.pe-rail-head span {
  font: 600 0.78rem/1 var(--font-body);
  color: #cfd6da;
}
.pe-rail-head em {
  font: 600 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #78848c;
}
.pe-counters {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.pe-counter b {
  display: block;
  font: 600 0.78rem/1 var(--font-body);
  color: #dfe4e6;
  white-space: nowrap;
}
.pe-counter em {
  display: block;
  margin-top: 2px;
  font: 600 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.06em;
  color: #78848c;
}
.pe-penalty {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: auto;
}
.pe-penalty span {
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}
.pe-penalty b {
  font: 700 1.1rem/1 var(--font-display);
  color: var(--accent);
}
.pe-penalty code {
  margin-left: auto;
  font: 500 0.65rem/1 var(--font-mono);
  color: #78848c;
}

/* ---------- motion ---------- */
.gr-pe.is-active .pe-title,
.gr-pe.is-active .pe-head-note { animation: pe-fade 0.4s ease both; }
.gr-pe.is-active .pe-axis { animation: pe-fade 0.35s ease 60ms both; }
.gr-pe.is-active .pe-axis-line { animation: pe-line-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 100ms both; }
.gr-pe.is-active .pe-card { animation: pe-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.gr-pe.is-active .pe-card:nth-child(1) { animation-delay: 140ms; }
.gr-pe.is-active .pe-card:nth-child(2) { animation-delay: 220ms; }
.gr-pe.is-active .pe-card:nth-child(3) { animation-delay: 300ms; }
.gr-pe.is-active .pe-bottom { animation: pe-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) 360ms both; }

@keyframes pe-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes pe-rise {
  from { transform: translateY(8px); }
  to { transform: none; }
}
@keyframes pe-line-in {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

@media print {
  .gr-pe.is-active .pe-title,
  .gr-pe.is-active .pe-head-note,
  .gr-pe.is-active .pe-axis,
  .gr-pe.is-active .pe-axis-line,
  .gr-pe.is-active .pe-card,
  .gr-pe.is-active .pe-bottom {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-pe.is-active .pe-title,
  .gr-pe.is-active .pe-head-note,
  .gr-pe.is-active .pe-axis,
  .gr-pe.is-active .pe-axis-line,
  .gr-pe.is-active .pe-card,
  .gr-pe.is-active .pe-bottom {
    animation: none !important;
  }
}
</style>
