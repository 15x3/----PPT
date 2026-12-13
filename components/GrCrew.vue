<template>
  <div class="gcr" :class="{ 'is-active': isActive }">
    <div class="gcr-body">
      <section class="gcr-col gcr-a">
        <div class="gcr-k"><i aria-hidden="true" />职校学生成长</div>

        <ol class="gcr-list">
          <li v-for="(s, i) in growth" :key="s.v" :style="{ '--i': i }">
            <span class="gcr-node" aria-hidden="true" />
            <p><em>{{ s.v }}</em>{{ s.t }}</p>
          </li>
        </ol>
      </section>

      <section class="gcr-col gcr-b">
        <div class="gcr-k gcr-k-b"><i aria-hidden="true" />项目已得到合作企业的指导与肯定</div>

        <p class="gcr-say">
          <span class="gcr-qt"><b>「</b>学校出技术、企业出场景<b>」</b></span>
          <span class="gcr-tail">的产教协同模式</span>
        </p>

        <div class="gcr-flow">
          <span class="gcr-rail" aria-hidden="true"><i /><em /></span>
          <span
            v-for="(f, i) in flow"
            :key="f"
            class="gcr-step"
            :style="{ '--i': i, gridColumn: i * 2 + 1 }"
          >
            <i class="gcr-dot" aria-hidden="true" />
            <b>{{ f }}</b>
          </span>
          <span
            v-for="(d, i) in flow.slice(0, -1)"
            :key="`sep-${d}`"
            class="gcr-sep"
            :style="{ '--d': `${1.3 + i * 0.26}s`, gridColumn: i * 2 + 2 }"
            aria-hidden="true"
          >→</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const growth = [
  { v: '调试并改进', t: '运动学算法代码' },
  { v: '掌握', t: '强化学习训练与 YOLO 模型训练' },
  { v: '能够独立编写', t: '技术文档与技术规范' },
]

const flow = ['需求调研', '场景测试', '成果验收']
</script>

<style scoped>
.gcr {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 18px 56px 18px;
  box-sizing: border-box;
}

.gcr-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* ---------- columns ---------- */
.gcr-col {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 40px;
}
.gcr-a { padding-left: 0; padding-right: 20px; }
.gcr-b { padding-right: 0; }

/* the divider draws itself between the two columns */
.gcr-b::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4%;
  bottom: 4%;
  width: 1px;
  background: var(--line);
  transform-origin: 50% 0;
}
.gcr.is-active .gcr-b::before {
  animation: gcr-grow-y 0.9s cubic-bezier(0.3, 0, 0.2, 1) 0.05s both;
}

/* ---------- headings ---------- */
.gcr-k {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 700 1.3rem/1.2 var(--font-display);
  letter-spacing: 0.01em;
  color: var(--accent);
}
.gcr-k i {
  flex: none;
  width: 18px;
  height: 2px;
  background: var(--accent);
}
.gcr-k-b {
  font: 700 1.08rem/1.3 var(--font-body);
  color: var(--fg);
}
.gcr.is-active .gcr-a .gcr-k {
  animation: gcr-slide 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.08s both;
}
.gcr.is-active .gcr-b .gcr-k {
  animation: gcr-slide 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s both;
}

/* ---------- left: growth list on a rail ---------- */
.gcr-list {
  position: relative;
  margin: 26px 0 0;
  padding: 0 0 0 30px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.gcr-list::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 9px;
  bottom: 24px;
  width: 2px;
  background: rgba(255, 90, 31, 0.34);
  transform-origin: 50% 0;
}
.gcr.is-active .gcr-list::before {
  animation: gcr-grow-y 0.9s cubic-bezier(0.3, 0, 0.2, 1) 0.2s both;
}

.gcr-list li {
  position: relative;
}
.gcr-node {
  position: absolute;
  left: -30px;
  top: 0.42em;
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  background: var(--ink);
  border: 2px solid var(--accent);
}
.gcr.is-active .gcr-node {
  animation: gcr-pop 0.42s cubic-bezier(0.2, 1.3, 0.4, 1) calc(0.32s + var(--i) * 0.16s) both;
}

.gcr-list p {
  margin: 0;
  max-width: none;
  font: 500 1.18rem/1.5 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gcr.is-active .gcr-list p {
  animation: gcr-slide 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) calc(0.38s + var(--i) * 0.16s) both;
}
/* the verb gets a marker stroke that sweeps in under it */
.gcr-list em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(var(--accent), var(--accent)) no-repeat 0 100% / 0 2px;
}
.gcr.is-active .gcr-list em {
  animation: gcr-underline 0.5s cubic-bezier(0.3, 0, 0.2, 1) calc(0.62s + var(--i) * 0.16s) both;
}

/* ---------- right: the model, then the three-stage flow ---------- */
.gcr-say {
  margin: 22px 0 0;
  max-width: none;
  font: 700 1.56rem/1.45 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gcr-qt {
  display: block;
  clip-path: inset(0 100% 0 0);
}
.gcr-qt b {
  font-weight: 700;
  color: var(--accent);
}
.gcr-tail {
  display: block;
  color: var(--fg-dim);
}
.gcr.is-active .gcr-qt {
  animation: gcr-wipe 0.75s cubic-bezier(0.3, 0, 0.2, 1) 0.5s both;
}
.gcr.is-active .gcr-tail {
  animation: gcr-rise 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.78s both;
}

.gcr-flow {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: start;
  margin: 26px 0 0;
  --sep: 26px;
}
.gcr-rail {
  position: absolute;
  left: calc((100% - 2 * var(--sep)) / 6);
  right: calc((100% - 2 * var(--sep)) / 6);
  top: 5px;
  height: 2px;
  background: #2a3339;
}
.gcr-rail i {
  position: absolute;
  inset: 0;
  background: var(--accent);
  transform-origin: 0 50%;
}
.gcr-rail em {
  position: absolute;
  left: 0;
  top: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffb394;
  opacity: 0;
}
.gcr.is-active .gcr-rail i {
  animation: gcr-grow-x 1s cubic-bezier(0.3, 0, 0.2, 1) 0.95s both;
}
.gcr.is-active .gcr-rail em {
  animation: gcr-run 2.6s cubic-bezier(0.45, 0, 0.55, 1) 2.1s infinite;
}

.gcr-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.gcr-dot {
  position: relative;
  z-index: 1;
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  background: var(--ink);
  border: 2px solid var(--accent);
}
.gcr-step b {
  font: 500 1rem/1.3 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}
.gcr.is-active .gcr-dot {
  animation: gcr-pop 0.42s cubic-bezier(0.2, 1.3, 0.4, 1) calc(1.0s + var(--i) * 0.26s) both;
}
.gcr.is-active .gcr-step b {
  animation: gcr-rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) calc(1.08s + var(--i) * 0.26s) both;
}

.gcr-step,
.gcr-sep { grid-row: 1; }
.gcr-sep {
  justify-self: center;
  padding-top: 21px;
  font: 500 1rem/1.3 var(--font-mono);
  color: var(--accent);
}
.gcr.is-active .gcr-sep { animation: gcr-rise 0.45s ease var(--d) both; }

/* ---------- keyframes ---------- */
@keyframes gcr-grow-y {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
@keyframes gcr-grow-x {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes gcr-slide {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: none; }
}
@keyframes gcr-rise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
@keyframes gcr-pop {
  from { opacity: 0; transform: scale(0.2); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes gcr-wipe {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 -6px 0 0); }
}
@keyframes gcr-underline {
  from { background-size: 0 2px; }
  to { background-size: 100% 2px; }
}
@keyframes gcr-run {
  0% { opacity: 0; left: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { opacity: 0; left: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .gcr.is-active .gcr-b::before,
  .gcr.is-active .gcr-a .gcr-k,
  .gcr.is-active .gcr-b .gcr-k,
  .gcr.is-active .gcr-list::before,
  .gcr.is-active .gcr-node,
  .gcr.is-active .gcr-list p,
  .gcr.is-active .gcr-list em,
  .gcr.is-active .gcr-qt,
  .gcr.is-active .gcr-tail,
  .gcr.is-active .gcr-rail i,
  .gcr.is-active .gcr-dot,
  .gcr.is-active .gcr-step b,
  .gcr.is-active .gcr-sep {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
    background-size: 100% 2px !important;
  }
  .gcr.is-active .gcr-rail em { animation: none !important; opacity: 0 !important; }
}
</style>
