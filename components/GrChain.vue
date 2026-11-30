<template>
  <div class="gr-chain" :class="{ 'is-active': isActive }">
    <header class="gr-chain-head">
      <div>
        <div class="gr-eyebrow">TASK 11 / FINAL DASHBOARD</div>
        <h2 class="gr-chain-title">任务十一 · 一屏之内全链路<span>.</span></h2>
      </div>
      <div class="gr-chain-sub">
        视频区 / 告警区 / 地图区 / 状态区，四类数据各有来源
      </div>
    </header>

    <div class="gr-chain-main">
      <figure class="gr-wall" aria-label="看板大屏">
        <img
          src="/media/s16-3618091f87.png"
          alt="四区看板：视频、告警、地图与状态"
        >
        <span class="gr-wall-corner c1" />
        <span class="gr-wall-corner c2" />
        <span class="gr-wall-corner c3" />
        <span class="gr-wall-corner c4" />

        <div class="gr-zone z1" style="--i: 0">
          <i>01</i>
          <b>视频区</b>
          <small>实机视频流服务</small>
        </div>
        <div class="gr-zone z2" style="--i: 1">
          <i>02</i>
          <b>告警区</b>
          <small>边缘端检测流</small>
        </div>
        <div class="gr-zone z3" style="--i: 2">
          <i>03</i>
          <b>地图区</b>
          <small>SLAM + rosbridge</small>
        </div>
        <div class="gr-zone z4" style="--i: 3">
          <i>04</i>
          <b>状态区</b>
          <small>看板服务器汇总</small>
        </div>

      </figure>

      <aside class="gr-lat" aria-label="告警时延">
        <div class="gr-lat-eyebrow">ALERT LATENCY</div>
        <div class="gr-lat-title">从火焰出现<br>到看板告警</div>
        <div class="gr-lat-big">1.8<span>s</span></div>
        <div class="gr-lat-rule" />
        <p class="gr-lat-desc">全链路耗时 1.8 秒，火源移除后告警自动消除</p>
        <div class="gr-lat-status">
          <i />
          <span>告警自动消除</span>
        </div>
      </aside>
    </div>

    <div class="gr-pipe" aria-label="全链路事件流">
      <div class="gr-pipe-node" style="--i: 0">
        <b>火焰</b>
        <small>FLAME</small>
      </div>
      <span class="gr-pipe-link" />
      <div class="gr-pipe-node" style="--i: 1">
        <b>检测</b>
        <small>DETECT</small>
      </div>
      <span class="gr-pipe-link" />
      <div class="gr-pipe-node" style="--i: 2">
        <b>告警</b>
        <small>ALERT</small>
      </div>
      <span class="gr-pipe-link" />
      <div class="gr-pipe-node" style="--i: 3">
        <b>派狗</b>
        <small>DISPATCH</small>
      </div>
      <span class="gr-pipe-link" />
      <div class="gr-pipe-node" style="--i: 4">
        <b>处置</b>
        <small>RESPOND</small>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-chain {
  display: grid;
  grid-template-rows: 52px minmax(0, 1fr) 44px;
  gap: 10px;
  height: 100%;
  padding: 18px 56px 12px;
}

/* ---------- head ---------- */
.gr-chain-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-chain-title {
  margin: 3px 0 0;
  font: 700 1.95rem/1 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-chain-title span { color: var(--accent); }
.gr-chain-sub {
  max-width: 390px;
  padding-bottom: 2px;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
  text-align: right;
}

/* ---------- dashboard wall ---------- */
.gr-chain-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 196px;
  gap: 14px;
  min-height: 0;
}
.gr-wall {
  position: relative;
  margin: 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid #3a4247;
  background: #000;
  box-shadow: 7px 7px 0 rgba(0, 0, 0, 0.5);
}
.gr-wall img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.82) contrast(1.08) saturate(0.82);
}
.gr-chain.is-active .gr-wall {
  animation: gr-wall-in 0.62s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes gr-wall-in {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}

.gr-wall-corner {
  position: absolute;
  z-index: 2;
  width: 16px;
  height: 16px;
  border: 0 solid var(--accent);
  pointer-events: none;
}
.gr-wall-corner.c1 { left: 0; top: 0; border-left-width: 2px; border-top-width: 2px; }
.gr-wall-corner.c2 { right: 0; top: 0; border-right-width: 2px; border-top-width: 2px; }
.gr-wall-corner.c3 { left: 0; bottom: 0; border-left-width: 2px; border-bottom-width: 2px; }
.gr-wall-corner.c4 { right: 0; bottom: 0; border-right-width: 2px; border-bottom-width: 2px; }

.gr-zone {
  position: absolute;
  z-index: 3;
  display: grid;
  grid-template-columns: 18px auto;
  grid-template-rows: auto auto;
  column-gap: 6px;
  padding: 6px 8px;
  background: rgba(7, 9, 10, 0.88);
  border: 1px solid rgba(255, 90, 31, 0.42);
  opacity: 0;
  transform: translateY(6px);
}
.gr-zone i {
  grid-row: 1 / 3;
  align-self: center;
  font: 700 0.58rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.gr-zone b {
  font: 700 0.72rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-zone small {
  font: 500 0.58rem/1.25 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-zone.z1 { left: 10px; top: 10px; }
.gr-zone.z2 { right: 10px; top: 10px; }
.gr-zone.z3 { left: 10px; bottom: 10px; }
.gr-zone.z4 { right: 10px; bottom: 10px; }
.gr-chain.is-active .gr-zone {
  animation: gr-zone-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(330ms + var(--i) * 80ms);
}
@keyframes gr-zone-in {
  to { opacity: 1; transform: none; }
}

/* ---------- latency rail ---------- */
.gr-lat {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 12px 12px 10px;
  border: 1px solid var(--line);
  background: #0b0e10;
}
.gr-lat-eyebrow {
  font: 700 0.58rem/1 var(--font-mono);
  letter-spacing: 0.17em;
  color: var(--accent);
}
.gr-lat-title {
  margin-top: 8px;
  font: 700 0.9rem/1.3 var(--font-display);
  letter-spacing: -0.01em;
}
.gr-lat-big {
  margin: 12px 0 10px;
  font: 700 3.55rem/0.85 var(--font-display);
  letter-spacing: -0.07em;
  color: var(--accent);
}
.gr-lat-big span {
  margin-left: 3px;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0;
  color: var(--fg);
}
.gr-lat-rule {
  height: 1px;
  background: var(--line);
}
.gr-lat-desc {
  margin: 10px 0 0;
  font: 500 0.78rem/1.45 var(--font-body);
  color: var(--fg);
}
.gr-lat-status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  font: 600 0.58rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-lat-status i {
  width: 5px;
  height: 5px;
  background: var(--good);
}

/* ---------- event pipeline ---------- */
.gr-pipe {
  display: flex;
  align-items: flex-start;
  padding-top: 6px;
  border-top: 1px solid var(--line);
  min-width: 0;
}
.gr-pipe-node {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  opacity: 0;
  transform: translateY(5px);
}
.gr-pipe-node b {
  font: 700 0.82rem/1 var(--font-display);
  letter-spacing: 0.02em;
}
.gr-pipe-node small {
  font: 500 0.58rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}
.gr-pipe-node::before {
  content: '';
  width: 5px;
  height: 5px;
  margin-bottom: 2px;
  background: var(--line);
}
.gr-pipe-node:first-child::before { background: var(--accent); }
.gr-chain.is-active .gr-pipe-node {
  animation: gr-pipe-in 0.38s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(520ms + var(--i) * 70ms);
}
@keyframes gr-pipe-in {
  to { opacity: 1; transform: none; }
}
.gr-pipe-link {
  position: relative;
  flex: none;
  width: 26px;
  height: 1px;
  margin: 2px 9px 0;
  background: rgba(255, 90, 31, 0.55);
}
.gr-pipe-link::after {
  content: '';
  position: absolute;
  right: -1px;
  top: -3px;
  border-left: 5px solid var(--accent);
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

@media print {
  .gr-wall,
  .gr-zone,
  .gr-pipe-node {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-chain.is-active .gr-wall,
  .gr-chain.is-active .gr-zone,
  .gr-chain.is-active .gr-pipe-node {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
</style>
