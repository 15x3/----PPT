<template>
  <div class="glb" :class="{ 'is-active': isActive }">
    <header class="glb-head">
      <h2 class="glb-title"><span class="glb-no">任务一</span> · 搭建局域网<span class="glb-dot">.</span></h2>
      <p class="glb-sub">机器狗、操作电脑与看板同处一张内网，不依赖外部互联网</p>
    </header>

    <section class="glb-figure" aria-label="局域网拓扑">
      <svg class="glb-svg" viewBox="0 0 868 290" role="img">
        <!-- router -->
        <rect x="20" y="128" width="130" height="44" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
        <g transform="translate(32,138)" stroke="#ff8a5c" stroke-width="1.3" fill="none">
          <ellipse cx="12" cy="5" rx="10" ry="3.2" />
          <path d="M2 5v13c0 2 4.5 3.4 10 3.4s10-1.4 10-3.4V5" />
          <path d="M6 11l3.2 2.2M14.6 15.8l3.2 2.2M6.4 17.6l3-2M14.8 13.4l3-2" stroke-width="1.1" />
        </g>
        <text x="62" y="155" class="glb-dev">路由器</text>

        <!-- router -> switch link -->
        <path d="M150 150 H296" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />
        <text x="158" y="143" class="glb-ip">G5 · 192.168.100.2</text>
        <text x="158" y="168" class="glb-ip">G0 · 192.168.100.1</text>

        <!-- switch -->
        <g transform="translate(300,128)">
          <path d="M0 7 L9 0 H140 L131 7 Z" fill="#232e35" stroke="#ff5a1f" stroke-opacity="0.6" />
          <rect x="0" y="7" width="131" height="37" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
          <g stroke="#ff8a5c" stroke-width="1.1" fill="none" stroke-linecap="round">
            <path d="M12 20h24M36 20l-4-3M36 20l-4 3" />
            <path d="M40 30H16M16 30l4-3M16 30l4 3" />
          </g>
          <text x="50" y="29" class="glb-dev">三层交换机</text>
        </g>

        <!-- switch -> splitter -->
        <path d="M431 150 H476" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />

        <!-- splitter -->
        <rect x="480" y="132" width="90" height="36" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
        <g transform="translate(490,140)" stroke="#ff8a5c" stroke-width="1.2" fill="none">
          <rect x="0" y="5" width="18" height="11" rx="2" />
          <path d="M18 10.5h8M26 10.5l-3-2.4M26 10.5l-3 2.4" />
          <circle cx="4.5" cy="10.5" r="1.4" fill="#ff8a5c" stroke="none" />
        </g>
        <text x="522" y="154" class="glb-dev">分光器</text>

        <!-- splitter -> ap -->
        <path d="M570 150 H606" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />

        <!-- AP -->
        <rect x="610" y="132" width="90" height="36" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
        <g transform="translate(620,138)" stroke="#ff8a5c" stroke-width="1.2" fill="none">
          <rect x="1" y="9" width="18" height="8" rx="2" />
          <path d="M5 9V4M15 9V4" />
          <circle cx="10" cy="13" r="1.3" fill="#ff8a5c" stroke="none" />
        </g>
        <text x="652" y="155" class="glb-dev">无线 AP</text>

        <!-- ap -> lan -->
        <path d="M700 150 H744" stroke="#ff5a1f" stroke-opacity="0.55" stroke-dasharray="4 4" marker-end="url(#glb-arrow)" />

        <!-- LAN -->
        <rect x="746" y="30" width="116" height="228" rx="8" fill="rgba(255,90,31,0.05)" stroke="#ff5a1f" stroke-opacity="0.5" stroke-dasharray="6 5" />

        <g transform="translate(770,52)" fill="#ff5a1f">
          <rect x="2" y="5" width="24" height="7" rx="2.4" />
          <path d="M3 12l-1.4 6h2l2-6zM8 12l-1.2 6h2l1.8-6zM21 12l-1.2 6h2l1.8-6zM26 12l-1.4 6h2l2-6z" />
          <rect x="26" y="-1" width="6" height="6" rx="1.6" />
          <path d="M28 -1v-4M30.5 -1v-4" stroke="#ff5a1f" stroke-width="1" />
        </g>
        <text x="784" y="82" class="glb-lan-label accent">机器狗</text>

        <g transform="translate(762,118)" stroke="#aab4bb" stroke-width="1.1" fill="none">
          <rect x="0" y="0" width="26" height="17" rx="2" fill="#1b2328" />
          <path d="M10 17v4M4 21h16" />
          <rect x="31" y="3" width="9" height="20" rx="2" fill="#1b2328" />
        </g>
        <text x="784" y="140" class="glb-lan-label">电脑</text>

        <g transform="translate(762,178)" stroke="#aab4bb" stroke-width="1.1" fill="none">
          <rect x="0" y="0" width="26" height="17" rx="2" fill="#1b2328" />
          <path d="M10 17v4M4 21h16" />
          <rect x="31" y="3" width="9" height="20" rx="2" fill="#1b2328" />
        </g>
        <text x="784" y="200" class="glb-lan-label">电脑</text>

        <rect x="748" y="236" width="116" height="22" rx="4" fill="#ff5a1f" />
        <text x="806" y="252" class="glb-lan-tag">局域网（内网）</text>

        <!-- data flow: dog -> AP -> switch -> router -->
        <circle r="3.4" fill="#ffb394" opacity="0.95">
          <animateMotion dur="4s" repeatCount="indefinite" begin="0s"
            path="M 790 60 L 800 120 L 744 150 L 150 150" />
        </circle>
        <circle r="3.4" fill="#ffb394" opacity="0.95">
          <animateMotion dur="4s" repeatCount="indefinite" begin="1.3s"
            path="M 790 60 L 800 120 L 744 150 L 150 150" />
        </circle>
        <circle r="3.4" fill="#ffb394" opacity="0.95">
          <animateMotion dur="4s" repeatCount="indefinite" begin="2.6s"
            path="M 790 60 L 800 120 L 744 150 L 150 150" />
        </circle>
        <text x="706" y="120" class="glb-flow-t">数据回流</text>

        <!-- callout 1: router -->
        <path d="M85 128 V100" stroke="#ff5a1f" stroke-opacity="0.45" />
        <circle cx="85" cy="100" r="2" fill="#ff5a1f" />
        <rect x="20" y="8" width="300" height="92" rx="4" fill="#141a1e" stroke="#2d353b" />
        <rect x="20" y="8" width="3" height="92" fill="#ff5a1f" />
        <text x="34" y="30" class="glb-callout-k">静态路由配置</text>
        <text x="34" y="54" class="glb-callout-t">目的网段 192.168.200.0/24</text>
        <text x="34" y="76" class="glb-callout-t">下一跳 192.168.100.2</text>

        <!-- callout 2: switch -->
        <path d="M365 172 V180" stroke="#ff5a1f" stroke-opacity="0.45" />
        <circle cx="365" cy="180" r="2" fill="#ff5a1f" />
        <rect x="300" y="180" width="340" height="108" rx="4" fill="#141a1e" stroke="#2d353b" />
        <rect x="300" y="180" width="3" height="108" fill="#ff5a1f" />
        <text x="314" y="202" class="glb-callout-k">VLAN1 配置</text>
        <text x="314" y="226" class="glb-callout-t">VLAN1 192.168.200.1/24</text>
        <text x="314" y="246" class="glb-callout-t">开启 DHCP 服务</text>
        <text x="314" y="266" class="glb-callout-t accent">自动分配 192.168.200.x</text>
        <text x="314" y="286" class="glb-callout-t">默认路由 0.0.0.0/0 → 下一跳 192.168.100.1</text>

        <defs>
          <marker id="glb-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0 1 L6 3.5 L0 6 Z" fill="#ff5a1f" />
          </marker>
        </defs>
      </svg>
    </section>

    <ol class="glb-steps">
      <li><em>01</em><b>交换机的配置</b></li>
      <li><em>02</em><b>路由器的配置</b></li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()
</script>

<style scoped>
.glb {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}

.glb-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.glb-title {
  margin: 0;
  font: 700 1.72rem/1.1 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}
.glb-no, .glb-dot { color: var(--accent); }
.glb-sub {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
}

.glb-figure {
  flex: none;
  height: 290px;
  margin: 6px 0 0;
}
.glb-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.glb-dev {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  fill: #eef1f2;
}
.glb-ip {
  font-family: var(--font-mono);
  font-size: 12.3px;
  fill: #9aa5ac;
}
.glb-lan-label {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  fill: #eef1f2;
  text-anchor: middle;
}
.glb-lan-label.accent { fill: #ff8a5c; }
.glb-lan-tag {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 15px;
  fill: #15171a;
  text-anchor: middle;
}
.glb-callout-k {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  fill: #ff8a5c;
}
.glb-callout-t {
  font-family: var(--font-mono);
  font-size: 12.3px;
  fill: #c9d1d6;
}
.glb-callout-t.accent { fill: #ff8a5c; }
.glb-flow-t {
  font-family: var(--font-mono);
  font-size: 12.3px;
  fill: #ffb394;
}

.glb-steps {
  flex: none;
  margin: 0;
  padding: 10px 0 0;
  list-style: none;
  display: flex;
  gap: 22px;
  border-top: 1px solid var(--line);
}
.glb-steps li {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.glb-steps em {
  font: 700 1.15rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}
.glb-steps b {
  font: 700 1.1rem/1.2 var(--font-body);
  color: var(--fg);
}

.glb.is-active .glb-figure { animation: glb-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes glb-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .glb-figure { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
