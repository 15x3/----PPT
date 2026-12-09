<template>
  <section class="gsv" :class="{ 'is-active': isActive }">
    <header class="gsv-head">
      <div class="gsv-heading">
        <h1 class="gsv-title">走访、查证、追问</h1>
        <p class="gsv-sub">三个现场，换来四个判断</p>
      </div>
      <div class="gsv-index">
        <span>FIELDWORK LOG</span>
        <b>03</b>
      </div>
    </header>

    <div class="gsv-body">
      <ol class="gsv-records">
        <li v-for="(r, i) in records" :key="r.no" :style="{ '--i': i }">
          <div class="gsv-row-h">
            <em class="gsv-no">{{ r.no }}</em>
            <b class="gsv-type">{{ r.type }}</b>
            <span class="gsv-en">{{ r.en }}</span>
          </div>

          <p class="gsv-obj">
            <span class="gsv-obj-k">对象</span>
            <span class="gsv-obj-v">
              <template v-if="r.docs">
                <span v-for="d in r.docs" :key="d" class="gsv-doc">{{ d }}</span>
              </template>
              <template v-else>{{ r.target }}</template>
            </span>
          </p>

          <p class="gsv-what">{{ r.what }}</p>
        </li>
      </ol>

      <aside class="gsv-shots" aria-label="现场照片位">
        <GrSlot
          label="照片位 · 进厂走访"
          note="手机拍摄即可"
          kicker="PHOTO 01"
          ratio="4 / 3"
        />
        <GrSlot
          label="照片位 · 座谈与记录"
          note="手机拍摄即可"
          kicker="PHOTO 02"
          ratio="3 / 2"
        />
      </aside>
    </div>

    <footer class="gsv-foot">
      <i />
      <p>调研回来的不是三个感想，是<span class="gsv-hl">四个</span>必须先解决的问题</p>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

type SurveyRecord = {
  no: string
  type: string
  en: string
  target?: string
  docs?: string[]
  what: string
}

const records: SurveyRecord[] = [
  {
    no: '01',
    type: '进厂走访',
    en: 'SITE VISIT',
    target: '［待补：企业名 · 日期］',
    what: '车间通道狭窄、可燃物堆放密集，夜间只能靠人工两轮巡查。',
  },
  {
    no: '02',
    type: '公开报道',
    en: 'PRESS',
    target: '泉州市政府新闻发布会（2026.07）',
    what: '消防车进不去，浓烟里看不清火点。',
  },
  {
    no: '03',
    type: '文件查证',
    en: 'DOCUMENTS',
    docs: [
      '《关于加快应急机器人发展的指导意见》',
      '《现代化应急体系建设“十五五”规划》',
      '《安全生产治本攻坚三年行动方案》',
    ],
    what: '国家明确要求“机器人减人换人”、机械化换人、自动化减人。',
  },
]
</script>

<style scoped>
/* 980 × 551 canvas, chrome on: usable band is 417px tall.
   Header 65 + body 308 + footer 37. The two slots (147 + 131 + 10 gap)
   are the height driver for the right column; records drive the left. */
.gsv {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 4px 56px 3px;
  box-sizing: border-box;
}

/* ---------- head ---------- */
.gsv-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gsv-heading { min-width: 0; }
.gsv-title {
  margin: 0;
  font: 700 1.5rem/1.12 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.gsv-sub {
  margin: 4px 0 0;
  font: 500 0.8rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gsv-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 12px;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gsv-index b {
  font: 700 1.9rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.22);
}

/* ---------- body ---------- */
.gsv-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 196px;
  gap: 44px;
  padding: 12px 0 0;
}

/* ---------- three records ---------- */
.gsv-records {
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}
.gsv-records li {
  padding: 4px 0;
  border-top: 1px solid var(--line);
}
.gsv-records li:first-child { border-top: 0; }
.gsv-records li:last-child { border-bottom: 1px solid var(--line); }

.gsv-row-h {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}
.gsv-no {
  flex: none;
  font: 700 1.05rem/1 var(--font-mono);
  font-style: normal;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  color: var(--accent);
}
.gsv-type {
  font: 700 0.9rem/1.3 var(--font-body);
  color: var(--fg);
}
.gsv-en {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #79858d;
  white-space: nowrap;
}

.gsv-obj {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 4px 0 0;
  min-width: 0;
}
.gsv-obj-k {
  flex: none;
  font: 500 0.78rem/1.4 var(--font-mono);
  letter-spacing: 0.08em;
  color: #7e8991;
}
.gsv-obj-v {
  min-width: 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: #b9c2c8;
}
.gsv-doc {
  display: block;
  line-height: 1.3;
  white-space: nowrap;
}

.gsv-what {
  margin: 4px 0 0;
  font: 500 0.84rem/1.42 var(--font-body);
  color: var(--fg);
}

/* ---------- photo slots ---------- */
.gsv-shots {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
}
.gsv-shots :deep(.gr-slot) {
  flex: none;
  padding-bottom: 1.3rem;
}

/* ---------- foot ---------- */
.gsv-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 11px;
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
}
.gsv-foot i {
  flex: none;
  width: 3px;
  height: 15px;
  background: var(--accent);
}
.gsv-foot p {
  margin: 0;
  font: 500 0.86rem/1.4 var(--font-body);
  color: var(--fg);
}
.gsv-hl {
  color: var(--accent);
  font-weight: 700;
}

/* ---------- entrance ---------- */
.gsv.is-active .gsv-records > li {
  animation: gsv-row-in 0.46s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(70ms + var(--i, 0) * 90ms);
}
.gsv.is-active .gsv-shots :deep(.gr-slot) {
  animation: gsv-slot-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gsv.is-active .gsv-shots :deep(.gr-slot:first-of-type) { animation-delay: 180ms; }
.gsv.is-active .gsv-shots :deep(.gr-slot:last-of-type) { animation-delay: 270ms; }
.gsv.is-active .gsv-foot {
  animation: gsv-foot-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 380ms both;
}

@keyframes gsv-row-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: none; }
}
@keyframes gsv-slot-in {
  from { opacity: 0; clip-path: inset(0 0 100% 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes gsv-foot-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

/* ---------- fallbacks: always show the finished state ---------- */
@media print {
  .gsv.is-active .gsv-records > li,
  .gsv.is-active .gsv-shots :deep(.gr-slot),
  .gsv.is-active .gsv-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gsv.is-active .gsv-records > li,
  .gsv.is-active .gsv-shots :deep(.gr-slot),
  .gsv.is-active .gsv-foot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
