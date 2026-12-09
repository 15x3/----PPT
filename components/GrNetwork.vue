<template>
  <div class="gr-net" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-net-head">
      <h2 class="gr-net-title"><span class="gr-task-no">任务一</span> · 局域网底座搭建<span class="gr-task-dot">.</span></h2>
    </header>

    <div class="gr-net-body">
      <section class="gr-topo" aria-label="网络拓扑">
        <span class="gr-topo-cap">LAN TOPOLOGY / WIRED</span>

        <svg
          class="gr-topo-svg"
          width="502"
          height="326"
          viewBox="0 0 502 326"
          role="img"
          aria-label="机器狗、厂区摄像头、边缘计算端、看板服务器接入交换机 VLAN1 192.168.200.1/24，再上联路由器 192.168.100.1，最后到达操作端值守电脑；另有一条虚线分支标注外部互联网不使用"
        >
          <!-- 四个设备 → 交换机 VLAN1 -->
          <g class="gr-link" :class="{ lit: active === 0 }">
            <line v-for="d in devices" :key="`d${d.id}`" x1="152" :y1="d.cy" x2="162" :y2="d.cy" />
            <line x1="162" y1="42" x2="162" y2="273" />
            <line x1="162" y1="157" x2="186" y2="157" />
          </g>

          <!-- 交换机 → 路由器 -->
          <g class="gr-link" :class="{ lit: active === 1 }">
            <line x1="282" y1="157" x2="314" y2="157" />
          </g>

          <!-- 路由器 → 值守电脑 -->
          <g class="gr-link" :class="{ lit: active === 2 }">
            <line x1="402" y1="157" x2="418" y2="157" />
          </g>

          <!-- 外部互联网：虚线到断口，不使用 -->
          <g class="gr-link gr-link-off">
            <line x1="358" y1="130" x2="358" y2="102" />
          </g>
          <g class="gr-offnet-mark" aria-hidden="true">
            <line x1="352.5" y1="91" x2="363.5" y2="102" />
            <line x1="363.5" y1="91" x2="352.5" y2="102" />
          </g>

          <text class="gr-svg-mini" x="298" y="144" text-anchor="middle">P5</text>
        </svg>

        <div
          v-for="(d, i) in devices"
          :key="d.cn"
          class="gr-dev"
          :class="{ on: active === 0 }"
          :style="{ top: `${d.top}px`, '--i': i }"
        >
          <span class="gr-dev-ic"><Icon :name="d.icon" size="15" /></span>
          <span class="gr-dev-tx">
            <span class="gr-dev-cn">{{ d.cn }}</span>
            <span class="gr-dev-en">{{ d.en }}</span>
          </span>
          <span class="gr-dev-id">{{ d.id }}</span>
          <span class="gr-dev-cap">192.168.200.x · DHCP</span>
        </div>

        <div class="gr-node gr-sw" :class="{ on: active <= 1 }">
          <span class="gr-node-ic"><Icon name="lucide:network" size="15" /></span>
          <span class="gr-node-cn">交换机</span>
          <span class="gr-node-en">SWITCH</span>
          <span class="gr-node-cap">192.168.200.1/24<br>VLAN1 · DHCP</span>
        </div>

        <div class="gr-node gr-rt" :class="{ on: active === 2 }">
          <span class="gr-node-ic"><Icon name="lucide:router" size="15" /></span>
          <span class="gr-node-cn">路由器</span>
          <span class="gr-node-en">ROUTER</span>
          <span class="gr-node-cap">192.168.100.1</span>
        </div>

        <div class="gr-node gr-endpoint" :class="{ on: active === 2 }">
          <span class="gr-node-ic"><Icon name="lucide:monitor" size="13" /></span>
          <span class="gr-node-cn">操作端</span>
          <span class="gr-node-zh">值守电脑</span>
          <span class="gr-node-cap gr-node-cap-zh">实时控制</span>
        </div>

        <div class="gr-offnet">
          <span class="gr-offnet-tx">外部互联网：<br>不使用</span>
        </div>
      </section>

      <aside class="gr-steps">
        <div class="gr-steps-cap">CONFIG SEQUENCE / 03 STEPS</div>

        <div
          v-for="(s, i) in steps"
          :key="s.no"
          class="gr-step"
          :class="{ on: active >= i, cur: active === i }"
        >
          <span class="gr-step-no">{{ s.no }}</span>
          <span class="gr-step-main">
            <span class="gr-step-title">{{ s.title }}</span>
            <span class="gr-step-cfg"><span v-for="(c, j) in s.cfg" :key="j">{{ c }}</span></span>
          </span>
        </div>

        <div class="gr-sec">
          <span class="gr-sec-k">SECURITY / 安全边界</span>
          <p>独立局域网 ≠ 绝对安全：改默认密码 · 关无用端口 · 看板与设备端口不映射公网</p>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const devices = [
  { id: '01', cn: '机器狗', en: 'ROBOT DOG', icon: 'lucide:dog', top: 18, cy: 42 },
  { id: '02', cn: '厂区摄像头', en: 'CAMERA', icon: 'lucide:camera', top: 95, cy: 119 },
  { id: '03', cn: '边缘计算端', en: 'EDGE COMPUTE', icon: 'lucide:cpu', top: 172, cy: 196 },
  { id: '04', cn: '看板服务器', en: 'DASHBOARD', icon: 'lucide:server', top: 249, cy: 273 },
]

const steps = [
  { no: '01', title: '登录与地址规划', cfg: ['管理地址 10.44.77.200', 'VLAN1 192.168.200.1/24', '网关 .254 · 5 口为路由端口'] },
  { no: '02', title: '交换机静态路由', cfg: ['目的 0.0.0.0 / 掩码 0.0.0.0', '下一跳 192.168.100.1'] },
  { no: '03', title: '路由器接口配置', cfg: ['物理口 192.168.100.1', '回程 192.168.200.0/24 → 下一跳 192.168.100.2'] },
]
</script>

<style scoped>
.gr-net {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  padding: 14px 56px 12px;
  display: flex;
  flex-direction: column;
}

/* ---------- head ---------- */
.gr-net-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-net-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }

/* ---------- body ---------- */
.gr-net-body {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 24px;
  padding-top: 8px;
}

/* ---------- topology stage: 502 x 326 ---------- */
.gr-topo {
  position: relative;
  flex: 0 0 502px;
  height: 100%;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.028) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.028) 1px, transparent 1px);
  background-size: 26px 26px;
  background-position: 0 0;
}
.gr-topo-cap {
  position: absolute;
  left: 0;
  top: 0;
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
}
.gr-topo-svg {
  position: absolute;
  left: 0;
  top: 0;
  width: 502px;
  height: 326px;
  overflow: visible;
}
.gr-link line {
  stroke: rgba(200, 241, 53, 0.28);
  stroke-width: 1;
  transition: stroke 0.25s ease;
}
.gr-link.lit line {
  stroke: var(--good);
}
.gr-link.lit {
  filter: drop-shadow(0 0 3px rgba(200, 241, 53, 0.2));
}
.gr-link-off line {
  stroke: rgba(255, 255, 255, 0.34);
  stroke-dasharray: 4 3;
}
.gr-svg-mini {
  font-family: var(--font-mono);
  font-size: 12.35px;
  letter-spacing: 0.04em;
  fill: var(--fg-dim);
}

/* ---------- device tiles ---------- */
.gr-dev {
  position: absolute;
  left: 0;
  width: 152px;
  height: 48px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 9px;
  background: #171e22;
  border: 1px solid var(--line);
  transition: border-color 0.25s ease, background 0.25s ease;
}
.gr-dev.on {
  border-color: rgba(200, 241, 53, 0.26);
  background: #172220;
}
.gr-dev-ic {
  display: flex;
  flex: none;
  color: #68757d;
}
.gr-dev.on .gr-dev-ic { color: var(--good); }
.gr-dev-tx {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gr-dev-cn {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.78rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.gr-dev-en {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-dev-id {
  margin-left: auto;
  align-self: flex-start;
  margin-top: 8px;
  font: 700 0.65rem/1 var(--font-mono);
  color: rgba(255, 255, 255, 0.24);
}
.gr-dev-cap {
  position: absolute;
  left: 0;
  top: 53px;
  width: 100%;
  font: 500 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0;
  color: rgba(238, 241, 242, 0.6);
  white-space: nowrap;
}

/* ---------- network nodes ---------- */
.gr-node {
  position: absolute;
  top: 130px;
  height: 54px;
  box-sizing: border-box;
  padding: 8px 9px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: #171e22;
  border: 1px solid var(--line);
  transition: border-color 0.25s ease, background 0.25s ease;
}
.gr-node.on {
  border-color: var(--accent);
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.1), rgba(255, 90, 31, 0.02) 60%, transparent);
}
.gr-sw { left: 186px; width: 96px; }
.gr-rt { left: 314px; width: 88px; }
.gr-endpoint { left: 418px; width: 84px; }
.gr-node-ic {
  position: absolute;
  right: 6px;
  top: 6px;
  display: flex;
  color: #556169;
}
.gr-node.on .gr-node-ic { color: var(--accent); }
.gr-node-cn {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.82rem;
  line-height: 1.15;
  white-space: nowrap;
}
.gr-node-en {
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-node-zh {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.78rem;
  line-height: 1.05;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-node-cap {
  position: absolute;
  left: 50%;
  top: calc(100% + 6px);
  transform: translateX(-50%);
  text-align: center;
  font: 500 0.65rem/1.3 var(--font-mono);
  letter-spacing: 0;
  color: rgba(238, 241, 242, 0.6);
  white-space: nowrap;
}
.gr-node.on .gr-node-cap { color: rgba(238, 241, 242, 0.92); }
.gr-node-cap-zh {
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

/* ---------- external internet branch (not used) ---------- */
.gr-offnet {
  position: absolute;
  left: 372px;
  top: 78px;
  display: flex;
  flex-direction: column;
  color: var(--fg-dim);
}
.gr-offnet-tx {
  font: 500 0.78rem/1.3 var(--font-mono);
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.gr-offnet-mark line {
  stroke: var(--accent);
  stroke-width: 1.6;
}

/* ---------- steps ---------- */
.gr-steps {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-left: 20px;
  border-left: 1px solid var(--line);
}
.gr-steps-cap {
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
  padding-bottom: 6px;
}
.gr-step {
  position: relative;
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 8px;
  flex: 1 1 0;
  min-height: 0;
  align-content: center;
  padding: 6px 0;
  border-top: 1px solid var(--line);
  opacity: 0.55;
  transition: opacity 0.22s ease;
}
.gr-step.on { opacity: 0.88; }
.gr-step.cur {
  opacity: 1;
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.08), transparent 76%);
}
.gr-step.cur::before {
  content: '';
  position: absolute;
  left: -21px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--accent);
}
.gr-sec {
  flex: none;
  padding: 10px 0 2px;
  border-top: 1px solid var(--line);
}
.gr-sec-k {
  display: block;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--bad);
}
.gr-sec p {
  margin: 8px 0 0;
  font: 500 0.78rem/1.5 var(--font-body);
  color: var(--fg-dim);
}
.gr-step-no {
  font: 700 0.9rem/1.1 var(--font-mono);
  color: var(--fg-dim);
}
.gr-step.cur .gr-step-no { color: var(--accent); }
.gr-step-main {
  display: block;
  min-width: 0;
}
.gr-step-title {
  display: block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.96rem;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-step.on .gr-step-title { color: var(--fg); }
.gr-step-cfg {
  display: block;
  margin-top: 4px;
  font: 500 0.78rem/1.5 var(--font-mono);
  letter-spacing: 0;
  color: #78858e;
  overflow-wrap: anywhere;
}
.gr-step-cfg span { display: block; white-space: nowrap; }
.gr-step.cur .gr-step-cfg { color: #c3ccd1; }

/* ---------- entrance ---------- */
.gr-net.is-active .gr-net-head {
  animation: gr-net-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-net.is-active .gr-dev {
  animation: gr-dev-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(120ms + var(--i) * 65ms);
}
.gr-net.is-active .gr-node {
  animation: gr-node-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: 360ms;
}
.gr-net.is-active .gr-offnet {
  animation: gr-offnet-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 460ms both;
}
.gr-net.is-active .gr-step {
  animation: gr-step-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-net.is-active .gr-step:nth-of-type(2) { animation-delay: 180ms; }
.gr-net.is-active .gr-step:nth-of-type(3) { animation-delay: 270ms; }
.gr-net.is-active .gr-step:nth-of-type(4) { animation-delay: 360ms; }

@keyframes gr-net-head-in {
  from { opacity: 0; transform: translateY(-7px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-dev-in {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-node-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-offnet-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes gr-step-in {
  from { transform: translateX(8px); }
  to { transform: none; }
}

@media print {
  .gr-net .gr-net-head,
  .gr-net .gr-dev,
  .gr-net .gr-node,
  .gr-net .gr-offnet,
  .gr-net .gr-step {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
  .gr-net .gr-step { opacity: 0.9 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-net .gr-net-head,
  .gr-net .gr-dev,
  .gr-net .gr-node,
  .gr-net .gr-offnet,
  .gr-net .gr-step {
    animation: none !important;
  }
}
</style>
