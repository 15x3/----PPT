<template>
  <div class="gcr" :class="{ 'is-active': isActive }">
    <header class="gcr-head">
      <h1 class="gcr-title">把论文写在车间里<span>.</span></h1>
    </header>

    <div class="gcr-body">
      <section class="gcr-stats">
        <div v-for="(s, i) in stats" :key="s.k" class="gcr-stat" :style="{ '--i': i }">
          <div class="gcr-v">{{ s.v }}<i>{{ s.u }}</i></div>
          <div class="gcr-k">{{ s.k }}</div>
        </div>
      </section>

      <section class="gcr-quotes">
        <p>每一次摔倒与重启，都是技能的积累。</p>
        <p>把论文写在车间里，把技能用在安全上 —— 这是职业院校学子的担当。</p>
      </section>
    </div>

    <footer class="gcr-foot">
      <span class="gcr-foot-k">校企协同</span>
      <span class="gcr-foot-t">学校出技术 · 企业出场景</span>
      <span class="gcr-foot-d">企业师傅全程参与：需求调研 → 场景测试 → 成果验收</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const stats = [
  { v: '上千', u: '次', k: '代码调试' },
  { v: '三千', u: '余张', k: '采集标注图像' },
  { v: '十余', u: '份', k: '技术文档' },
]
</script>

<style scoped>
.gcr {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 16px;
  box-sizing: border-box;
}

.gcr-head {
  flex: none;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gcr-title {
  margin: 0;
  font: 700 1.82rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gcr-title span { color: var(--accent); }

.gcr-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 40px;
  align-items: center;
}

.gcr-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;
}
.gcr-stat {
  min-width: 0;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gcr-v {
  font: 700 2.15rem/1 var(--font-display);
  letter-spacing: -0.04em;
  color: var(--fg);
  white-space: nowrap;
}
.gcr-v i {
  margin-left: 3px;
  font: 700 0.9rem/1 var(--font-body);
  font-style: normal;
  color: var(--accent);
}
.gcr-k {
  margin-top: 12px;
  font: 500 0.82rem/1.3 var(--font-body);
  color: var(--fg-dim);
}

.gcr-quotes {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-left: 28px;
  border-left: 2px solid var(--accent);
}
.gcr-quotes p {
  margin: 0;
  font: 500 1.05rem/1.65 var(--font-body);
  color: var(--fg);
}
.gcr-quotes p + p { color: var(--fg-dim); }

.gcr-foot {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.gcr-foot-k {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gcr-foot-t {
  font: 700 1rem/1.2 var(--font-body);
  color: var(--fg);
}
.gcr-foot-d {
  font: 500 0.8rem/1.3 var(--font-body);
  color: var(--fg-dim);
}

.gcr.is-active .gcr-stat,
.gcr.is-active .gcr-quotes p {
  animation: gcr-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gcr.is-active .gcr-stat { animation-delay: calc(0.08s * var(--i)); }
.gcr.is-active .gcr-quotes p:nth-child(1) { animation-delay: 0.24s; }
.gcr.is-active .gcr-quotes p:nth-child(2) { animation-delay: 0.36s; }
@keyframes gcr-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gcr-stat, .gcr-quotes p { animation: none !important; }
}
</style>
