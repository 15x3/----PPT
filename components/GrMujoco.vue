<template>
  <div class="gr-mj" :class="{ 'is-active': isActive }">
    <header class="gr-mjh">
      <div>
        <div class="gr-eyebrow">MUJOCO SIMULATION / WHY FIRST</div>
        <div class="gr-mjh-title">任务七 <span class="sep">/</span> 2ms 步长零成本试错</div>
      </div>
      <div class="gr-mjh-meta">
        <span class="badge">STEP 2 ms</span>
        <span>先仿真，后实机</span>
      </div>
    </header>

    <div class="gr-mj-main">
      <figure class="gr-mj-shot">
        <img src="/media/s30-3d189e16cd.png" alt="MuJoCo 仿真界面中的四足机器狗">
        <span class="ck tl" /><span class="ck tr" /><span class="ck bl" /><span class="ck br" />
        <figcaption>
          <span class="tag">SIM</span>
          <span>MuJoCo 工厂模拟环境 · 步态与 URDF 模型加载成功</span>
        </figcaption>
      </figure>

      <div class="gr-term">
        <div class="gr-term-head">
          <span>TERMINAL / CONDA</span>
          <em>puppypi-mujoco</em>
        </div>
        <div class="gr-term-body">
          <p class="note"># 把笔记本环境切到机器狗专用虚拟仿真环境</p>
          <p class="cmd"><span>$</span> conda activate puppypi-mujoco</p>
          <p class="note"># 在虚拟环境命令行下启动仿真入口</p>
          <p class="cmd"><span>$</span> python .\run_github_puppy.py</p>
        </div>
        <div class="gr-term-foot">
          <i />切换环境 <b>→</b> 启动脚本 <b>→</b> 工厂场景与步态模型载入
        </div>
      </div>
    </div>

    <div class="gr-mj-foot">
      <span class="bar" />
      <span class="txt">先仿真后实机：<b>舵机烧毁与结构损坏的代价，不该在真机上付</b></span>
      <span class="en">COST / ACCURACY / REPLAY / SPEED</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()

</script>

<style scoped>
.gr-mj {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 14px 56px 10px;
  gap: 10px;
}

/* ---------- header ---------- */
.gr-mjh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-mjh-title {
  margin-top: 5px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.42rem;
  line-height: 1.08;
  letter-spacing: -0.02em;
}
.gr-mjh-title .sep { color: var(--accent); padding: 0 2px; }
.gr-mjh-meta {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 3px;
  font: 500 0.56rem/1 var(--font-body);
  color: var(--fg-dim);
}
.badge {
  padding: 2px 5px;
  background: var(--accent);
  color: #08090a;
  font: 700 0.44rem/1.2 var(--font-mono);
  letter-spacing: 0.12em;
}

/* ---------- main ---------- */
.gr-mj-main {
  display: grid;
  grid-template-columns: 1fr 336px;
  gap: 26px;
  flex: 1;
  min-height: 0;
}

.gr-mj-shot {
  position: relative;
  margin: 0;
  align-self: start;
  border: 1px solid #39434a;
  background: #000;
  box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.6);
  overflow: hidden;
}
.gr-mj-shot img {
  display: block;
  width: 100%;
  height: auto;
}
.gr-mj-shot::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, transparent 64%, rgba(7, 9, 10, 0.9));
}
.gr-mj-shot figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px;
  border-top: 1px solid #2a333a;
  background: rgba(7, 9, 10, 0.84);
  font: 500 0.56rem/1 var(--font-body);
  color: #cfd6da;
}
.gr-mj-shot figcaption .tag {
  padding: 2px 5px;
  background: var(--accent);
  color: #08090a;
  font: 700 0.44rem/1.2 var(--font-mono);
  letter-spacing: 0.14em;
}
.ck {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 0 solid var(--accent);
  z-index: 3;
}
.ck.tl { left: -1px; top: -1px; border-left-width: 2px; border-top-width: 2px; }
.ck.tr { right: -1px; top: -1px; border-right-width: 2px; border-top-width: 2px; }
.ck.bl { left: -1px; bottom: -1px; border-left-width: 2px; border-bottom-width: 2px; }
.ck.br { right: -1px; bottom: -1px; border-right-width: 2px; border-bottom-width: 2px; }

/* ---------- reasons ---------- */
.gr-why {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.gr-why-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 0 7px 2px;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.92rem;
}
.gr-why-head .en {
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: #4d585f;
}
.gr-why-row {
  position: relative;
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 10px;
  align-items: start;
  flex: 1;
  padding: 9px 0 10px;
  border-bottom: 1px solid #1b2126;
  opacity: 0;
}
.gr-mj.is-active .gr-why-row {
  animation: gr-why-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(220ms + var(--i) * 90ms);
}
@keyframes gr-why-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: none; }
}
.gr-why-row .no {
  font: 700 0.52rem/1.5 var(--font-mono);
  letter-spacing: 0.06em;
  color: #4d585f;
}
.gr-why-row .term {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.86rem;
  line-height: 1.2;
  color: var(--accent);
}
.gr-why-row .desc {
  margin-top: 3px;
  font: 500 0.62rem/1.4 var(--font-body);
  color: #aeb7bd;
}
.gr-why-row .tick {
  position: absolute;
  left: 0;
  top: 13px;
  width: 3px;
  height: 14px;
  background: var(--accent);
  opacity: 0.55;
}

/* ---------- terminal ---------- */
.gr-term {
  display: flex;
  flex-direction: column;
  min-height: 0;
  align-self: stretch;
  background: #0a0d0f;
  border: 1px solid #39434a;
}
.gr-term-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 11px;
  border-bottom: 1px solid #242c31;
  background: #101518;
  font: 600 0.46rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-term-head em {
  margin-left: auto;
  font-style: normal;
  color: var(--accent);
  letter-spacing: 0.06em;
}
.gr-term-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 10px 13px;
  font: 500 0.6rem/1.5 var(--font-mono);
}
.gr-term-body .note {
  margin: 6px 0 0;
  color: #5d6a72;
}
.gr-term-body .note:first-child { margin-top: 0; }
.gr-term-body .cmd {
  margin: 0;
  color: #d7dde1;
  font-size: 0.66rem;
}
.gr-term-body .cmd span { color: var(--accent); margin-right: 6px; }
.gr-term-foot {
  padding: 7px 11px;
  border-top: 1px solid #242c31;
  font: 500 0.52rem/1 var(--font-mono);
  color: var(--fg-dim);
}
.gr-term-foot i {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 6px;
  background: var(--accent);
}
.gr-term-foot b { color: var(--accent); padding: 0 3px; }

/* ---------- footer ---------- */
.gr-mj-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px 9px 0;
  border-top: 1px solid var(--line);
}
.gr-mj-foot .bar {
  width: 26px;
  height: 3px;
  background: var(--accent);
  flex: none;
}
.gr-mj-foot .txt {
  font: 500 0.72rem/1.2 var(--font-body);
  color: var(--fg-dim);
}
.gr-mj-foot .txt b {
  color: var(--fg);
  font-weight: 500;
}
.gr-mj-foot .en {
  margin-left: auto;
  font: 500 0.4rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: #3f494f;
}

@media (prefers-reduced-motion: reduce) {
  .gr-why-row { opacity: 1 !important; animation: none !important; }
}
@media print {
  .gr-why-row { opacity: 1 !important; animation: none !important; transform: none !important; }
}
</style>
