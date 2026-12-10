<template>
  <div class="gr-req" :class="{ 'is-active': isActive }">
    <p class="gr-req-kicker"><i aria-hidden="true" /><b>06</b><span>设计目标</span></p>

    <div class="gr-req-grid">
      <article
        v-for="(r, i) in needs"
        :key="r.no"
        class="gr-req-card"
        :class="{ on: step >= i + 1 }"
        :style="{ '--i': i }"
      >
        <span class="gr-req-no">{{ r.no }}</span>
        <h2 class="gr-req-key">{{ r.key }}</h2>
        <p class="gr-req-desc">{{ r.desc }}</p>
      </article>
    </div>

    <footer class="gr-req-foot">
      <p class="gr-req-line">
        <span>进得去</span>
        <i aria-hidden="true">→</i>
        <span>看得见</span>
        <i aria-hidden="true">→</i>
        <span>传得回</span>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $clicks } = useSlideContext()
const step = computed(() => Number($clicks.value ?? 0) + 1)

const needs = [
  {
    no: '01',
    key: '体型小、越障强',
    desc: '能跨过台阶、穿过狭窄通道',
  },
  {
    no: '02',
    key: '带出火点与通道',
    desc: '进入复杂环境，把火点位置和通道布局带出来',
  },
  {
    no: '03',
    key: '接入其它视频流',
    desc: '借助厂房摄像头识别火情',
  },
  {
    no: '04',
    key: '断网仍能回传',
    desc: '外部互联网中断时，信息仍能送回操作端',
  },
]
</script>

<style scoped>
/* 980 x 551 canvas, body under the chrome = 417px tall */
.gr-req {
  box-sizing: border-box;
  height: 100%;
  padding: 10px 56px 8px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 12px;
  font-family: var(--font-body);
  color: var(--fg);
}

/* ---------- kicker ---------- */
.gr-req-kicker {
  max-width: none;
  width: 100%;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}
.gr-req-kicker i { width: 30px; height: 3px; background: var(--accent); }
.gr-req-kicker b {
  font: 700 1.05rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gr-req-kicker span {
  font: 700 1.42rem/1.15 var(--font-display);
  letter-spacing: -0.02em;
  color: #eef1f2;
}

/* ---------- head ---------- */
.gr-req-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}

.gr-req-title {
  margin: 2px 0 0;
  font: 700 1.6rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}

.gr-req-title em {
  font-style: normal;
  color: var(--accent);
}

.gr-req-sub {
  margin: 6px 0 0;
  font: 500 0.8rem/1.4 var(--font-body);
  letter-spacing: 0.01em;
  color: var(--fg-dim);
}

.gr-req-ticks {
  display: flex;
  gap: 6px;
  padding-bottom: 2px;
}

.gr-req-ticks i {
  width: 9px;
  height: 9px;
  border: 1px solid var(--accent);
}

.gr-req-ticks i:first-child {
  background: var(--accent);
}

/* ---------- 2 x 2 cards ---------- */
.gr-req-grid {
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.gr-req-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 12px 16px;
  --blind: 0px;
  -webkit-mask-image: repeating-linear-gradient(
    180deg,
    #000 0 var(--blind),
    transparent var(--blind) calc(var(--blind) * 2)
  );
  mask-image: repeating-linear-gradient(
    180deg,
    #000 0 var(--blind),
    transparent var(--blind) calc(var(--blind) * 2)
  );
  background: #171e22;
  border: 1px solid var(--line);
}

.gr-req-no {
  font: 700 1.55rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--accent);
}

.gr-req-key {
  margin: 4px 0 0;
  font: 700 0.98rem/1.2 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}

.gr-req-desc {
  margin: 6px 0 0;
  font: 500 0.8rem/1.4 var(--font-body);
  color: var(--fg-dim);
  text-wrap: pretty;
}

/* ---------- full-width summary bar ---------- */
.gr-req-foot {
  position: relative;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  background: #171e22;
}

.gr-req-foot::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--accent);
}

.gr-req-line {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  font: 700 1.06rem/1 var(--font-display);
  letter-spacing: 0.02em;
  color: var(--fg);
}

.gr-req-line i {
  font: 700 0.9rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0;
  color: var(--accent);
}

/* ---------- entrance ---------- */
.gr-req-head,
.gr-req-card,
.gr-req-foot {
  opacity: 0;
}

.gr-req.is-active .gr-req-head {
  animation: gr-req-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.gr-req-card.on {
  animation: gr-req-blind 1.15s cubic-bezier(0.32, 0, 0.24, 1) both;
}
@keyframes gr-req-blind {
  from { --blind: 0px; opacity: 0.9; }
  to { --blind: 260px; opacity: 1; }
}

.gr-req.is-active .gr-req-foot {
  animation: gr-req-in 0.38s cubic-bezier(0.2, 0.8, 0.2, 1) 400ms both;
}

@keyframes gr-req-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@property --blind {
  syntax: '<length>';
  inherits: false;
  initial-value: 0px;
}

@media (prefers-reduced-motion: reduce) {
  .gr-req-card { --blind: 200px !important; }
  .gr-req-head,
  .gr-req-card,
  .gr-req-foot {
    opacity: 1 !important;
    animation: none !important;
    transform: none !important;
  }
}

@media print {
  .gr-req-card { --blind: 200px !important; }
  .gr-req-head,
  .gr-req-card,
  .gr-req-foot {
    opacity: 1 !important;
    animation: none !important;
    transform: none !important;
  }
}
</style>
