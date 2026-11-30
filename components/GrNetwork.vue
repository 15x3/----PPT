<template>
  <div class="gr-net" :class="{ 'is-active': isActive }" :data-active="active">
    <header class="gr-net-head">
      <div class="gr-net-head-l">
        <div class="gr-eyebrow">TASK 01 / 网络底座</div>
        <h2 class="gr-net-title">网络底座搭建<span class="gr-dot">.</span></h2>
      </div>
      <p class="gr-net-sub">
        让机器狗与队员电脑同处一个局域网<br>实现实时控制与数据传输
      </p>
    </header>

    <div class="gr-net-body">
      <section class="gr-topo" aria-label="网络拓扑">
        <span class="gr-topo-cap">LAN TOPOLOGY / 有线链路</span>

        <svg class="gr-topo-svg" viewBox="0 0 512 330" role="img" aria-label="机器狗、厂区摄像头、边缘计算端、看板服务器接入交换机，再上联路由器">
          <defs>
            <marker id="gr-net-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#c8f135" />
            </marker>
          </defs>

          <!-- devices → switch -->
          <g class="gr-link" :class="{ lit: active === 0 }">
            <line v-for="(d, i) in devices" :key="`sp${i}`" x1="168" :y1="d.cy" x2="184" :y2="d.cy" />
            <line x1="184" y1="49" x2="184" y2="277" />
            <line x1="184" y1="163" x2="195" y2="163" marker-end="url(#gr-net-arrow)" />
          </g>

          <!-- switch → router -->
          <g class="gr-link" :class="{ lit: active === 1 }">
            <line x1="292" y1="163" x2="313" y2="163" marker-end="url(#gr-net-arrow)" />
          </g>

          <!-- router → routed subnet -->
          <g class="gr-link" :class="{ lit: active === 2 }">
            <line x1="408" y1="163" x2="435" y2="163" marker-end="url(#gr-net-arrow)" />
            <line x1="440" y1="154" x2="440" y2="172" />
          </g>

          <text class="gr-svg-mini" x="294" y="157">P5</text>
          <text class="gr-svg-mini" x="440" y="186">192.168.200.1/24</text>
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
          <span class="gr-dev-id">{{ String(i + 1).padStart(2, '0') }}</span>
        </div>

        <div class="gr-node gr-sw" :class="{ on: active <= 1 }">
          <span class="gr-node-ic"><Icon name="lucide:network" size="15" /></span>
          <span class="gr-node-cn">交换机</span>
          <span class="gr-node-en">SWITCH / VLAN1</span>
          <span class="gr-node-ip">192.168.200.1</span>
        </div>

        <div class="gr-node gr-rt" :class="{ on: active === 2 }">
          <span class="gr-node-ic"><Icon name="lucide:router" size="15" /></span>
          <span class="gr-node-cn">路由器</span>
          <span class="gr-node-en">ROUTER</span>
          <span class="gr-node-ip">192.168.100.1</span>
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

        <div class="gr-step-done"><i />配置完成 · 全体队员联网测试通过</div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()

const devices = [
  { cn: '机器狗', en: 'ROBOT DOG', icon: 'lucide:dog', top: 22, cy: 49 },
  { cn: '厂区摄像头', en: 'CAMERA', icon: 'lucide:camera', top: 98, cy: 125 },
  { cn: '边缘计算端', en: 'EDGE COMPUTE', icon: 'lucide:cpu', top: 174, cy: 201 },
  { cn: '看板服务器', en: 'DASHBOARD', icon: 'lucide:server', top: 250, cy: 277 },
]

const steps = [
  { no: '01', title: '登录与地址规划', cfg: ['VLAN1 设为 192.168.200.1，网关 .254；', '5 口为路由端口'] },
  { no: '02', title: '交换机静态路由', cfg: ['目的 IP 0.0.0.0 / 掩码 0.0.0.0，', '下一跳 192.168.100.1'] },
  { no: '03', title: '路由器接口配置', cfg: ['物理口 192.168.100.1；', '静态路由 192.168.200.1/24'] },
]
</script>

<style scoped>
.gr-net {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  padding: 12px 56px 12px;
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
  margin: 6px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.62rem;
  line-height: 1;
  letter-spacing: -0.035em;
}
.gr-dot { color: var(--accent); }
.gr-net-sub {
  margin: 0 0 2px;
  text-align: right;
  font: 500 0.6rem/1.55 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}

/* ---------- body: 60 / 40 ---------- */
.gr-net-body {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 22px;
  padding-top: 10px;
}

/* ---------- topology stage ---------- */
.gr-topo {
  position: relative;
  flex: 0 0 512px;
  height: 330px;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.028) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.028) 1px, transparent 1px);
  background-size: 26px 26px;
  background-position: 0 0;
}
.gr-topo-cap {
  position: absolute;
  left: 200px;
  top: 2px;
  font: 700 0.52rem/1 var(--font-mono);
  letter-spacing: 0.2em;
  color: var(--fg-dim);
}
.gr-topo-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.gr-link line {
  stroke: rgba(200, 241, 53, 0.3);
  stroke-width: 1;
  transition: stroke 0.25s ease, opacity 0.25s ease;
}
.gr-link.lit line {
  stroke: var(--good);
}
.gr-link.lit {
  filter: drop-shadow(0 0 4px rgba(200, 241, 53, 0.22));
}
.gr-svg-mini {
  font-family: var(--font-mono);
  font-size: 6.4px;
  letter-spacing: 0.06em;
  fill: var(--fg-dim);
}

/* ---------- device tiles ---------- */
.gr-dev {
  position: absolute;
  left: 0;
  width: 168px;
  height: 54px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 9px;
  background: #0b0e10;
  border: 1px solid var(--line);
  transition: border-color 0.25s ease, background 0.25s ease;
}
.gr-dev.on {
  border-color: rgba(200, 241, 53, 0.24);
  background: #0b100f;
}
.gr-dev-ic {
  display: flex;
  color: #5f6b73;
}
.gr-dev.on .gr-dev-ic { color: var(--good); }
.gr-dev-tx {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.gr-dev-cn {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.78rem;
  line-height: 1;
  letter-spacing: -0.01em;
}
.gr-dev-en {
  font: 500 0.48rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-dev-id {
  margin-left: auto;
  align-self: flex-start;
  margin-top: 5px;
  font: 700 0.44rem/1 var(--font-mono);
  color: rgba(255, 255, 255, 0.2);
}

/* ---------- network nodes ---------- */
.gr-node {
  position: absolute;
  top: 130px;
  height: 66px;
  box-sizing: border-box;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #0b0e10;
  border: 1px solid var(--line);
  transition: border-color 0.25s ease, background 0.25s ease;
}
.gr-node.on {
  border-color: var(--accent);
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.1), rgba(255, 90, 31, 0.02) 60%, transparent);
}
.gr-sw { left: 200px; width: 92px; }
.gr-rt { left: 318px; width: 90px; }
.gr-node-ic {
  position: absolute;
  right: 8px;
  top: 8px;
  display: flex;
  color: #4d585f;
}
.gr-node.on .gr-node-ic { color: var(--accent); }
.gr-node-cn {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.82rem;
  line-height: 1;
}
.gr-node-en {
  font: 500 0.44rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-node-ip {
  margin-top: auto;
  font: 500 0.52rem/1 var(--font-mono);
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.42);
}
.gr-node.on .gr-node-ip { color: var(--fg); }

/* ---------- steps ---------- */
.gr-steps {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid var(--line);
}
.gr-steps-cap {
  font: 600 0.52rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--fg-dim);
  padding-bottom: 2px;
}
.gr-step {
  position: relative;
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 8px;
  flex: 1;
  min-height: 0;
  align-content: center;
  padding: 9px 0;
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
  left: -23px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--accent);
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
  font-size: 0.92rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--fg-dim);
}
.gr-step.on .gr-step-title { color: var(--fg); }
.gr-step-cfg {
  display: block;
  margin-top: 5px;
  font: 500 0.6rem/1.55 var(--font-mono);
  letter-spacing: 0.01em;
  color: #6f7b83;
  overflow-wrap: anywhere;
}
.gr-step-cfg span { display: block; white-space: nowrap; }
.gr-step.cur .gr-step-cfg { color: #c3ccd1; }
.gr-step-done {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 7px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font: 500 0.52rem/1.4 var(--font-mono);
  letter-spacing: 0.04em;
  color: rgba(200, 241, 53, 0.62);
}
.gr-step-done i {
  width: 5px;
  height: 5px;
  background: var(--good);
  box-shadow: 0 0 8px rgba(200, 241, 53, 0.5);
}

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
  animation-delay: 380ms;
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
  from { opacity: 0; clip-path: inset(0 100% 0 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes gr-step-in {
  from { transform: translateX(8px); }
  to { transform: none; }
}

@media print {
  .gr-net .gr-net-head,
  .gr-net .gr-dev,
  .gr-net .gr-node,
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
  .gr-net .gr-step {
    animation: none !important;
  }
}
</style>
