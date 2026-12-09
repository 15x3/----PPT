<template>
  <div class="gr-dp" :class="{ 'is-active': isActive }">
    <header class="gr-dp-head">
      <h2 class="gr-dp-title">同一段画面：原图 <i>→</i> 检测 <i>→</i> 告警</h2>
      <p class="gr-dp-sub">画面自己拍，模型跑在 RDK 本地，不走云端</p>
    </header>

    <section class="gr-dp-cards" aria-label="同一段画面的三张截图">
      <article
        v-for="(s, i) in shots"
        :key="s.no"
        class="gr-dp-card"
        :class="{ core: s.core }"
        :style="{ '--i': i }"
      >
        <div class="gr-dp-slot">
          <GrSlot
            :label="s.slotLabel"
            :note="note"
            :kicker="s.kicker"
            ratio="16 / 9"
          />
        </div>

        <div class="gr-dp-cap">
          <div class="gr-dp-name">
            <em>{{ s.no }}</em>
            <b>{{ s.name }}</b>
            <span class="gr-dp-tag">{{ s.tag }}</span>
          </div>
          <p class="gr-dp-desc">{{ s.desc }}</p>
        </div>

        <span v-if="i < shots.length - 1" class="gr-dp-link" aria-hidden="true" />
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

interface Shot {
  no: string
  name: string
  tag: string
  kicker: string
  slotLabel: string
  desc: string
  core?: boolean
}

const isActive = useIsSlideActive()

// one frame, three checkpoints: raw photo → boxed detection → dashboard alarm
const shots: Shot[] = [
  {
    no: '01',
    name: '手机实拍原图',
    tag: 'RAW',
    kicker: 'PHONE / RAW',
    slotLabel: '厂房内手机实拍，画面含明火',
    desc: '厂房、仓库里用手机拍的画面，火焰用可控明火模拟',
  },
  {
    no: '02',
    name: 'YOLO 检测框',
    tag: 'YOLO',
    kicker: 'YOLO / BOX',
    slotLabel: '火焰框线与置信度百分比',
    desc: '框出火焰区域，标出置信度',
    core: true,
  },
  {
    no: '03',
    name: '看板告警',
    tag: 'ALERT',
    kicker: 'DASH / ALERT',
    slotLabel: '看板告警弹窗全屏',
    desc: '检测结果推到看板，告警弹出',
  },
]

const note = '赛前替换为实测截图'
</script>

<style scoped>
/* 980×551 canvas, body 417px tall — rows: head 56 / cards 239 / band 52 / foot 22 */
.gr-dp {
  display: grid;
  grid-template-rows: 56px minmax(0, 1fr);
  gap: 8px;
  height: 100%;
  padding: 14px 56px 10px;
  box-sizing: border-box;
  overflow: hidden;
}

/* ---------------- head ---------------- */
.gr-dp-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
  opacity: 0;
}
.gr-dp-title {
  margin: 0;
  font: 700 1.68rem/1.05 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-dp-title i {
  padding: 0 3px;
  font-style: normal;
  font-size: 0.92em;
  color: var(--accent);
}
.gr-dp .gr-dp-sub {
  max-width: 344px;
  padding-bottom: 1px;
  margin: 0;
  font: 500 0.78rem/1.5 var(--font-body);
  color: var(--fg-dim);
  text-align: right;
}

/* ---------------- three frames ---------------- */
.gr-dp-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  align-items: center;
  min-height: 0;
}
.gr-dp-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  opacity: 0;
}
.gr-dp-slot {
  position: relative;
}

/* the middle frame is the page's focus: one hairline, nothing else */
.gr-dp-card.core .gr-dp-slot::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -4px;
  height: 2px;
  background: var(--accent);
}

.gr-dp-cap {
  margin-top: 8px;
  min-height: 62px;
}
.gr-dp-name {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gr-dp-name em {
  font: 700 0.7rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}
.gr-dp-name b {
  font: 700 0.86rem/1.15 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gr-dp-tag {
  margin-left: auto;
  font: 600 0.66rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #616d76;
}
.gr-dp .gr-dp-desc {
  margin: 5px 0 0;
  padding-left: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.gr-dp-card.core .gr-dp-name em,
.gr-dp-card.core .gr-dp-name b {
  color: var(--accent);
}
.gr-dp-card.core .gr-dp-tag {
  color: rgba(255, 154, 118, 0.85);
}
.gr-dp-card.core .gr-dp-desc {
  color: #cfd6da;
}

/* frame-to-frame connector, sits in the 16px gutter */
.gr-dp-link {
  position: absolute;
  top: 77px;
  right: -16px;
  width: 16px;
  height: 1px;
  background: rgba(255, 90, 31, 0.5);
  transform-origin: left center;
  opacity: 0;
}
.gr-dp-link::after {
  content: '';
  position: absolute;
  right: 0;
  top: -3px;
  border-left: 5px solid rgba(255, 90, 31, 0.5);
  border-top: 3.5px solid transparent;
  border-bottom: 3.5px solid transparent;
}

/* ---------------- motion ---------------- */
.gr-dp.is-active .gr-dp-head {
  animation: gr-dp-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-dp.is-active .gr-dp-card {
  animation: gr-dp-in 0.44s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(80ms + var(--i) * 90ms);
}
.gr-dp.is-active .gr-dp-link {
  animation: gr-dp-link-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(260ms + var(--i) * 90ms);
}@keyframes gr-dp-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}@keyframes gr-dp-link-in {
  from { opacity: 0; transform: scaleX(0); }
  to { opacity: 1; transform: scaleX(1); }
}

/* ---------------- fallbacks ---------------- */
@media print {
  .gr-dp-head,
  .gr-dp-card,
  .gr-dp-link {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-dp.is-active .gr-dp-head,
  .gr-dp.is-active .gr-dp-card,
  .gr-dp.is-active .gr-dp-link {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
