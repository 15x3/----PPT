<template>
  <div class="gr-teach" :class="{ 'is-active': isActive }">
    <header class="gr-tc-head">
      <h1 class="gr-tc-title">从一支队伍，到<em>一门课</em></h1>
      <p class="gr-tc-sub">项目不是四个人的项目</p>
    </header>

    <div class="gr-tc-main">
      <!-- 左：三层教学漏斗 -->
      <section class="gr-tc-funnel" aria-label="三层教学漏斗">
        <div
          v-for="(s, i) in layers"
          :key="s.name"
          class="gr-tc-step"
          :class="{ 'is-final': s.final }"
          :style="{ '--i': i }"
        >
          <span class="gr-tc-step-no">0{{ i + 1 }}</span>
          <div class="gr-tc-step-body">
            <div class="gr-tc-step-name">{{ s.name }}</div>
          </div>
          <div class="gr-tc-val" :class="{ 'is-pending': s.pending }">
            <strong>{{ s.value }}</strong><em>{{ s.unit }}</em>
          </div>
          <ul v-if="s.roles" class="gr-tc-roles">
            <li v-for="r in s.roles" :key="r">{{ r }}</li>
          </ul>
        </div>
      </section>

      <!-- 右：三条教学落地 -->
      <aside class="gr-tc-side" aria-label="教学落地">
        <div
          v-for="(t, i) in landing"
          :key="t.key"
          class="gr-tc-item"
          :style="{ '--i': i }"
        >
          <div class="gr-tc-item-key">{{ t.key }}</div>
          <div class="gr-tc-item-val" :class="{ 'is-pending': t.pending }">{{ t.val }}</div>
        </div>
      </aside>
    </div>

    <!-- 承接旧页：项目打磨 + 企业协同 -->
    <section class="gr-tc-bar">
      <div class="gr-tc-cell">
        <span>项目打磨</span>
        <p>累计调试上千次 · 采集标注 3000+ 张 · 技术文档 10+ 份</p>
      </div>
      <div class="gr-tc-cell">
        <span>企业协同</span>
        <p>学校出技术、企业出场景，师傅全程参与</p>
      </div>
    </section>

    <footer class="gr-tc-foot">
      <i aria-hidden="true" />
      <p>比赛的 4 个人，是从一支更大的队伍里选出来的。</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

/** 只有「参赛队员 4 人」和四个分工是确定的，其余人数一律挂 ［待补］ */
const layers = [
  {
    name: '参与学生',
    value: '［待补］',
    unit: '人',
    pending: true,
    final: false,
    roles: null as string[] | null,
  },
  {
    name: '择优培养',
    value: '［待补］',
    unit: '人',
    pending: true,
    final: false,
    roles: null as string[] | null,
  },
  {
    name: '参赛队员',
    value: '4',
    unit: '人',
    pending: false,
    final: true,
    roles: ['主讲兼算法', '强化学习', '模型训练', '系统集成'],
  },
]

const landing = [
  { key: '课程 / 社团', val: '［待补：课程名或社团名］', pending: true },
  { key: '实训学时', val: '［待补］', pending: true },
  { key: '成果去向', val: '［待补：软著 / 专利 / 奖状 / 企业证明］', pending: true },
]
</script>

<style scoped>
.gr-teach {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 15px 56px 12px;
}

/* ---------- head ---------- */
.gr-tc-head {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 18px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-tc-title {
  margin: 0;
  font: 700 1.95rem/1.04 var(--font-display);
  letter-spacing: -0.04em;
  white-space: nowrap;
}
.gr-tc-title em {
  font-style: normal;
  color: var(--accent);
}
.gr-tc-sub {
  margin: 0;
  font: 500 0.82rem/1.2 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- two columns ---------- */
.gr-tc-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 34px;
  margin-top: 10px;
}

/* funnel */
.gr-tc-funnel {
  position: relative;
  min-width: 0;
  display: grid;
  grid-template-rows: 1fr 1fr 1.24fr;
  padding-left: 20px;
  border-left: 2px solid #353e44;
}
.gr-tc-step {
  position: relative;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-content: center;
  align-items: center;
  column-gap: 10px;
  padding: 4px 0;
  border-top: 1px solid var(--line);
}
.gr-tc-step:first-child {
  border-top: 0;
}
.gr-tc-step::before {
  content: '';
  position: absolute;
  left: -26px;
  top: 50%;
  width: 8px;
  height: 8px;
  margin-top: -4px;
  background: var(--ink);
  border: 1px solid #525f67;
}
.gr-tc-step.is-final {
  background: #182024;
}
.gr-tc-step.is-final::before {
  background: var(--accent);
  border-color: var(--accent);
}
.gr-tc-step-no {
  font: 700 0.72rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: #666f76;
}
.gr-tc-step.is-final .gr-tc-step-no {
  color: var(--accent);
}
.gr-tc-step-name {
  font: 700 1.04rem/1.2 var(--font-display);
  letter-spacing: -0.015em;
  color: var(--fg);
}

/* funnel value */
.gr-tc-val {
  display: flex;
  align-items: baseline;
  gap: 3px;
  white-space: nowrap;
}
.gr-tc-val strong {
  font: 700 1.25rem/1 var(--font-mono);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--fg);
}
.gr-tc-val em {
  font-style: normal;
  font: 700 0.78rem/1 var(--font-mono);
  color: var(--fg-dim);
}
.gr-tc-step.is-final .gr-tc-val strong {
  font-size: 2.05rem;
  color: var(--accent);
}
.gr-tc-step.is-final .gr-tc-val em {
  color: var(--accent);
}
.gr-tc-val.is-pending strong {
  font-size: 1.05rem;
  color: #b09a8d;
  text-decoration: underline dashed #785b4d;
  text-underline-offset: 4px;
}

/* four roles */
.gr-tc-roles {
  grid-column: 2 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}
.gr-tc-roles li {
  padding: 3px 8px;
  font: 500 0.78rem/1.1 var(--font-body);
  color: #c6ced3;
  border: 1px solid #3c474e;
}

/* right column */
.gr-tc-side {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 30px;
  border-left: 1px solid var(--line);
}
.gr-tc-item {
  padding: 11px 0;
  border-top: 1px solid var(--line);
}
.gr-tc-item:first-child {
  border-top: 0;
}
.gr-tc-item-key {
  font: 700 0.82rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg);
}
.gr-tc-item-val {
  margin-top: 6px;
  font: 500 0.8rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gr-tc-item-val.is-pending {
  color: #b09a8d;
  text-decoration: underline dashed #785b4d;
  text-underline-offset: 4px;
}

/* ---------- bottom bar ---------- */
.gr-tc-bar {
  flex: none;
  display: grid;
  grid-template-columns: 1.12fr 1fr;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.gr-tc-cell {
  min-width: 0;
  padding-right: 18px;
}
.gr-tc-cell + .gr-tc-cell {
  padding-right: 0;
  padding-left: 20px;
  border-left: 1px solid var(--line);
}
.gr-tc-cell span {
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-tc-cell p {
  margin: 6px 0 0;
  font: 500 0.8rem/1.45 var(--font-body);
  color: #c6ced3;
}

/* ---------- foot ---------- */
.gr-tc-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.gr-tc-foot i {
  flex: none;
  width: 14px;
  height: 3px;
  background: var(--accent);
}
.gr-tc-foot p {
  margin: 0;
  font: 700 0.98rem/1.3 var(--font-display);
  letter-spacing: -0.02em;
  color: var(--fg);
}

/* ---------- entrance ---------- */
.gr-teach.is-active .gr-tc-head {
  animation: gr-tc-fade 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-teach.is-active .gr-tc-step {
  animation: gr-tc-row-in 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(60ms + var(--i) * 70ms);
}
.gr-teach.is-active .gr-tc-item {
  animation: gr-tc-side-in 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(240ms + var(--i) * 60ms);
}
.gr-teach.is-active .gr-tc-bar {
  animation: gr-tc-row-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s both;
}
.gr-teach.is-active .gr-tc-foot {
  animation: gr-tc-fade 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) 0.48s both;
}

@keyframes gr-tc-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes gr-tc-row-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes gr-tc-side-in {
  from {
    opacity: 0;
    transform: translateX(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .gr-teach.is-active .gr-tc-head,
  .gr-teach.is-active .gr-tc-step,
  .gr-teach.is-active .gr-tc-item,
  .gr-teach.is-active .gr-tc-bar,
  .gr-teach.is-active .gr-tc-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-teach.is-active .gr-tc-head,
  .gr-teach.is-active .gr-tc-step,
  .gr-teach.is-active .gr-tc-item,
  .gr-teach.is-active .gr-tc-bar,
  .gr-teach.is-active .gr-tc-foot {
    animation: none !important;
  }
}
</style>
