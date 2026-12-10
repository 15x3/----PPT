<template>
  <div class="gr-stream" :class="{ 'is-active': isActive }">
    <header class="gr-stream-head">
      <div>
        <div class="gr-eyebrow">TASK 09 / RDK STREAM</div>
        <h2 class="gr-stream-title"><span class="gr-task-no">任务九</span> · 推流服务配置<span class="gr-task-dot">.</span></h2>
      </div>
      <div class="gr-stream-meta">
        <i />
        <span>SSH / CAMERA → RDK</span>
      </div>
    </header>

    <svg class="gr-stream-svg" viewBox="0 0 868 300" role="img" aria-label="摄像头全部接入 RDK 开发板，电脑通过 SSH 连接 RDK">
      <defs>
        <marker id="gs-head" markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0 1 L6 3.5 L0 6 Z" fill="#ff5a1f" />
        </marker>
        <marker id="gs-head-start" markerWidth="8" markerHeight="8" refX="1.5" refY="3.5" orient="auto-start-reverse">
          <path d="M0 1 L6 3.5 L0 6 Z" fill="#ff8a5c" />
        </marker>
      </defs>

      <!-- ===== cameras ===== -->
      <g v-for="(c, i) in cams" :key="c.name">
        <rect :x="8" :y="c.y" width="150" height="68" rx="4" fill="#171e22" stroke="#424e56" />
        <g :transform="`translate(20,${c.y + 18})`" fill="none" stroke="#ff8a5c" stroke-width="1.5">
          <rect x="0" y="6" width="26" height="18" rx="2" />
          <circle cx="13" cy="15" r="5" />
          <path d="M26 12l8-4v14l-8-4" />
        </g>
        <text x="62" :y="c.y + 32" class="gs-name">{{ c.name }}</text>
        <text x="62" :y="c.y + 52" class="gs-tag">{{ c.tag }}</text>
      </g>

      <!-- camera bus -> rdk -->
      <path d="M158 78 H196 M158 202 H196 M196 78 V202" stroke="#ff5a1f" stroke-opacity="0.6" fill="none" />
      <path d="M196 140 H244" stroke="#ff5a1f" stroke-opacity="0.75" marker-end="url(#gs-head)" />

      <!-- ===== RDK board ===== -->
      <rect x="250" y="56" width="270" height="188" rx="6" fill="#1a2126" stroke="#ff5a1f" stroke-opacity="0.65" />
      <path d="M250 80 H520" stroke="#ff5a1f" stroke-opacity="0.25" />
      <text x="268" y="74" class="gs-board-k">RDK / EDGE COMPUTE</text>

      <text x="266" y="112" class="gs-name">RDK 开发板</text>
      <text x="266" y="134" class="gs-tag">本地运行 YOLO · 内置推流服务</text>

      <g transform="translate(268,158)" fill="none" stroke="#cfd6da" stroke-width="1.5">
        <rect x="0" y="0" width="46" height="46" rx="3" />
        <rect x="14" y="14" width="18" height="18" rx="2" stroke="#ff8a5c" />
        <path d="M10 0V-8M20 0V-8M30 0V-8M40 0V-8M10 46v8M20 46v8M30 46v8M40 46v8" />
      </g>

      <text x="330" y="188" class="gs-tag">CAM 1 / CAM 2 全部接入</text>

      <text x="258" y="232" class="gs-tag">rdk-camera.service · 8080 / health</text>

      <!-- ===== links to the PC ===== -->
      <path d="M524 112 H612" stroke="#ff8a5c" stroke-width="1.6" stroke-dasharray="6 4"
        marker-start="url(#gs-head-start)" marker-end="url(#gs-head)" />
      <text x="568" y="100" class="gs-link">SSH 连接</text>

      <path d="M524 196 H612" stroke="#ff5a1f" stroke-width="1.8" marker-end="url(#gs-head)" />
      <text x="568" y="218" class="gs-link">MJPG 推流</text>

      <!-- ===== PC ===== -->
      <rect x="616" y="70" width="244" height="160" rx="6" fill="#171e22" stroke="#424e56" />
      <g transform="translate(636,100)" fill="none" stroke="#cfd6da" stroke-width="1.5">
        <rect x="0" y="0" width="56" height="38" rx="3" />
        <path d="M20 38v8M9 46h38" />
        <rect x="66" y="6" width="15" height="32" rx="2" />
        <path d="M70 15h7M70 22h7" stroke-opacity="0.6" />
      </g>
      <text x="736" y="112" class="gs-name">操作端电脑</text>
      <text x="736" y="136" class="gs-tag">SSH 登录 RDK</text>
      <text x="736" y="158" class="gs-tag">接收推流画面</text>
      <text x="736" y="196" class="gs-link-mono">ssh rdk@200.x</text>
    </svg>

    <div class="gr-priv">
      <svg class="gr-priv-icon" viewBox="0 0 40 24" aria-hidden="true">
        <rect x="1" y="4" width="16" height="12" />
        <circle cx="9" cy="10" r="3.2" />
        <path d="M20 10h8M25 6l4 4-4 4" />
        <path d="M33 6v12M37 9v6" />
      </svg>
      <span class="gr-priv-k">PRIVACY / 隐私</span>
      <p>画面可能拍到屏幕、文件、人脸等敏感信息 → 关机前自动删除</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'
const isActive = useIsSlideActive()

const cams = [
  { name: '厂房摄像头', tag: 'CAM 1 · 固定视角', y: 44 },
  { name: '机器狗摄像头', tag: 'CAM 2 · 移动视角', y: 168 },
]
</script>

<style scoped>
.gr-stream {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 8px;
  padding: 10px 56px 10px;
  box-sizing: border-box;
}

.gr-stream-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-stream-title {
  margin: 4px 0 0;
  font: 700 1.72rem/1.05 var(--font-display);
  letter-spacing: -0.035em;
}
.gr-task-no, .gr-task-dot { color: var(--accent); }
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

.gr-stream-svg {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.gs-name {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  fill: #eef1f2;
}
.gs-tag {
  font-family: var(--font-mono);
  font-size: 12.5px;
  fill: #9aa5ac;
}
.gs-board-k {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 12.5px;
  letter-spacing: 0.1em;
  fill: #ff8a5c;
}
.gs-link {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 14px;
  fill: #ff8a5c;
  text-anchor: middle;
}
.gs-link-mono {
  font-family: var(--font-mono);
  font-size: 12.5px;
  fill: #7d8a93;
}

.gr-priv {
  display: grid;
  grid-template-columns: 40px 132px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.gr-priv-icon {
  width: 34px;
  height: 22px;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.6;
}
.gr-priv-k {
  font: 700 0.8rem/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
}
.gr-priv p {
  margin: 0;
  font: 500 0.78rem/1.35 var(--font-body);
  color: var(--fg-dim);
}

@media (prefers-reduced-motion: reduce) {
  .gr-stream-svg { animation: none !important; }
}
</style>
