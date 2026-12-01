<template>
  <section class="gr-pf" :class="{ 'is-active': isActive }">
    <header class="gr-pf-head">
      <div class="gr-pf-heading">
        <div class="gr-eyebrow">PAIN POINTS / FIELD RESEARCH / THREE SITES</div>
        <h1 class="gr-pf-title">三块石头<span>·</span>一次走访</h1>
      </div>
      <div class="gr-pf-index">
        <span>从现场痛点到真实需求</span>
        <b>{{ $page }}</b>
      </div>
    </header>

    <div class="gr-pf-grid">
      <div class="gr-pf-pains">
        <div class="gr-pf-colhead">
          <span>PAIN 01 — 03</span>
          <em>必须搬开的三块石头</em>
        </div>

        <article
          v-for="(p, i) in pains"
          :key="p.name"
          class="gr-pf-pain"
          :style="{ '--i': i }"
        >
          <span class="gr-pf-no">0{{ i + 1 }}</span>
          <div class="gr-pf-painbody">
            <div class="gr-pf-name">
              <b>{{ p.name }}</b>
              <span>{{ p.en }}</span>
            </div>
            <p>{{ p.detail }}</p>
          </div>
          <span class="gr-pf-req">{{ p.req }}</span>
        </article>

        <div class="gr-pf-answer">
          让人退到安全区，让机器进到危险区
        </div>
      </div>

      <div class="gr-pf-field">
        <div class="gr-pf-colhead">
          <span>FIELD / 03 SITES</span>
          <em>走进园区，用脚丈量需求</em>
        </div>

        <figure class="gr-pf-photo">
          <img src="/media/s10-3e25e858cb.png" alt="真实厂区：密集巡检点位与消防通道">
          <figcaption>
            <i />
            真实厂区 · 密集点位与消防通道
          </figcaption>
        </figure>

        <div class="gr-pf-findings">
          <article
            v-for="(f, i) in findings"
            :key="f.title"
            class="gr-pf-finding"
            :style="{ '--i': i }"
          >
            <span>0{{ i + 1 }}</span>
            <div>
              <b>{{ f.title }}</b>
              <p>{{ f.desc }}</p>
            </div>
          </article>
        </div>

        <footer class="gr-pf-concl">
          <span>现场结论 / FIELD NOTE</span>
          <strong>需求真实且紧迫</strong>
        </footer>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $page } = useSlideContext()

const pains = [
  {
    name: '人员风险',
    en: 'PERSONNEL RISK',
    detail: '高温、强热辐射、浓烟与坍塌，让救援力量难以靠近核心区',
    req: '机器进危险区',
  },
  {
    name: '指挥盲区',
    en: 'COMMAND BLIND SPOT',
    detail: '断路断网断电叠加烟尘遮挡，指挥端对内部态势近乎盲猜',
    req: '链路自动回传',
  },
  {
    name: '巡检成本',
    en: 'PATROL COST',
    detail: '夜间两轮人工巡检覆盖难，隐患漏检风险长期存在',
    req: '一机多岗覆盖',
  },
]

const findings = [
  { title: '巡检依赖人力', desc: '夜间两轮人工巡查，记录靠纸笔' },
  { title: '隐患点位分散', desc: '厂房、仓储、通道分区多，难以全覆盖' },
  { title: '异常上报滞后', desc: '发现到上报链路长，初期处置被动' },
]
</script>

<style scoped>
.gr-pf {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 14px 56px 12px;
  overflow: hidden;
}

/* ---------- head ---------- */
.gr-pf-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-pf-title {
  margin: 5px 0 0;
  font: 700 1.8rem/1.04 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-pf-title span {
  margin: 0 0.16em;
  color: var(--accent);
}
.gr-pf-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 12px;
  font: 500 0.56rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-pf-index b {
  font: 700 1.85rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.22);
}

/* ---------- grid ---------- */
.gr-pf-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 30px;
  padding-top: 12px;
}

.gr-pf-colhead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}
.gr-pf-colhead span {
  font: 700 0.55rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-pf-colhead em {
  font: 600 0.66rem/1 var(--font-body);
  font-style: normal;
  color: var(--fg-dim);
}

/* ---------- pains ---------- */
.gr-pf-pains {
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gr-pf-pain {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--line);
  transition: background 0.18s ease, transform 0.18s ease;
}
.gr-pf-no {
  font: 700 0.78rem/1 var(--font-mono);
  color: var(--accent);
  letter-spacing: 0.02em;
}
.gr-pf-name {
  display: flex;
  align-items: baseline;
  gap: 9px;
}
.gr-pf-name b {
  font: 700 0.95rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-pf-name span {
  font: 500 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}
.gr-pf-painbody p {
  margin: 4px 0 0;
  font: 500 0.66rem/1.5 var(--font-body);
  color: var(--fg-dim);
}
.gr-pf-req {
  padding: 5px 7px 4px;
  border: 1px solid #39444b;
  font: 600 0.52rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg);
  white-space: nowrap;
}
.gr-pf-answer {
  flex: none;
  margin-top: 9px;
  padding: 7px 0 0 11px;
  border-left: 3px solid var(--accent);
  font: 600 0.68rem/1.4 var(--font-body);
  color: var(--fg);
}

/* ---------- field ---------- */
.gr-pf-field {
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gr-pf-photo {
  position: relative;
  flex: none;
  height: 118px;
  margin: 8px 0 0;
  border: 1px solid #303a41;
  overflow: hidden;
}
.gr-pf-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.82) contrast(1.05) brightness(0.9);
}
.gr-pf-photo figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 4px 8px;
  background: rgba(8, 11, 13, 0.82);
  font: 500 0.52rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: rgba(238, 241, 242, 0.72);
}
.gr-pf-photo figcaption i {
  width: 5px;
  height: 5px;
  background: var(--accent);
}

.gr-pf-findings {
  display: flex;
  flex-direction: column;
  margin-top: 6px;
}
.gr-pf-finding {
  flex: 1;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 9px;
  align-items: baseline;
  padding: 6px 0;
  border-bottom: 1px solid var(--line);
}
.gr-pf-finding > span {
  font: 700 0.62rem/1 var(--font-mono);
  color: var(--accent);
}
.gr-pf-finding b {
  font: 700 0.78rem/1.15 var(--font-display);
}
.gr-pf-finding p {
  margin: 2px 0 0;
  font: 500 0.6rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

.gr-pf-concl {
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding: 6px 9px;
  background: #0b0e10;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.gr-pf-concl span {
  font: 600 0.5rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-pf-concl strong {
  font: 700 0.8rem/1.1 var(--font-display);
  color: var(--fg);
}

/* ---------- motion ---------- */
.gr-pf.is-active .gr-pf-title,
.gr-pf.is-active .gr-pf-index {
  animation: gr-pf-fade 0.4s ease both;
}
.gr-pf.is-active .gr-pf-pain {
  animation: gr-pf-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(90ms + var(--i) * 80ms);
}
.gr-pf.is-active .gr-pf-finding {
  animation: gr-pf-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(160ms + var(--i) * 80ms);
}
.gr-pf.is-active .gr-pf-photo {
  animation: gr-pf-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}
@keyframes gr-pf-in {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-pf-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (hover: hover) {
  .gr-pf-pain:hover {
    background: #111518;
    transform: translateX(4px);
  }
}

@media print {
  .gr-pf-title,
  .gr-pf-index,
  .gr-pf-pain,
  .gr-pf-finding,
  .gr-pf-photo {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-pf-title,
  .gr-pf-index,
  .gr-pf-pain,
  .gr-pf-finding,
  .gr-pf-photo {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
