<template>
  <div class="glb" :class="{ 'is-active': isActive }">
    <header class="glb-head">
      <h2 class="glb-title"><span class="glb-no">任务一</span> · 搭建局域网<span class="glb-dot">.</span></h2>
      <p class="glb-sub">机器狗、操作电脑与看板同处一张内网，不依赖外部互联网</p>
    </header>

    <div class="glb-body">
      <section class="glb-figure" aria-label="局域网拓扑">
        <svg class="glb-svg" viewBox="0 0 470 360" role="img">
          <defs>
            <marker id="glb-arrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
              <path d="M0 1 L6 3.5 L0 6 Z" fill="#ff5a1f" />
            </marker>
          </defs>

          <!-- router -->
          <rect x="15" y="4" width="140" height="36" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
          <g transform="translate(26,12)" stroke="#ff8a5c" stroke-width="1.3" fill="none">
            <ellipse cx="11" cy="5" rx="9" ry="3" />
            <path d="M2 5v12c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2V5" />
            <path d="M5.5 10.5l3 2 3-2M13 14.5l3 2 3-2" stroke-width="1.1" />
          </g>
          <text x="56" y="27" class="glb-dev">路由器</text>

          <path d="M85 40 V74" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />
          <text x="92" y="62" class="glb-ip">G0 · 192.168.100.1</text>

          <!-- switch -->
          <g transform="translate(15,78)">
            <path d="M0 8 L10 0 H140 L130 8 Z" fill="#232e35" stroke="#ff5a1f" stroke-opacity="0.6" />
            <rect x="0" y="8" width="130" height="34" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
            <g stroke="#ff8a5c" stroke-width="1.1" fill="none" stroke-linecap="round">
              <path d="M14 20h26M40 20l-4-3M40 20l-4 3" />
              <path d="M44 30H18M18 30l4-3M18 30l4 3" />
            </g>
            <text x="52" y="29" class="glb-dev">三层交换机</text>
          </g>

          <path d="M85 120 V150" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />
          <text x="92" y="140" class="glb-ip">G5 · 192.168.100.2</text>

          <!-- splitter -->
          <rect x="25" y="154" width="118" height="32" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
          <g transform="translate(35,162)" stroke="#ff8a5c" stroke-width="1.2" fill="none">
            <rect x="0" y="4" width="20" height="11" rx="2" />
            <path d="M20 9h7M27 9l-3-2.4M27 9l-3 2.4" />
            <circle cx="5" cy="9.5" r="1.5" fill="#ff8a5c" stroke="none" />
          </g>
          <text x="78" y="174" class="glb-dev">分光器</text>

          <path d="M85 186 V210" stroke="#ff5a1f" stroke-opacity="0.55" marker-end="url(#glb-arrow)" />

          <!-- AP -->
          <rect x="25" y="214" width="118" height="32" rx="4" fill="#171e22" stroke="#ff5a1f" stroke-opacity="0.6" />
          <g transform="translate(35,220)" stroke="#ff8a5c" stroke-width="1.2" fill="none">
            <rect x="1" y="8" width="18" height="8" rx="2" />
            <path d="M5 8V3M15 8V3" />
            <circle cx="10" cy="12" r="1.3" fill="#ff8a5c" stroke="none" />
          </g>
          <text x="72" y="234" class="glb-dev">无线 AP</text>

          <!-- AP to LAN -->
          <path d="M85 246 V266" stroke="#ff5a1f" stroke-opacity="0.55" stroke-dasharray="3 4" />
          <path d="M72 254q13-9 26 0M66 261q19-13 38 0" stroke="#ff5a1f" stroke-opacity="0.5" fill="none" stroke-width="1.2" />

          <!-- LAN -->
          <rect x="8" y="268" width="454" height="58" rx="8" fill="rgba(255,90,31,0.045)" stroke="#ff5a1f" stroke-opacity="0.5" stroke-dasharray="6 5" />

          <g transform="translate(54,274)" stroke="#aab4bb" stroke-width="1.2" fill="none">
            <rect x="0" y="0" width="34" height="22" rx="2" fill="#1b2328" />
            <path d="M13 22v5M5 27h20" />
            <rect x="40" y="4" width="12" height="26" rx="2" fill="#1b2328" />
            <path d="M44 12h4M44 17h4" stroke-opacity="0.6" />
          </g>
          <text x="73" y="314" class="glb-lan-label">电脑</text>

          <g transform="translate(166,274)" stroke="#aab4bb" stroke-width="1.2" fill="none">
            <rect x="0" y="0" width="34" height="22" rx="2" fill="#1b2328" />
            <path d="M13 22v5M5 27h20" />
            <rect x="40" y="4" width="12" height="26" rx="2" fill="#1b2328" />
            <path d="M44 12h4M44 17h4" stroke-opacity="0.6" />
          </g>
          <text x="185" y="314" class="glb-lan-label">电脑</text>

          <g transform="translate(300,270)" fill="#ff5a1f">
            <rect x="4" y="6" width="30" height="9" rx="3" />
            <path d="M6 15l-2 8h2.6l3-8zM12 15l-1.6 8h2.6l2.4-8zM27 15l-1.6 8h2.6l2.4-8zM33 15l-2 8h2.6l3-8z" />
            <path d="M34 0h8v8h-8z" />
            <path d="M37 0v-5M40 0v-5" stroke="#ff5a1f" stroke-width="1.1" />
          </g>
          <text x="323" y="314" class="glb-lan-label accent">机器狗</text>

          <rect x="188" y="330" width="120" height="22" rx="4" fill="#ff5a1f" />
          <text x="248" y="345" class="glb-lan-tag">局域网（内网）</text>

          <!-- callout 1 -->
          <path d="M155 22 H246" stroke="#ff5a1f" stroke-opacity="0.45" />
          <circle cx="246" cy="22" r="2" fill="#ff5a1f" />
          <rect x="250" y="4" width="212" height="76" rx="4" fill="#141a1e" stroke="#2d353b" />
          <rect x="250" y="4" width="3" height="76" fill="#ff5a1f" />
          <text x="262" y="24" class="glb-callout-k">静态路由配置</text>
          <text x="262" y="46" class="glb-callout-t">目的网段 192.168.200.0/24</text>
          <text x="262" y="66" class="glb-callout-t">下一跳 192.168.100.2</text>

          <!-- callout 2 -->
          <path d="M155 96 H246" stroke="#ff5a1f" stroke-opacity="0.45" />
          <circle cx="246" cy="96" r="2" fill="#ff5a1f" />
          <rect x="250" y="96" width="212" height="100" rx="4" fill="#141a1e" stroke="#2d353b" />
          <rect x="250" y="96" width="3" height="100" fill="#ff5a1f" />
          <text x="262" y="116" class="glb-callout-k">VLAN1 配置</text>
          <text x="262" y="138" class="glb-callout-t">VLAN1 192.168.200.1/24</text>
          <text x="262" y="158" class="glb-callout-t">开启 DHCP 服务</text>
          <text x="262" y="178" class="glb-callout-t">默认路由 0.0.0.0/0 → 100.1</text>

          <text x="150" y="238" class="glb-flow-t">数据回流 ↑</text>

          <circle r="3" fill="#ffb394" class="glb-dot" style="--d: 0s" />
          <circle r="3" fill="#ffb394" class="glb-dot" style="--d: 1.1s" />
          <circle r="3" fill="#ffb394" class="glb-dot" style="--d: 2.2s" />
        </svg>
      </section>

      <ol class="glb-steps">
        <li>
          <em>01</em>
          <div>
            <b>交换机的配置</b>
            <p>VLAN1 地址与 DHCP，默认路由指向上级</p>
          </div>
        </li>
        <li>
          <em>02</em>
          <div>
            <b>路由器的配置</b>
            <p>静态路由回指 192.168.200.0/24</p>
          </div>
        </li>
      </ol>
    </div>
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
  padding: 8px 56px 0;
  box-sizing: border-box;
}

.glb-head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 10px;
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

.glb-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 28px;
  padding: 10px 0 12px;
}

.glb-figure {
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.glb-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

/* svg type */
.glb-dev {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 16px;
  fill: #eef1f2;
}
.glb-ip {
  font-family: var(--font-mono);
  font-size: 12.5px;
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
  font-size: 14px;
  fill: #15171a;
  text-anchor: middle;
}
.glb-callout-k {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 14.5px;
  fill: #ff8a5c;
}
.glb-callout-t {
  font-family: var(--font-mono);
  font-size: 12.5px;
  fill: #c9d1d6;
}
.glb-flow-t {
  font-family: var(--font-mono);
  font-size: 12.5px;
  fill: #ffb394;
}

.glb-dot {
  animation: glb-rise 3.4s linear infinite;
  animation-delay: var(--d, 0s);
}
@keyframes glb-rise {
  from { transform: translate(85px, 264px); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  to { transform: translate(85px, 44px); opacity: 0; }
}

/* ---------- steps ---------- */
.glb-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  min-width: 0;
}
.glb-steps li {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding: 18px 18px 18px 16px;
  background: #171e22;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
}
.glb-steps em {
  font: 700 1.5rem/1 var(--font-mono);
  font-style: normal;
  color: var(--accent);
}
.glb-steps b {
  display: block;
  font: 700 1.12rem/1.25 var(--font-body);
  color: var(--fg);
}
.glb-steps p {
  margin: 8px 0 0;
  font: 500 0.82rem/1.45 var(--font-body);
  color: var(--fg-dim);
}

.glb.is-active .glb-figure,
.glb.is-active .glb-steps li {
  animation: glb-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.glb.is-active .glb-steps li:nth-child(1) { animation-delay: 0.15s; }
.glb.is-active .glb-steps li:nth-child(2) { animation-delay: 0.3s; }
@keyframes glb-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .glb-figure, .glb-steps li { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
