<template>
  <div class="gr-cmp" :class="{ 'is-active': isActive }">
    <header class="gr-cmp-head">
      <h1 class="gr-cmp-title">改造前后，<em>四组数字</em></h1>
      <p class="gr-cmp-sub">同一套口径，改前改后各算一遍</p>
    </header>

    <div class="gr-cmp-table" role="table" aria-label="改造前后四组数字对比">
      <div class="gr-cmp-row gr-cmp-th" role="row">
        <span role="columnheader">指标</span>
        <span role="columnheader">改造前</span>
        <span role="columnheader">改造后</span>
        <span class="gr-cmp-th-chg" role="columnheader"><i aria-hidden="true" />变化</span>
      </div>

      <div
        v-for="(r, i) in rows"
        :key="r.label"
        class="gr-cmp-row gr-cmp-tr"
        :class="{ hero: r.hero }"
        role="row"
        :style="{ '--i': i }"
      >
        <h2 class="gr-cmp-key" role="cell">{{ r.label }}</h2>
        <p class="gr-cmp-before" :class="{ 'is-pending': r.pending }" role="cell">{{ r.before }}</p>
        <p class="gr-cmp-after" role="cell">{{ r.after }}</p>
        <p class="gr-cmp-chg" role="cell">
          <span v-if="r.pre" class="gr-cmp-pre">{{ r.pre }}</span>
          <strong>{{ r.main }}</strong>
          <em v-if="r.post">{{ r.post }}</em>
        </p>
      </div>
    </div>

    <p class="gr-cmp-src">
      <i aria-hidden="true" />口径：中型园区 · 四足替代人工夜间两轮巡检 · 项目自测，赛前替换为实测值
    </p>

    <footer class="gr-cmp-foot">
      <span class="gr-cmp-foot-tag">结论</span>
      <p>评委记住的不是 92.6%，<strong>是「省了 12 万、快了几分钟」。</strong></p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

/**
 * 四行对比：before / after 照抄项目已有口径；
 * 变化列的 pre + main + post 拼成一句短话，main 是放大加橙的那一段。
 * 年巡检成本的人工侧口径还没核过，先挂 ［待核］，不填 24 万。
 */
const rows = [
  {
    label: '夜间巡视频次',
    before: '2 轮 / 夜（人工）',
    after: '连续巡检（机器狗）',
    pre: '2 轮 / 夜 →',
    main: '不停',
    post: '',
    pending: false,
  },
  {
    label: '发现火情',
    before: '人工发现、层层上报（分钟级）',
    after: '边缘检测 → 看板告警',
    pre: '分钟级 →',
    main: '1.8',
    post: '秒',
    pending: false,
  },
  {
    label: '可达区域',
    before: '人工不敢进的区域',
    after: '机器狗进入侦察',
    pre: '不敢进 →',
    main: '能进',
    post: '',
    pending: false,
  },
  {
    label: '年巡检成本',
    before: '［待核：人工夜巡成本］',
    after: '机器人巡检',
    pre: '年省',
    main: '12',
    post: '万',
    pending: true,
    hero: true,
  },
]
</script>

<style scoped>
.gr-cmp {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 15px 56px 12px;
}

/* ---------- head ---------- */
.gr-cmp-head {
  flex: none;
  padding-bottom: 8px;
}
.gr-cmp-title {
  margin: 0;
  font: 700 1.95rem/1.04 var(--font-display);
  letter-spacing: -0.04em;
}
.gr-cmp-title em {
  font-style: normal;
  color: var(--accent);
}
.gr-cmp-sub {
  margin: 5px 0 0;
  font: 500 0.82rem/1.3 var(--font-body);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
}

/* ---------- table ---------- */
.gr-cmp-table {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-rows: 26px repeat(3, minmax(0, 1fr)) 1.45fr;
  margin-top: 10px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}

.gr-cmp-row {
  display: grid;
  grid-template-columns: 0.98fr 1.74fr 1.46fr 1.42fr;
  align-items: center;
  border-top: 1px solid var(--line);
}
.gr-cmp-row:first-child {
  border-top: 0;
}

/* header */
.gr-cmp-th > span {
  padding: 0 14px;
  font: 700 0.8rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}
.gr-cmp-th > span:first-child {
  padding-left: 0;
}
.gr-cmp-th > .gr-cmp-th-chg {
  display: flex;
  align-items: center;
  gap: 7px;
  border-left: 1px solid var(--line);
  color: var(--accent);
}
.gr-cmp-th-chg i {
  width: 12px;
  height: 2px;
  background: var(--accent);
}

/* metric name */
.gr-cmp-key {
  margin: 0;
  padding-right: 14px;
  font: 700 1rem/1.2 var(--font-display);
  letter-spacing: -0.015em;
  color: var(--fg);
}

/* before / after */
.gr-cmp-before,
.gr-cmp-after {
  margin: 0;
  padding: 0 14px;
  font: 500 0.84rem/1.38 var(--font-body);
  border-left: 1px solid var(--line);
  text-wrap: balance;
}
.gr-cmp-before {
  color: var(--fg-dim);
}
.gr-cmp-after {
  color: #cdd5d9;
}

/* pending marker: dashed rule, no invented figure */
.is-pending {
  color: #b09a8d;
  text-decoration: underline dashed #785b4d;
  text-underline-offset: 4px;
}

/* the savings row is the page's hero: taller, tinted, bigger number */
.gr-cmp-tr.hero {
  border-top: 1px solid rgba(255, 90, 31, 0.5);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.12), rgba(255, 90, 31, 0.02) 72%);
}
.gr-cmp-tr.hero .gr-cmp-key {
  color: var(--accent);
}
.gr-cmp-tr.hero .gr-cmp-pre {
  font-size: 0.9rem;
  color: var(--fg);
}
.gr-cmp-tr.hero .gr-cmp-chg strong {
  font-size: 3.2rem;
}
.gr-cmp-tr.hero .gr-cmp-chg em {
  font-size: 1.3rem;
}

/* change column — the page's one loud element */
.gr-cmp-chg {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin: 0;
  padding: 0 14px;
  border-left: 1px solid var(--line);
  white-space: nowrap;
}
.gr-cmp-pre {
  font: 500 0.82rem/1.2 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
}
.gr-cmp-chg strong {
  font: 700 2.15rem/0.94 var(--font-mono);
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
}
.gr-cmp-chg em {
  font-style: normal;
  font: 700 0.86rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--accent);
}

/* ---------- source ---------- */
.gr-cmp-src {
  flex: none;
  display: flex;
  align-items: center;
  margin: 8px 0 0;
  font: 500 0.78rem/1.3 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg-dim);
}
.gr-cmp-src i {
  flex: none;
  width: 5px;
  height: 5px;
  margin-right: 9px;
  background: var(--accent);
}

/* ---------- foot ---------- */
.gr-cmp-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.gr-cmp-foot-tag {
  flex: none;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-cmp-foot p {
  margin: 0;
  font: 500 0.92rem/1.35 var(--font-display);
  letter-spacing: -0.01em;
  color: #b9c2c7;
}
.gr-cmp-foot strong {
  font-weight: 700;
  color: var(--fg);
}

/* ---------- entrance ---------- */
.gr-cmp.is-active .gr-cmp-head {
  animation: gr-cmp-head-in 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-cmp.is-active .gr-cmp-tr {
  animation: gr-cmp-row-in 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(70ms + var(--i) * 60ms);
}
.gr-cmp.is-active .gr-cmp-foot {
  animation: gr-cmp-head-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) 0.34s both;
}

@keyframes gr-cmp-head-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes gr-cmp-row-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .gr-cmp.is-active .gr-cmp-head,
  .gr-cmp.is-active .gr-cmp-tr,
  .gr-cmp.is-active .gr-cmp-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-cmp.is-active .gr-cmp-head,
  .gr-cmp.is-active .gr-cmp-tr,
  .gr-cmp.is-active .gr-cmp-foot {
    animation: none !important;
  }
}
</style>
