<template>
  <div class="gr-stream" :class="{ 'is-active': isActive }">
    <header class="gr-stream-head">
      <div>
        <div class="gr-eyebrow">TASK 09 / RDK STREAM</div>
        <h2 class="gr-stream-title"><span class="gr-task-no">任务九</span> · 推流服务配置<span class="gr-task-dot">.</span></h2>
      </div>
      <div class="gr-stream-meta">
        <i />
        <span>SYSTEMD / RDK-CAMERA</span>
      </div>
    </header>

    <div class="gr-stream-grid">
      <section class="gr-stream-left" aria-label="推流服务命令">
        <div class="gr-stream-cap">
          <span><em>01</em> 四条命令，一条链路</span>
          <b>4 × SHELL</b>
        </div>

        <div class="gr-code-wrap">
          <GrCode
            :code="commands"
            file="rdk-cam.sh"
            meta="TASK 09 · STREAM"
          />
        </div>
      </section>

      <aside class="gr-stream-right" aria-label="推流硬件">
        <figure class="gr-hw">
          <img
            src="/media/s34-c097f80520.png"
            alt="边缘算力开发板与工业摄像头接线"
          >
          <span class="gr-hw-tag">RDK / EDGE</span>
          <figcaption>边缘算力开发板与工业摄像头接线</figcaption>
        </figure>

        <div class="gr-hw-spec">
          <div><span>UNIT</span><b>rdk-camera.service</b></div>
          <div><span>PORT</span><b>8080 / health</b></div>
          <div><span>INPUT</span><b>CAMERA → RDK</b></div>
        </div>
      </aside>
    </div>

    <div class="gr-priv">
      <svg class="gr-priv-icon" viewBox="0 0 40 24" aria-hidden="true">
        <rect x="1" y="4" width="16" height="12" />
        <circle cx="9" cy="10" r="3.2" />
        <path d="M20 10h8M25 6l4 4-4 4" />
        <path d="M33 6v12M37 9v6" />
      </svg>
      <span class="gr-priv-k">PRIVACY / 隐私</span>
      <p>画面可能拍到屏幕、文件、人脸等敏感信息 → 关机前自动删除不再需要的数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

interface CommandLine {
  code: string
  note: string
}

const commands: CommandLine[] = [
  { code: 'systemctl daemon-reload', note: '重新加载系统服务' },
  { code: 'systemctl enable --now rdk-camera.service', note: '立即开启推流服务' },
  { code: 'systemctl status --no-pager -l rdk-camera.service', note: '检测服务运行状态' },
  { code: 'curl http://127.0.0.1:8080/health', note: '访问健康检查接口验活' },
]

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-stream {
  display: grid;
  grid-template-rows: 52px minmax(0, 1fr) auto;
  gap: 12px;
  height: 100%;
  padding: 18px 56px 12px;
}

/* ---------- head ---------- */
.gr-stream-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-stream-title {
  margin: 3px 0 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-stream-title span { color: var(--accent); }
.gr-stream-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 3px;
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--fg-dim);
  white-space: nowrap;
}
.gr-stream-meta i {
  width: 6px;
  height: 6px;
  background: var(--accent);
}

/* ---------- layout ---------- */
.gr-stream-grid {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 18px;
  min-height: 0;
}
.gr-stream-left {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
}
.gr-stream-cap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font: 700 0.8rem/1 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gr-stream-cap em {
  margin-right: 5px;
  font: 700 0.65rem/1 var(--font-mono);
  font-style: normal;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-stream-cap b {
  font: 700 0.65rem/1 var(--font-mono);
  color: var(--accent);
  letter-spacing: 0.12em;
}

/* GrCode tuned to the available column without touching the shared component */
.gr-code-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gr-code-wrap :deep(.gr-ide) {
  flex: 1;
  min-height: 0;
}
.gr-code-wrap :deep(.gr-ide-body) {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 6px 14px;
}
.gr-code-wrap :deep(.gr-code-line) {
  grid-template-columns: 20px minmax(0, 1fr) 148px;
  padding: 9px 0;
  border-bottom: 1px solid rgba(36, 42, 47, 0.62);
  font-size: 0.65rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.gr-code-wrap :deep(.gr-code-line:last-child) {
  border-bottom: 0;
}
.gr-code-wrap :deep(.gr-code-note) {
  font-size: 0.78rem;
}
.gr-code-wrap :deep(.gr-ide-bar) {
  font-size: 0.65rem;
}

/* ---------- privacy bar ---------- */
.gr-priv {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.gr-priv-icon {
  flex: none;
  width: 40px;
  height: 24px;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.6;
}
.gr-priv-k {
  flex: none;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--accent);
  white-space: nowrap;
}
.gr-priv p {
  margin: 0;
  font: 500 0.78rem/1.4 var(--font-body);
  color: var(--fg-dim);
}

/* ---------- hardware ---------- */
.gr-stream-right {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
}
.gr-hw {
  position: relative;
  flex: 1;
  min-height: 0;
  margin: 0;
  border: 1px solid #434d53;
  background: #000;
  overflow: hidden;
  box-shadow: 7px 7px 0 rgba(0, 0, 0, 0.5);
}
.gr-hw::before,
.gr-hw::after {
  content: '';
  position: absolute;
  z-index: 2;
  width: 15px;
  height: 15px;
  border: 0 solid var(--accent);
  pointer-events: none;
}
.gr-hw::before {
  left: 0;
  top: 0;
  border-left-width: 2px;
  border-top-width: 2px;
}
.gr-hw::after {
  right: 0;
  bottom: 0;
  border-right-width: 2px;
  border-bottom-width: 2px;
}
.gr-hw img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.9) contrast(1.06) saturate(0.9);
}
.gr-hw-tag {
  position: absolute;
  left: 9px;
  top: 9px;
  z-index: 2;
  padding: 4px 6px;
  border: 1px solid rgba(255, 90, 31, 0.55);
  background: rgba(7, 9, 10, 0.82);
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--accent);
}
.gr-hw figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 9px 11px;
  border-top: 1px solid var(--line);
  background: rgba(7, 9, 10, 0.9);
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg);
}

.gr-hw-spec {
  flex: none;
  border: 1px solid var(--line);
  background: #171e22;
}
.gr-hw-spec div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 10px;
  border-top: 1px solid var(--line);
}
.gr-hw-spec div:first-child { border-top: 0; }
.gr-hw-spec span {
  font: 700 0.65rem/1 var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--fg-dim);
}
.gr-hw-spec b {
  font: 700 0.65rem/1.2 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg);
  text-align: right;
}

/* ---------- motion ---------- */
.gr-stream.is-active .gr-stream-head,
.gr-stream.is-active .gr-stream-right {
  animation: gr-stream-in 0.48s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-stream.is-active .gr-stream-right {
  animation-delay: 140ms;
}
@keyframes gr-stream-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media print {
  .gr-stream-head,
  .gr-stream-right {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .gr-code-wrap :deep(.gr-code-note) {
    opacity: 1 !important;
    transform: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gr-stream.is-active .gr-stream-head,
  .gr-stream.is-active .gr-stream-right {
    animation: none !important;
  }
}

.gr-task-no,
.gr-task-dot { color: var(--accent); }
</style>
