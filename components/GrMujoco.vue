<template>
  <div class="gr-mj" :class="{ 'is-active': isActive }">
    <header class="gr-mjh">
      <div>
        <div class="gr-eyebrow">MUJOCO SIMULATION / WHY FIRST</div>
        <h2 class="gr-mjh-title"><span class="gr-task-no">任务八</span> · MuJoCo 仿真验证<span class="gr-task-dot">.</span></h2>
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

      <div class="gr-mj-side">
        <div class="gr-mj-term">
          <div class="gr-mj-term-head">
            <span>TERMINAL / CONDA</span>
            <em>puppypi-mujoco</em>
          </div>
          <div class="gr-mj-term-body">
            <p class="note"># 把笔记本环境切到机器狗专用虚拟仿真环境</p>
            <p class="cmd"><span>$</span> conda activate puppypi-mujoco</p>
            <p class="note"># 在虚拟环境命令行下启动仿真入口</p>
            <p class="cmd"><span>$</span> python .\run_github_puppy.py</p>
          </div>
          <div class="gr-mj-term-foot">
            <i />切换环境 <b>→</b> 启动脚本 <b>→</b> 工厂场景与步态模型载入
          </div>
        </div>

        <div class="gr-mj-checks">
          <div class="checks-head"><b>四项测试</b><em>GAIT TESTS</em></div>
          <div
            v-for="(t, i) in tests"
            :key="t.cn"
            class="check-row"
            :style="{ '--i': i }"
          >
            <b>{{ t.cn }}</b>
            <span class="res">{{ t.res }}</span>
            <i>✓</i>
          </div>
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

const tests = [
  { cn: '前进步态', res: '姿态稳定无失衡' },
  { cn: '左转', res: '姿态稳定无失衡' },
  { cn: '右转', res: '姿态稳定无失衡' },
  { cn: '倒退', res: '姿态稳定无失衡' },
]
</script>

<style scoped>
.gr-mj {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  padding: 14px 56px 8px;
  gap: 9px;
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
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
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
  font: 500 0.78rem/1 var(--font-body);
  color: var(--fg-dim);
}
.badge {
  padding: 3px 6px;
  background: var(--accent);
  color: #15171a;
  font: 700 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0.1em;
}

/* ---------- main ---------- */
.gr-mj-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 22px;
  flex: 1;
  min-height: 0;
}

.gr-mj-side {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}

.gr-mj-shot {
  position: relative;
  margin: 0;
  align-self: start;
  border: 1px solid #414c54;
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
  padding: 7px 12px;
  border-top: 1px solid #333d46;
  background: rgba(7, 9, 10, 0.84);
  font: 500 0.78rem/1.2 var(--font-body);
  color: #cfd6da;
}
.gr-mj-shot figcaption .tag {
  padding: 2px 5px;
  background: var(--accent);
  color: #15171a;
  font: 700 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0.12em;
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
  color: #556169;
}
.gr-why-row {
  position: relative;
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 10px;
  align-items: start;
  flex: 1;
  padding: 9px 0 10px;
  border-bottom: 1px solid #252d34;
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
  color: #556169;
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
.gr-mj-term {
  flex: none;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 0;
  opacity: 1;
  background: #161c21;
  border: 1px solid #414c54;
}
.gr-mj-term-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 11px;
  border-bottom: 1px solid #2d373d;
  background: #1b2328;
  font: 600 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
}
.gr-mj-term-head em {
  margin-left: auto;
  font-style: normal;
  color: var(--accent);
  letter-spacing: 0.06em;
}
.gr-mj-term-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0;
  padding: 7px 13px;
  font: 500 0.66rem/1.25 var(--font-mono);
}
.gr-mj-term-body .note {
  margin: 4px 0 0;
  font-size: 0.78rem;
  color: #8b979f;
}
.gr-mj-term-body .note:first-child { margin-top: 0; }
.gr-mj-term-body .cmd {
  margin: 4px 0 8px;
  padding: 4px 8px 4px 9px;
  border-left: 2px solid var(--accent);
  background: rgba(255, 90, 31, 0.1);
  color: #f2f5f6;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.gr-mj-term-body .cmd span { color: var(--accent); margin-right: 8px; }
.gr-mj-term-foot {
  padding: 5px 9px;
  border-top: 1px solid #2d373d;
  font: 500 0.78rem/1.25 var(--font-mono);
  color: var(--fg-dim);
}
.gr-mj-term-foot i {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 6px;
  background: var(--accent);
}
.gr-mj-term-foot b { color: var(--accent); padding: 0 3px; }

/* ---------- 四项测试检查表 ---------- */
.gr-mj-checks {
  flex: none;
}
.checks-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--line);
}
.checks-head b {
  font: 700 0.78rem/1 var(--font-display);
  color: var(--accent);
}
.checks-head em {
  font: 500 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.12em;
  color: #7d8a93;
}
.check-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
  border-bottom: 1px solid #252d34;
}
.check-row b {
  font: 700 0.78rem/1.25 var(--font-body);
  color: var(--fg);
}
.check-row .res {
  margin-left: auto;
  font: 500 0.78rem/1.25 var(--font-body);
  color: var(--fg-dim);
}
.check-row i {
  font: 700 0.78rem/1.25 var(--font-body);
  font-style: normal;
  color: var(--good);
}
.gr-mj.is-active .check-row {
  animation: gr-check-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(240ms + var(--i) * 80ms);
}
@keyframes gr-check-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: none; }
}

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
  font: 500 0.78rem/1.2 var(--font-body);
  color: var(--fg-dim);
}
.gr-mj-foot .txt b {
  color: var(--fg);
  font-weight: 500;
}
.gr-mj-foot .en {
  margin-left: auto;
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #7d8a93;
}

@media (prefers-reduced-motion: reduce) {
  .gr-why-row, .check-row { opacity: 1 !important; animation: none !important; transform: none !important; }
}
@media print {
  .gr-why-row, .check-row { opacity: 1 !important; animation: none !important; transform: none !important; }
}

.gr-task-no,
.gr-task-dot { color: var(--accent); }
</style>
