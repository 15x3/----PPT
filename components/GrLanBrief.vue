<template>
  <div class="glb" :class="{ 'is-active': isActive }">
    <header class="glb-head">
      <h2 class="glb-title"><span class="glb-no">任务一</span> · 搭建局域网<span class="glb-dot">.</span></h2>
      <p class="glb-sub">机器狗、操作电脑与看板同处一张内网，不依赖外部互联网</p>
    </header>

    <div class="glb-body">
      <section class="glb-figure" aria-label="局域网拓扑">
        <span class="glb-spine" aria-hidden="true">
          <i v-for="n in 4" :key="n" :style="{ '--d': `${n * 0.7}s` }" />
        </span>
        <span class="glb-flow" aria-hidden="true">数据回流</span>

        <div class="glb-stack">
          <div class="glb-node">
            <b>路由器</b>
            <em>G0 · 192.168.100.1</em>
          </div>

          <div class="glb-node">
            <b>三层交换机</b>
            <em>VLAN1 · 192.168.200.1/24</em>
          </div>

          <div class="glb-node sm">
            <b>分光器</b>
            <em>G5 · 192.168.100.2</em>
          </div>

          <div class="glb-node sm">
            <b>无线 AP</b>
            <em>Wi-Fi</em>
          </div>
        </div>

        <div class="glb-lan">
          <span class="glb-pc">电脑</span>
          <span class="glb-pc">电脑</span>
          <span class="glb-dog">机器狗</span>
          <b class="glb-lan-tag">局域网（内网）</b>
        </div>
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
.glb-no { color: var(--accent); }
.glb-dot { color: var(--accent); }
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
  grid-template-columns: 1.08fr 0.92fr;
  gap: 30px;
  padding: 12px 0 14px;
}

/* ---------- topology ---------- */
.glb-figure {
  position: relative;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 4px 0 0;
}

.glb-spine {
  position: absolute;
  left: 50%;
  top: 46px;
  bottom: 96px;
  width: 1px;
  background: linear-gradient(180deg, rgba(255, 90, 31, 0.45), rgba(255, 90, 31, 0.12));
  overflow: hidden;
}
.glb-spine i {
  position: absolute;
  left: -2.5px;
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(255, 90, 31, 0.9);
  animation: glb-rise 2.7s linear infinite;
  animation-delay: var(--d, 0s);
}
.glb-flow {
  position: absolute;
  left: calc(50% + 16px);
  bottom: 112px;
  z-index: 1;
  padding: 3px 9px;
  border-left: 2px solid var(--accent);
  font: 600 0.78rem/1.3 var(--font-mono);
  letter-spacing: 0.1em;
  color: #ffb394;
  background: rgba(255, 90, 31, 0.08);
}

@keyframes glb-rise {
  from { top: 100%; opacity: 0; }
  12% { opacity: 1; }
  88% { opacity: 1; }
  to { top: 0; opacity: 0; }
}

.glb-stack {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 17px;
}
.glb-node {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 9px 16px;
  background: #171e22;
  border: 1px solid rgba(255, 90, 31, 0.45);
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.45);
}
.glb-node.sm { padding: 7px 14px; }
.glb-node b {
  font: 700 1rem/1 var(--font-body);
  color: var(--fg);
}
.glb-node em {
  font: 500 0.72rem/1 var(--font-mono);
  font-style: normal;
  color: #9aa5ac;
}

.glb-waves {
  position: relative;
  z-index: 2;
  display: flex;
  gap: 7px;
  margin: 12px 0 8px;
}
.glb-waves i {
  width: 16px;
  height: 2px;
  background: rgba(255, 90, 31, 0.5);
  animation: glb-wave 1.8s ease-in-out infinite;
}
.glb-waves i:nth-child(2) { animation-delay: 0.15s; }
.glb-waves i:nth-child(3) { animation-delay: 0.3s; }
@keyframes glb-wave {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 1; }
}

.glb-lan {
  position: relative;
  z-index: 2;
  margin-top: auto;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 34px;
  padding: 14px 16px 18px;
  border: 1px dashed rgba(255, 90, 31, 0.55);
  background: rgba(255, 90, 31, 0.04);
}
.glb-pc, .glb-dog {
  font: 700 0.95rem/1 var(--font-body);
  color: var(--fg);
}
.glb-dog { color: var(--accent); }
.glb-lan-tag {
  position: absolute;
  left: 50%;
  bottom: -11px;
  transform: translateX(-50%);
  padding: 2px 12px;
  background: var(--accent);
  color: #15171a;
  font: 700 0.78rem/1.3 var(--font-mono);
  letter-spacing: 0.08em;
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
