<template>
  <section class="gr-research" :class="{ 'is-active': isActive }">
    <header class="gr-research-head">
      <div class="gr-research-heading">
        <div class="gr-eyebrow">FIELD RESEARCH / THREE SITES</div>
        <h1 class="gr-research-title">走进园区，用脚丈量需求<span>.</span></h1>
      </div>
      <div class="gr-research-index">
        <span>WALK / LISTEN / RECORD</span>
        <b>{{ $page }}</b>
      </div>
    </header>

    <div class="gr-research-grid">
      <figure class="gr-research-photo">
        <img src="/media/s10-3e25e858cb.png" alt="真实厂区：密集巡检点位与消防通道">
        <span class="gr-research-photo-tag">SITE 10 / FIELD PHOTO</span>
        <figcaption class="gr-research-caption">
          <i aria-hidden="true" />
          <span>真实厂区：密集巡检点位与消防通道</span>
          <span class="gr-research-caption-code">S10</span>
        </figcaption>
      </figure>

      <div class="gr-research-panel">
        <div class="gr-research-panel-head">
          <h2>三家企业 · 三类现状</h2>
          <span>OBSERVED / 03</span>
        </div>

        <div class="gr-research-sites" aria-label="三家企业走访信息">
          <span class="gr-research-sites-label">三家企业 / ENTERPRISES</span>
          <span class="gr-research-sites-note">企业名称以 A / B / C 代称</span>
          <div class="gr-research-slots">
            <span>企业 A</span>
            <span>企业 B</span>
            <span>企业 C</span>
          </div>
        </div>

        <div class="gr-research-list">
          <article
            v-for="(item, i) in findings"
            :key="item.title"
            class="gr-research-row"
            :style="{ '--i': i }"
          >
            <span class="gr-research-no">0{{ i + 1 }}</span>
            <div class="gr-research-row-body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
            <span class="gr-research-mark" aria-hidden="true"><i /></span>
          </article>
        </div>
      </div>
    </div>

    <footer class="gr-research-conclusion">
      <span class="gr-research-conclusion-tag">现场结论 / FIELD NOTE</span>
      <strong>现场结论：需求真实且紧迫</strong>
      <span class="gr-research-conclusion-meta">THREE ENTERPRISES · THREE GAPS</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $page } = useSlideContext()

const findings = [
  {
    title: '巡检依赖人力',
    desc: '夜间两轮人工巡查，记录靠纸笔',
  },
  {
    title: '隐患点位分散',
    desc: '厂房、仓储、通道分区多，难以全覆盖',
  },
  {
    title: '异常上报滞后',
    desc: '发现到上报链路长，初期处置被动',
  },
]
</script>

<style scoped>
.gr-research {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 56px 17px;
}

.gr-research-head {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}

.gr-research-heading { min-width: 0; }

.gr-research-title {
  margin: 5px 0 0;
  font-family: var(--font-display);
  font-size: 2.08rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.gr-research-title span { color: var(--accent); }

.gr-research-index {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 13px;
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}
.gr-research-index b {
  font: 700 1.9rem/0.9 var(--font-display);
  letter-spacing: -0.04em;
  color: rgba(238, 241, 242, 0.22);
}

.gr-research-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 46% minmax(0, 1fr);
  gap: 27px;
  padding-top: 13px;
}

.gr-research-photo {
  position: relative;
  min-width: 0;
  min-height: 0;
  margin: 0;
  overflow: hidden;
  background: #171e22;
  border: 1px solid #424e56;
  border-left: 3px solid var(--accent);
}
.gr-research-photo::before {
  content: '';
  position: absolute;
  z-index: 2;
  top: 0;
  right: 0;
  width: 74px;
  height: 3px;
  background: var(--accent);
}
.gr-research-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 48%;
  filter: saturate(0.76) contrast(1.08) brightness(0.73);
}
.gr-research-photo-tag {
  position: absolute;
  z-index: 3;
  top: 12px;
  left: 12px;
  padding: 5px 8px 4px;
  background: #15171a;
  border: 1px solid #4e5b65;
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg);
}
.gr-research-caption {
  position: absolute;
  z-index: 3;
  left: 0;
  right: 0;
  bottom: 0;
  min-height: 44px;
  display: grid;
  grid-template-columns: 3px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 0 14px;
  background: #15171a;
  border-top: 1px solid #4e5b65;
  font: 500 0.68rem/1.35 var(--font-mono);
  letter-spacing: 0.05em;
  color: var(--fg);
}
.gr-research-caption i {
  align-self: stretch;
  width: 3px;
  background: var(--accent);
}
.gr-research-caption-code {
  font-size: 0.58rem;
  letter-spacing: 0.16em;
  color: var(--fg-dim);
}

.gr-research-panel {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gr-research-panel-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-research-panel-head h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-research-panel-head span {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-research-sites {
  flex: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 3px 12px;
  margin-top: 9px;
  padding: 7px 10px 8px;
  background: #181c21;
  border: 1px solid var(--line);
}
.gr-research-sites-label {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--accent);
}
.gr-research-sites-note {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-research-slots {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 4px;
  padding-top: 5px;
  border-top: 1px solid #283138;
}
.gr-research-slots span {
  padding-left: 9px;
  border-left: 1px solid var(--line);
  font: 500 0.68rem/1.25 var(--font-mono);
  letter-spacing: 0.03em;
  color: rgba(238, 241, 242, 0.64);
}
.gr-research-slots span:first-child {
  padding-left: 0;
  border-left: 0;
}

.gr-research-list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 8px;
}
.gr-research-row {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) 22px;
  align-items: center;
  gap: 8px;
  padding: 7px 0;
  border-top: 1px solid var(--line);
}
.gr-research-row:first-child { border-top: 0; }
.gr-research-no {
  align-self: start;
  padding-top: 3px;
  font: 700 0.62rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.gr-research-row-body h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
}
.gr-research-row-body p {
  margin: 3px 0 0;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
}
.gr-research-mark {
  position: relative;
  width: 22px;
  height: 10px;
  align-self: center;
}
.gr-research-mark::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 16px;
  height: 1px;
  background: #4e5b65;
}
.gr-research-mark::after {
  content: '';
  position: absolute;
  right: 0;
  top: calc(50% - 3px);
  width: 6px;
  height: 6px;
  border-top: 1px solid var(--accent);
  border-right: 1px solid var(--accent);
  transform: rotate(45deg);
}

.gr-research-conclusion {
  flex: none;
  min-height: 43px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  margin-top: 12px;
  padding: 6px 12px 6px 0;
  border-top: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  padding-left: 14px;
}
.gr-research-conclusion-tag {
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-research-conclusion strong {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.gr-research-conclusion-meta {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  white-space: nowrap;
}

.gr-research.is-active .gr-research-photo {
  animation: gr-research-photo-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-research.is-active .gr-research-panel-head,
.gr-research.is-active .gr-research-sites {
  animation: gr-research-rise 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 130ms;
}
.gr-research.is-active .gr-research-sites { animation-delay: 190ms; }
.gr-research.is-active .gr-research-row {
  animation: gr-research-rise 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(260ms + var(--i) * 90ms);
}
.gr-research.is-active .gr-research-conclusion {
  animation: gr-research-rise 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 540ms;
}

@keyframes gr-research-photo-in {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes gr-research-rise {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: none; }
}

/* ---------- hover states: every block responds ---------- */
.gr-research-row,
.gr-research-slots span,
.gr-research-photo img,
.gr-research-photo-tag,
.gr-research-caption,
.gr-research-panel-head,
.gr-research-conclusion {
  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease,
    transform 0.18s ease,
    filter 0.28s ease;
}
.gr-research-panel-head h2 { transition: color 0.18s ease; }
.gr-research-mark::before,
.gr-research-mark::after { transition: width 0.18s ease, background 0.18s ease, transform 0.18s ease; }

@media (hover: hover) {
  .gr-research-row:hover {
    background: #1d2328;
    border-color: #414d55;
    transform: translateX(5px);
  }
  .gr-research-row:hover .gr-research-no,
  .gr-research-row:hover h3 {
    color: var(--accent);
  }
  .gr-research-row:hover .gr-research-mark::before {
    width: 22px;
    background: var(--accent);
  }
  .gr-research-row:hover .gr-research-mark::after {
    transform: rotate(45deg) translate(2px, -2px);
  }

  .gr-research-slots span:hover {
    color: var(--accent);
    background: #1d2328;
  }

  .gr-research-photo:hover img {
    transform: scale(1.035);
    filter: saturate(0.86) contrast(1.1) brightness(0.82);
  }
  .gr-research-photo:hover .gr-research-photo-tag {
    border-color: var(--accent);
    color: var(--accent);
  }
  .gr-research-photo:hover .gr-research-caption {
    background: #171e22;
  }

  .gr-research-panel-head:hover {
    border-bottom-color: #414d55;
  }
  .gr-research-panel-head:hover h2 {
    color: var(--accent);
  }

  .gr-research-conclusion:hover {
    background: #1d2328;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gr-research.is-active .gr-research-photo,
  .gr-research.is-active .gr-research-panel-head,
  .gr-research.is-active .gr-research-sites,
  .gr-research.is-active .gr-research-row,
  .gr-research.is-active .gr-research-conclusion {
    animation: none !important;
  }
}

@media print {
  .gr-research.is-active .gr-research-photo,
  .gr-research.is-active .gr-research-panel-head,
  .gr-research.is-active .gr-research-sites,
  .gr-research.is-active .gr-research-row,
  .gr-research.is-active .gr-research-conclusion {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
