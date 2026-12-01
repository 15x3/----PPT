<template>
  <div class="gr-pe" :class="{ 'is-active': isActive }">
    <header class="gr-pe-head">
      <div>
        <div class="gr-eyebrow">PPO REWARD / TERMINATION &amp; COUNTERS</div>
        <h1 class="gr-pe-title">摔倒判定<span>·</span>任务终止<span>·</span>时间截断</h1>
      </div>
      <div class="gr-pe-index">
        <span>把奖励写进代码，把回合收干净</span>
        <b>{{ $page }}</b>
      </div>
    </header>

    <div class="gr-pe-grid">
      <section class="gr-pe-left">
        <div class="gr-pe-colhead">
          <span>STEP / 控制间隔</span>
          <em>让控制频率和奖励量级不打架</em>
        </div>

        <pre class="gr-pe-code"><code>reward *= dt
self.steps += 1
self.episode_forward += progress
self.episode_upright += upright
self.episode_energy += energy</code></pre>

        <div class="gr-pe-counters">
          <div v-for="c in counters" :key="c.cn" class="gr-pe-counter">
            <span class="k">{{ c.en }}</span>
            <b>{{ c.cn }}</b>
            <i class="bar" />
          </div>
        </div>

        <p class="gr-pe-note">
          四个统计计数器实时累计：总步数、总位移、平均直立分数、平均残差能量，训练全程可视化。
        </p>
      </section>

      <section class="gr-pe-right">
        <article class="gr-pe-card">
          <div class="gr-pe-card-head">
            <span class="no">01</span>
            <b>摔倒判定</b>
            <em>FALL DETECTION</em>
          </div>
          <pre class="gr-pe-code sm"><code>fell = (upright &lt; 0.55 or
        self.data.xpos[self.root_id, 2]
        &lt; self.spawn_height - 0.15)</code></pre>
          <p>直立分低于 0.55，或机身高度低于初始身高，即判为摔倒。</p>
        </article>

        <article class="gr-pe-card">
          <div class="gr-pe-card-head">
            <span class="no">02</span>
            <b>任务终止</b>
            <em>TERMINATION</em>
          </div>
          <pre class="gr-pe-code sm"><code>terminated = bool(fell or not np.isfinite(self.data.qpos).all())</code></pre>
          <p>机器狗摔倒，或出现数值爆炸，立即终止当前回合。</p>
        </article>

        <article class="gr-pe-card">
          <div class="gr-pe-card-head">
            <span class="no">03</span>
            <b>时间截断</b>
            <em>TIME LIMIT</em>
          </div>
          <pre class="gr-pe-code sm"><code>truncated = self.steps &gt;= self.max_steps</code></pre>
          <p>步数到 250 步视为时间截止，保证每个回合时长一致、数据平衡。</p>
        </article>

        <article class="gr-pe-card penalty">
          <div class="gr-pe-card-head">
            <span class="no">04</span>
            <b>摔倒罚分</b>
            <em>PENALTY</em>
          </div>
          <pre class="gr-pe-code sm"><code>if fell:
    reward -= 1.0</code></pre>
          <p>摔倒额外扣一分，让策略主动规避失稳动作。</p>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $page } = useSlideContext()

const counters = [
  { cn: '总步数', en: 'STEPS' },
  { cn: '总位移', en: 'FORWARD' },
  { cn: '平均直立', en: 'UPRIGHT' },
  { cn: '平均能量', en: 'ENERGY' },
]
</script>

<style scoped>
.gr-pe {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 12px;
  overflow: hidden;
}

.gr-pe-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-pe-title {
  margin: 5px 0 0;
  font: 700 1.55rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-pe-title span {
  margin: 0 0.14em;
  color: var(--accent);
}
.gr-pe-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 12px;
  font: 500 0.56rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-pe-index b {
  font: 700 1.85rem/0.9 var(--font-display);
  color: rgba(238, 241, 242, 0.22);
}

.gr-pe-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 0.86fr 1.14fr;
  gap: 26px;
  padding-top: 11px;
}

.gr-pe-colhead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gr-pe-colhead span {
  font: 700 0.55rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gr-pe-colhead em {
  font: 500 0.58rem/1 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
}

.gr-pe-left {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.gr-pe-code {
  margin: 10px 0 0;
  padding: 11px 13px;
  background: #0b0e10;
  border: 1px solid #303a41;
  border-left: 3px solid var(--accent);
  overflow: hidden;
  font: 500 0.58rem/1.62 var(--font-mono);
  color: #d7dde1;
  white-space: pre;
}
.gr-pe-code.sm {
  margin-top: 5px;
  padding: 5px 8px;
  font-size: 0.46rem;
  line-height: 1.45;
  border-left-width: 2px;
  white-space: pre-wrap;
  word-break: break-word;
}

.gr-pe-counters {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin-top: 10px;
}
.gr-pe-counter {
  padding: 6px 8px 7px;
  border: 1px solid var(--line);
  background: #0d1113;
}
.gr-pe-counter .k {
  font: 600 0.46rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gr-pe-counter b {
  display: block;
  margin-top: 3px;
  font: 700 0.78rem/1.1 var(--font-display);
}
.gr-pe-counter .bar {
  display: block;
  width: 38%;
  height: 2px;
  margin-top: 5px;
  background: rgba(255, 90, 31, 0.55);
}

.gr-pe-note {
  margin: auto 0 0;
  padding-top: 8px;
  font: 500 0.6rem/1.5 var(--font-body);
  color: var(--fg-dim);
}

.gr-pe-right {
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 7px;
}
.gr-pe-card {
  flex: none;
  padding: 5px 9px 6px;
  border: 1px solid var(--line);
  border-top: 1px solid #39444b;
  background: #0b0d0f;
  overflow: hidden;
}
.gr-pe-card.penalty {
  border-left: 2px solid var(--accent);
}
.gr-pe-card-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gr-pe-card-head .no {
  font: 700 0.56rem/1 var(--font-mono);
  color: var(--accent);
}
.gr-pe-card-head b {
  font: 700 0.8rem/1.1 var(--font-display);
}
.gr-pe-card-head em {
  margin-left: auto;
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #59646b;
  font-style: normal;
}
.gr-pe-card p {
  margin: 3px 0 0;
  font: 500 0.48rem/1.3 var(--font-body);
  color: var(--fg-dim);
}

/* motion */
.gr-pe.is-active .gr-pe-title,
.gr-pe.is-active .gr-pe-index,
.gr-pe.is-active .gr-pe-colhead {
  animation: gr-pe-fade 0.4s ease both;
}
.gr-pe.is-active .gr-pe-code {
  animation: gr-pe-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}
.gr-pe.is-active .gr-pe-card {
  animation: gr-pe-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 180ms;
}
.gr-pe.is-active .gr-pe-card:nth-child(2) { animation-delay: 260ms; }
.gr-pe.is-active .gr-pe-card:nth-child(3) { animation-delay: 340ms; }
.gr-pe.is-active .gr-pe-card:nth-child(4) { animation-delay: 420ms; }
@keyframes gr-pe-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-pe-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media print {
  .gr-pe-title, .gr-pe-code, .gr-pe-card {
    animation: none !important; opacity: 1 !important; transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-pe-title, .gr-pe-code, .gr-pe-card {
    animation: none !important; opacity: 1 !important; transform: none !important;
  }
}
</style>
