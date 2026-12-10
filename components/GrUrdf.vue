<template>
  <div class="gr-urdf" :class="{ 'is-active': isActive }" :data-field="active">
    <header class="gr-urdf-head">
      <h2 class="gr-urdf-title"><span class="gr-task-no">任务二</span> · URDF模型的编写<span class="gr-task-dot">.</span></h2>
    </header>

    <div class="gr-urdf-grid">
      <!-- joint schematic -->
      <section class="gr-joint" aria-label="关节示意">
        <div class="gr-col-cap">左前小腿的建模</div>

        <svg class="gr-joint-svg" viewBox="0 0 240 292" role="img" aria-label="大腿、小腿两段连杆，膝关节绕 X 轴转动">
          <!-- origin frame -->
          <g class="gr-j-origin" :class="{ lit: active === 1 }">
            <line x1="40" y1="144" x2="102" y2="144" stroke-dasharray="2 3" />
            <line x1="70" y1="112" x2="70" y2="176" stroke-dasharray="2 3" />
            <rect x="66" y="140" width="8" height="8" />
            <text class="gr-j-tx" x="100" y="126">xyz / rpy</text>
          </g>

          <!-- links -->
          <g class="gr-j-link" :class="{ lit: active === 2 }">
            <line class="gr-j-seg" x1="100" y1="36" x2="70" y2="142" />
          </g>
          <g class="gr-j-swing">
            <line class="gr-j-seg" x1="70" y1="146" x2="118" y2="248" />
            <text class="gr-j-tx gr-j-link" :class="{ lit: active === 2 }" x="122" y="228">lf_link2</text>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-15 70 144; 15 70 144; -15 70 144"
              dur="3.4s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0; 0.5; 1"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
            />
          </g>

          <!-- link labels -->
          <text class="gr-j-tx gr-j-link" :class="{ lit: active === 2 }" x="104" y="74">lf_link1</text>
          <!-- joint name -->
          <text class="gr-j-tx gr-j-name" :class="{ lit: active === 0 }" x="4" y="96">lf_joint2</text>

          <!-- angle arc -->
          <g class="gr-j-limit" :class="{ lit: active === 4 }">
            <path d="M76.4 120.9 A24 24 0 0 1 80.2 165.7" fill="none" stroke-dasharray="3 3" />
            <text class="gr-j-tx" x="92" y="158">q2</text>
            <text class="gr-j-tx gr-j-tiny" x="4" y="200">-2 / +2</text>
          </g>

          <!-- knee + axis -->
          <circle class="gr-j-knee" cx="70" cy="144" r="9" />
          <g class="gr-j-axis" :class="{ lit: active === 3 }">
            <circle cx="70" cy="144" r="3" />
            <line x1="70" y1="132" x2="70" y2="138" />
            <line x1="70" y1="150" x2="70" y2="156" />
            <line x1="58" y1="144" x2="64" y2="144" />
            <line x1="76" y1="144" x2="82" y2="144" />
          </g>
          <text class="gr-j-tx gr-j-axis" :class="{ lit: active === 3 }" x="4" y="172">axis X</text>

          <!-- motor -->
          <g class="gr-j-motor" :class="{ lit: active >= 5 }">
            <rect x="92" y="14" width="16" height="14" />
            <text class="gr-j-tx" x="96" y="24">M</text>
            <line x1="100" y1="28" x2="100" y2="34" />
          </g>

          <!-- ground -->
          <line class="gr-j-ground" x1="96" y1="256" x2="140" y2="256" />
        </svg>

        <div class="gr-joint-foot">
          <span>lf_joint2</span>
          <span>AXIS 1 0 0</span>
        </div>
      </section>


      <!-- fields -->
      <aside class="gr-fields">
        <div class="gr-col-cap">重要变量</div>
        <div
          v-for="(f, i) in fields"
          :key="f.k"
          class="gr-field"
          :class="{ on: active >= i, cur: active === i }"
        >
          <span class="gr-field-k">{{ f.k }}</span>
          <span class="gr-field-v">{{ f.v }}</span>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

defineProps({ active: { type: Number, default: 0 } })
const isActive = useIsSlideActive()


const fields = [
  { k: 'name / type', v: '关节命名与转动关节类型' },
  { k: 'origin', v: '零位时相对父部件的平移与旋转' },
  { k: 'parent / child', v: '连接方向：底座与其上的一段' },
  { k: 'axis', v: '绕自身 X 轴转动，不前后上下偏转' },
  { k: 'limit', v: 'lower -2 / upper 2 · ±115°' },
  { k: 'effort', v: '最大出力，引用 ${motor_torque}' },
  { k: 'velocity', v: '最快转速，引用 ${motor_vec}' },
]
</script>

<style scoped>
.gr-urdf {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  padding: 12px 56px;
  display: flex;
  flex-direction: column;
}

/* ---------- head (spec: task-head, 任务二 in accent) ---------- */
.gr-urdf-head {
  display: flex;
  align-items: flex-end;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}
.gr-urdf-title {
  margin: 6px 0 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }

/* ---------- grid: schematic / code / meaning panel ---------- */
.gr-urdf.is-active .gr-joint { animation: gr-urdf-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s both; }
.gr-urdf.is-active .gr-urdf-codecol { animation: gr-urdf-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.38s both; }
.gr-urdf.is-active .gr-fields { animation: gr-urdf-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.66s both; }
@keyframes gr-urdf-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-joint, .gr-urdf-codecol, .gr-fields { animation: none !important; opacity: 1 !important; transform: none !important; }
}

.gr-urdf-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 14px;
  padding-top: 9px;
}
.gr-col-cap {
  height: 16px;
  margin-bottom: 6px;
  font: 700 0.86rem/1 var(--font-body);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
  white-space: nowrap;
}

/* ---------- joint schematic ---------- */
.gr-joint {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.gr-joint-svg {
  display: block;
  max-height: 392px;
  width: auto;
  max-width: 100%;
  margin: 0 auto;
}
.gr-joint-foot {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 7px;
  border-top: 1px solid var(--line);
  font: 500 0.65rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.34);
}
.gr-j-seg {
  stroke: #cfd6da;
  stroke-width: 2;
  stroke-linecap: butt;
}
.gr-j-link.lit .gr-j-seg { stroke: var(--accent); }

.gr-j-tx {
  font-family: var(--font-mono);
  font-size: 14px;
  letter-spacing: 0.02em;
  fill: #818c95;
}
.gr-j-tiny { font-size: 14px; }
.gr-j-name,
.gr-j-link,
.gr-j-axis,
.gr-j-limit,
.gr-j-tx.lit {
  transition: fill 0.22s ease;
}
.gr-j-name.lit,
.gr-j-link.lit,
.gr-j-axis.lit,
.gr-j-limit.lit {
  fill: var(--accent);
}

.gr-j-knee {
  fill: #12171a;
  stroke: #cfd6da;
  stroke-width: 2;
  transition: stroke 0.22s ease;
}
.gr-j-axis circle,
.gr-j-axis line {
  fill: #818c95;
  stroke: #818c95;
  stroke-width: 1;
  transition: fill 0.22s ease, stroke 0.22s ease;
}
.gr-j-axis.lit circle,
.gr-j-axis.lit line {
  fill: var(--accent);
  stroke: var(--accent);
}

.gr-j-origin line,
.gr-j-origin rect {
  stroke: #4e5b65;
  stroke-width: 1;
  fill: none;
  opacity: 0.75;
  transition: stroke 0.22s ease, opacity 0.22s ease;
}
.gr-j-origin.lit line,
.gr-j-origin.lit rect {
  stroke: var(--accent);
  opacity: 1;
}
.gr-j-origin.lit .gr-j-tx { fill: var(--accent); }

.gr-j-limit path {
  stroke: #4e5b65;
  stroke-width: 1;
  transition: stroke 0.22s ease;
}
.gr-j-limit.lit path { stroke: var(--accent); }

.gr-j-motor rect {
  fill: none;
  stroke: #4e5b65;
  stroke-width: 1;
  transition: stroke 0.22s ease;
}
.gr-j-motor line {
  stroke: #4e5b65;
  stroke-width: 1;
  transition: stroke 0.22s ease;
}
.gr-j-motor .gr-j-tx { transition: fill 0.22s ease; }
.gr-j-motor.lit rect,
.gr-j-motor.lit line { stroke: var(--accent); }
.gr-j-motor.lit .gr-j-tx { fill: var(--accent); }

.gr-j-ground {
  stroke: var(--line);
  stroke-width: 1;
}

/* ---------- code column ---------- */
.gr-urdf-codecol {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.gr-urdf-codebody {
  margin: auto 0;
}

/* highlight the matching code line while a field is being explained */
.gr-urdf[data-field='0'] :deep(.gr-code-line:nth-child(1)),
.gr-urdf[data-field='0'] :deep(.gr-code-line:nth-child(2)),
.gr-urdf[data-field='1'] :deep(.gr-code-line:nth-child(3)),
.gr-urdf[data-field='2'] :deep(.gr-code-line:nth-child(4)),
.gr-urdf[data-field='2'] :deep(.gr-code-line:nth-child(5)),
.gr-urdf[data-field='3'] :deep(.gr-code-line:nth-child(6)),
.gr-urdf[data-field='4'] :deep(.gr-code-line:nth-child(7)),
.gr-urdf[data-field='5'] :deep(.gr-code-line:nth-child(8)),
.gr-urdf[data-field='6'] :deep(.gr-code-line:nth-child(9)) {
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.16), rgba(255, 90, 31, 0.02) 74%, transparent);
  box-shadow: inset 2px 0 0 var(--accent);
}

/* ---------- fields: fixed-height rows, key above value ---------- */
.gr-fields {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-left: 1px solid var(--line);
  padding-left: 14px;
}
.gr-field {
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 0.4s ease, transform 0.4s ease, background 0.4s ease;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  flex: 0 0 44px;
  height: 44px;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0 7px 0 9px;
  border-top: 1px solid var(--line);
  border-left: 2px solid transparent;
  opacity: 0.55;
  transition: opacity 0.22s ease, border-color 0.22s ease, background 0.22s ease;
}
.gr-field.on {
  opacity: 0.82;
  transform: none;
}
.gr-field.cur {
  opacity: 1;
  border-left-color: var(--accent);
  background: linear-gradient(90deg, rgba(255, 90, 31, 0.11), transparent 72%);
  animation: gr-field-hl 1.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes gr-field-hl {
  from { background-color: rgba(255, 90, 31, 0.42); }
  to { background-color: rgba(255, 90, 31, 0.05); }
}
.gr-field-k {
  font: 700 0.72rem/1.3 var(--font-mono);
  letter-spacing: 0.06em;
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gr-field.cur .gr-field-k { color: var(--accent); }
.gr-field-v {
  font: 500 0.86rem/1.32 var(--font-body);
  color: var(--fg-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gr-field.cur .gr-field-v { color: var(--fg); }

/* ---------- entrance ---------- */
.gr-urdf.is-active .gr-urdf-head {
  animation: gr-urdf-head-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.gr-urdf.is-active .gr-joint-svg {
  animation: gr-urdf-draw 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.16s both;
}
.gr-urdf.is-active .gr-fields {
  animation: gr-urdf-slide 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.24s both;
}
@keyframes gr-urdf-head-in {
  from { opacity: 0; transform: translateY(-7px); }
  to { opacity: 1; transform: none; }
}
@keyframes gr-urdf-draw {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes gr-urdf-slide {
  from { transform: translateX(12px); }
  to { transform: none; }
}

@media print {
  .gr-urdf-head,
  .gr-joint-svg,
  .gr-fields {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
  .gr-field {
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 0.4s ease, transform 0.4s ease, background 0.4s ease; opacity: 0.85 !important; }
}
@media (prefers-reduced-motion: reduce) {
  .gr-urdf-head,
  .gr-joint-svg,
  .gr-fields {
    animation: none !important;
  }
}
</style>
