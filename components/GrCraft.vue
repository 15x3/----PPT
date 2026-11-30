<template>
  <div class="gr-craft" :class="{ 'is-active': isActive }">
    <img class="gr-cr-bg" src="/media/s04-6f41376304.png" alt="" draggable="false" />
    <div class="gr-cr-scrim" aria-hidden="true" />
    <div class="gr-cr-caption">FIELD / WORKSHOP · 2026</div>

    <div class="gr-cr-inner">
      <section class="gr-cr-left">
        <div class="gr-cr-bar" aria-hidden="true" />
        <div class="gr-eyebrow">TEAM GROWTH / 队伍成长</div>
        <h1 class="gr-cr-title">
          把论文写在车间里<br />
          <span>把技能用在安全上</span>
        </h1>

        <div class="gr-cr-stats">
          <div v-for="(s, i) in stats" :key="s.label" class="gr-cr-stat" :style="{ '--i': i }">
            <div class="gr-cr-num">{{ s.value }}<em>{{ s.unit }}</em></div>
            <div class="gr-cr-label">{{ s.label }}</div>
          </div>
        </div>
      </section>

      <aside class="gr-cr-aside">
        <div class="gr-cr-quote">每一次摔倒与重启，都是技能的积累</div>
        <p class="gr-cr-body">
          学校出技术、企业出场景：从需求调研、场景测试到成果验收，企业师傅全程参与
        </p>
        <div class="gr-cr-credit"><i />合作企业安全部门指导与肯定</div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

const stats = [
  { value: '上千', unit: '次', label: '累计调试代码' },
  { value: '3000+', unit: '张', label: '采集标注图像' },
  { value: '10+', unit: '份', label: '形成技术文档' },
]
</script>

<style scoped>
.gr-craft {
  position: relative;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: stretch;
  padding: 30px 56px 26px;
  background: var(--ink);
}

/* ---------- photographic ground ---------- */
.gr-cr-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 64% 52%;
  opacity: 0.82;
  filter: saturate(0.78) contrast(1.08);
}
.gr-cr-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.98) 0%, rgba(7, 9, 10, 0.92) 40%, rgba(7, 9, 10, 0.42) 70%, rgba(7, 9, 10, 0.2) 100%),
    linear-gradient(0deg, rgba(7, 9, 10, 0.7) 0%, transparent 46%, rgba(7, 9, 10, 0.35) 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

/* ---------- split ---------- */
.gr-cr-inner {
  position: relative;
  z-index: 2;
  flex: 1;
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  grid-template-rows: 1fr;
  gap: 44px;
  align-items: stretch;
}
.gr-cr-left {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.gr-cr-bar {
  width: 34px;
  height: 3px;
  margin-bottom: 14px;
  background: var(--accent);
}
.gr-cr-title {
  margin: 9px 0 0;
  font: 700 2.36rem/1.16 var(--font-display);
  letter-spacing: -0.045em;
}
.gr-cr-title span {
  color: var(--fg);
}

/* ---------- three oversized numbers ---------- */
.gr-cr-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 28px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}
.gr-cr-stat {
  min-width: 0;
  padding-right: 14px;
}
.gr-cr-stat + .gr-cr-stat {
  padding-left: 20px;
  border-left: 1px solid rgba(255, 255, 255, 0.14);
}
.gr-cr-num {
  font: 700 2.4rem/1 var(--font-mono);
  letter-spacing: -0.055em;
  white-space: nowrap;
}
.gr-cr-num em {
  margin-left: 4px;
  font-style: normal;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent);
}
.gr-cr-label {
  margin-top: 8px;
  font: 500 0.6rem/1.4 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- aside ---------- */
.gr-cr-aside {
  align-self: end;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 14px;
  padding: 18px 20px 16px;
  border-left: 2px solid var(--accent);
  background: rgba(7, 9, 10, 0.62);
  backdrop-filter: blur(2px);
}
.gr-cr-quote {
  font: 700 1.04rem/1.62 var(--font-display);
  letter-spacing: -0.015em;
}
.gr-cr-quote::before {
  content: '';
  display: block;
  width: 22px;
  height: 2px;
  margin-bottom: 12px;
  background: var(--accent);
}
.gr-cr-body {
  margin: 0;
  font: 500 0.7rem/1.82 var(--font-body);
  color: #b6bfc5;
}
.gr-cr-credit {
  display: flex;
  align-items: center;
  margin-top: 8px;
  padding-top: 13px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font: 500 0.56rem/1.4 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gr-cr-credit i {
  flex: none;
  width: 5px;
  height: 5px;
  margin-right: 8px;
  background: var(--accent);
}

.gr-cr-caption {
  position: absolute;
  right: 56px;
  top: 30px;
  z-index: 3;
  font: 600 0.54rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: rgba(238, 241, 242, 0.55);
}

/* ---------- entrance ---------- */
.gr-craft.is-active .gr-cr-left {
  animation: gr-cr-in 0.52s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-craft.is-active .gr-cr-aside {
  animation: gr-cr-fade 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.16s both;
}
@keyframes gr-cr-in {
  from {
    opacity: 0;
    transform: translateX(-16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes gr-cr-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media print {
  .gr-craft.is-active .gr-cr-left,
  .gr-craft.is-active .gr-cr-aside {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-craft.is-active .gr-cr-left,
  .gr-craft.is-active .gr-cr-aside {
    animation: none !important;
  }
}
</style>
