<template>
  <div class="gcr" :class="{ 'is-active': isActive }">
    <div class="gcr-body">
      <section class="gcr-col">
        <div class="gcr-k">职校学生成长</div>
        <ul class="gcr-list">
          <li v-for="(s, i) in growth" :key="s.v" :style="{ '--i': i }">
            <em>{{ s.v }}</em>{{ s.t }}
          </li>
        </ul>
      </section>

      <section class="gcr-col gcr-col-b">
        <div class="gcr-k">项目已得到合作企业的指导与肯定</div>
        <p class="gcr-say">「学校出技术、企业出场景」的产教协同模式</p>
        <p class="gcr-flow">需求调研 → 场景测试 → 成果验收</p>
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
  gap: 0;
}

.gcr-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 40px;
  border-right: 1px solid var(--line);
}
.gcr-col:first-child { padding-left: 0; }
.gcr-col-b { border-right: 0; }

.gcr-k {
  font: 700 1.15rem/1.2 var(--font-display);
  letter-spacing: 0.01em;
  color: var(--accent);
}
.gcr-col-b .gcr-k {
  font: 700 0.98rem/1.3 var(--font-body);
  color: var(--fg);
}

.gcr-list {
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.gcr-list li {
  position: relative;
  padding-left: 18px;
  font: 500 1.12rem/1.5 var(--font-body);
  color: var(--fg);
}
.gcr-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 7px;
  height: 7px;
  background: var(--accent);
}
.gcr-list em {
  font-style: normal;
  font-weight: 700;
}

.gcr-say {
  margin: 20px 0 0;
  max-width: none;
  font: 700 1.42rem/1.5 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gcr-flow {
  margin: 18px 0 0;
  max-width: none;
  font: 500 0.86rem/1.4 var(--font-mono);
  color: var(--fg-dim);
}

.gcr.is-active .gcr-list li,
.gcr.is-active .gcr-col-b > * {
  animation: gcr-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gcr.is-active .gcr-list li { animation-delay: calc(0.1s + var(--i) * 0.1s); }
.gcr.is-active .gcr-col-b > * { animation-delay: 0.3s; }
@keyframes gcr-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gcr-list li, .gcr-col-b > * { animation: none !important; }
}
</style>
