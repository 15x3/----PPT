<template>
  <div class="gbf" :class="{ 'is-active': isActive }">
    <header class="gbf-head">
      <h2 class="gbf-title"><span class="gbf-no">任务七</span> · 数据看板的编写<span class="gbf-dot">.</span></h2>
      <p class="gbf-sub">容器 → ROS2 → 视频 → 浏览器</p>
    </header>

    <section class="gbf-flow">
      <div class="gbf-flow-head"><b>数据链路</b><em>DATA FLOW</em></div>

      <svg class="gbf-svg" viewBox="0 0 496 165" role="img" aria-label="数据链路：机器狗 → ROS2 主栈 → 视频服务 → 浏览器看板">
        <!-- 01 -->
        <g class="bn" :class="{ on: step >= 1 }">
          <rect class="n-box" x="0" y="24" width="100" height="118" />
          <image
            class="n-photo"
            x="12"
            y="32"
            width="76"
            height="52"
            href="/media/p32-1.png"
            preserveAspectRatio="xMidYMid meet"
          />
          <text class="n-name" x="50" y="103">机器狗</text>
          <text class="n-tag" x="50" y="125">PUPPYPI</text>
        </g>

        <!-- 02 -->
        <g class="bn" :class="{ on: step >= 2 }">
          <rect class="n-box" x="132" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="164" y="40" width="36" height="9" />
            <rect x="164" y="53" width="36" height="9" />
            <rect x="164" y="66" width="36" height="9" />
          </g>
          <text class="n-name" x="182" y="103">ROS2 主栈</text>
          <text class="n-tag" x="182" y="125">SLAM</text>
        </g>

        <!-- 03 -->
        <g class="bn" :class="{ on: step >= 3 }">
          <rect class="n-box" x="264" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="294" y="46" width="26" height="20" />
            <path d="M320 51 L332 45 V67 L320 61" />
            <circle class="n-dot" cx="301" cy="53" r="2" />
          </g>
          <text class="n-name" x="314" y="103">视频服务</text>
          <text class="n-tag" x="314" y="125">MJPG</text>
        </g>

        <!-- 04 -->
        <g class="bn" :class="{ on: step >= 4 }">
          <rect class="n-box hot" x="396" y="24" width="100" height="118" />
          <g class="n-ico">
            <rect x="424" y="38" width="44" height="34" />
            <path d="M424 46 H468" />
            <circle class="n-dot" cx="429" cy="42" r="1.3" />
            <circle class="n-dot" cx="434" cy="42" r="1.3" />
            <circle class="n-dot" cx="439" cy="42" r="1.3" />
            <path d="M435 68 V60 M445 68 V54 M455 68 V58" />
          </g>
          <text class="n-name" x="446" y="103">浏览器看板</text>
          <text class="n-tag" x="446" y="125">BROWSER</text>
          <path class="n-corner" d="M396 34 V24 H406 M486 24 H496 V34 M496 132 V142 H486 M406 142 H396 V132" />
        </g>

        <!-- arrows -->
        <g class="arr" :class="{ on: step >= 2 }">
          <path class="n-arrow" d="M104 83 H122" />
          <path class="n-head" d="M119 78 L128 83 L119 88 Z" />
        </g>
        <g class="arr" :class="{ on: step >= 3 }">
          <path class="n-arrow" d="M236 83 H254" />
          <path class="n-head" d="M251 78 L260 83 L251 88 Z" />
        </g>
        <g class="arr" :class="{ on: step >= 4 }">
          <path class="n-arrow" d="M368 83 H386" />
          <path class="n-head" d="M383 78 L392 83 L383 88 Z" />
        </g>
      </svg>
    </section>

    <section class="gbf-checks" :class="{ on: step >= 5 }">
      <div class="gbf-checks-k"><b>验收机制</b><em>ACCEPTANCE</em></div>
      <div class="gbf-check-row">
        <span v-for="c in checks" :key="c.cn" class="gbf-check">
          <span class="ck-cn"><i>✓</i>{{ c.cn }}</span>
          <em>{{ c.en }}</em>
        </span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive, useSlideContext } from '@slidev/client'

const isActive = useIsSlideActive()
const { $clicks } = useSlideContext()
const step = computed(() => Number($clicks.value ?? 0) + 1)

const checks = [
  { cn: '容器状态', en: 'CONTAINER' },
  { cn: '端口监听', en: 'PORT' },
  { cn: '话题回传', en: 'TOPIC' },
]
</script>

<style scoped>
.gbf {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 56px 16px;
  box-sizing: border-box;
}

.gbf-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.gbf-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
}
.gbf-no, .gbf-dot { color: var(--accent); }
.gbf-sub {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.gbf-flow {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gbf-flow-head,
.gbf-checks-k {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--line);
}
.gbf-flow-head b,
.gbf-checks-k b {
  font: 700 0.78rem/1 var(--font-display);
  color: var(--accent);
}
.gbf-flow-head em,
.gbf-checks-k em {
  font: 500 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #7d8a93;
}

.gbf-svg {
  display: block;
  width: 100%;
  height: auto;
  margin-top: 12px;
}

/* svg */
.n-box {
  fill: #161c21;
  stroke: #424e56;
}
.n-box.hot { stroke: var(--accent); }
.n-ico {
  fill: none;
  stroke: #cfd6da;
  stroke-width: 1.6;
}
.n-photo {
  opacity: 1;
  filter: brightness(1.75) contrast(1.12) saturate(1.1) drop-shadow(0 0 6px rgba(255, 138, 92, 0.6));
}
.n-dot { fill: var(--accent); stroke: none; }
.n-name {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  fill: #eef1f2;
  text-anchor: middle;
}
.n-tag {
  font-family: var(--font-mono);
  font-size: 12.5px;
  letter-spacing: 0.08em;
  fill: #7d8a93;
  text-anchor: middle;
}
.n-arrow { stroke: #5e6c75; stroke-width: 1.4; }
.n-head { fill: #5e6c75; }
.n-corner {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.6;
}

.bn,
.arr {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.45s ease, transform 0.45s ease;
}
.bn.on { opacity: 1; transform: none; }
.arr.on {
  opacity: 1;
  transform: none;
  transition-delay: 0.12s;
}

/* acceptance */
.gbf-checks {
  flex: none;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.gbf-checks.on { opacity: 1; transform: none; }
.gbf-check-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 10px;
}
.gbf-check {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border: 1px solid #354049;
  background: rgba(255, 255, 255, 0.015);
}
.gbf-check .ck-cn {
  font: 700 1rem/1.15 var(--font-body);
  color: var(--fg);
  white-space: nowrap;
}
.gbf-check .ck-cn i {
  margin-right: 6px;
  font-style: normal;
  color: var(--accent);
}
.gbf-check em {
  font: 500 0.65rem/1.2 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.06em;
  color: #7d8a93;
}

@media print {
  .bn, .arr, .gbf-checks { opacity: 1 !important; transform: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  .bn, .arr, .gbf-checks { opacity: 1 !important; transform: none !important; transition: none !important; }
}
</style>
