<template>
  <div class="gr-pit" :class="{ 'is-active': isActive }">
    <header class="gr-pit-head">
      <div class="gr-pit-lead">
        <div class="gr-pit-kicker">PITFALL LOG / 3 ROUNDS</div>
        <h2 class="gr-pit-title">三次没走通，才走通</h2>
      </div>
    </header>

    <div class="gr-pit-body">
      <section class="gr-pit-table" aria-label="三次失败的现象、判断、改动与结果">
        <div class="gr-trow">
          <div class="gr-thmark" aria-hidden="true"><i /></div>
          <div
            v-for="(c, ci) in cases"
            :key="c.no"
            class="gr-tcase"
            :style="{ '--j': ci }"
          >
            <span class="gr-tcase-no">{{ c.no }}</span>
            <h3 class="gr-tcase-title">{{ c.title }}</h3>
          </div>
        </div>

        <div v-for="(row, ri) in rows" :key="row.key" class="gr-trow">
          <div
            class="gr-tlabel"
            :class="[`is-${row.key}`, { tick: row.key === 'tail' }]"
            :style="{ '--i': ri }"
          >
            {{ row.label }}
          </div>
          <div
            v-for="(c, ci) in cases"
            :key="c.no"
            class="gr-tcell"
            :class="`is-${row.key}`"
            :style="{ '--i': ri, '--j': ci }"
          >
            {{ c[row.key] }}
          </div>
        </div>
      </section>

      <aside class="gr-debug">
        <div class="gr-debug-head">
          <span class="gr-debug-k">DEBUG LOG</span>
          <h3 class="gr-debug-title">调试记录</h3>
        </div>
        <p class="gr-debug-note">真的报错留一屏，不做修饰</p>
        <div class="gr-debug-slot">
          <GrSlot
            label="日志截图位 · 我们自己的一次报错"
            note="终端截图或手写记录均可，赛前替换"
            kicker="OUR OWN ERROR"
            ratio="16 / 9"
          />
        </div>
      </aside>
    </div>

    <footer class="gr-pit-foot">
      <i />
      <span>这三次失败，比三个成功更值钱</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useIsSlideActive } from '@slidev/client'

type CellKey = 'seen' | 'judge' | 'fix' | 'tail'

interface PitfallCase {
  no: string
  title: string
  seen: string
  judge: string
  fix: string
  tail: string
}

interface SegmentRow {
  key: CellKey
  label: string
}

// 三次都出自逐字稿：IK 换 PPO（[115]）、仿真与实机残差（[240]）、断网兜底（[46]）
const cases: PitfallCase[] = [
  {
    no: '01',
    title: '会走不会跨',
    seen: '平地走得稳，台阶瓦砾就过不去',
    judge: '解析和数值 IK 都选不了落脚点',
    fix: '换 PPO，用奖励塑形学步态',
    tail: '跨障通过性上来，实机可复现',
  },
  {
    no: '02',
    title: '真机就摔',
    seen: '仿真地面和真机的摩擦、延迟对不上',
    judge: '策略不能直接照搬',
    fix: '策略残差限幅 + 三步实机修正',
    tail: '同类地面稳定复现',
  },
  {
    no: '03',
    title: '断网就失联',
    seen: '识别、传输、展示全靠互联网',
    judge: '火场恰恰可能断网断电',
    fix: 'RDK 本地推理 + 自建局域网',
    tail: '外网不可用，链路仍闭合',
  },
]

const rows: SegmentRow[] = [
  { key: 'seen', label: '现象' },
  { key: 'judge', label: '判断' },
  { key: 'fix', label: '改动' },
  { key: 'tail', label: '结果' },
]

const isActive = useIsSlideActive()
</script>

<style scoped>
.gr-pit {
  height: 100%;
  box-sizing: border-box;
  padding: 12px 56px 10px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 10px;
  color: var(--fg);
  font-family: var(--font-body);
}

/* ---------- head ---------- */
.gr-pit-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.gr-pit-kicker {
  font: 700 0.66rem/1 var(--font-mono);
  letter-spacing: 0.2em;
  color: var(--accent);
}
.gr-pit-title {
  margin: 5px 0 0;
  font: 700 1.55rem/1.06 var(--font-display);
  letter-spacing: -0.035em;
  color: var(--fg);
}

/* ---------- body: three cases + debug rail ---------- */
.gr-pit-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 296px;
  gap: 16px;
  min-height: 0;
}

.gr-pit-table {
  display: grid;
  grid-template-columns: 66px repeat(3, minmax(0, 1fr));
  grid-template-rows: 58px repeat(4, minmax(0, 1fr));
  border: 1px solid var(--line);
  background: #171e22;
  min-height: 0;
}
.gr-trow {
  display: contents;
}

.gr-thmark {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  padding: 0 0 11px 11px;
  background: #1a2025;
}
.gr-thmark i {
  display: block;
  width: 9px;
  height: 9px;
  border: 1px solid rgba(255, 90, 31, 0.55);
}

.gr-tcase {
  display: flex;
  align-items: baseline;
  gap: 7px;
  min-width: 0;
  padding: 8px 11px 6px;
  background: #1a2025;
  border-left: 1px solid var(--line);
  overflow: hidden;
}
.gr-tcase-no {
  flex: none;
  font: 700 0.66rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: var(--accent);
}
.gr-tcase-title {
  margin: 0;
  min-width: 0;
  font: 700 0.92rem/1.16 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}

.gr-tlabel {
  display: flex;
  align-items: flex-start;
  padding: 8px 0 0 11px;
  background: #1a2025;
  border-top: 1px solid var(--line);
  white-space: nowrap;
  font: 700 0.78rem/1.2 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--fg-dim);
}
.gr-tlabel.is-fix {
  color: var(--accent);
  border-left: 3px solid var(--accent);
  padding-left: 8px;
  background: #24201c;
}
.gr-tlabel.is-tail {
  color: var(--fg);
}
.gr-tlabel.tick::before {
  content: '';
  flex: none;
  width: 5px;
  height: 5px;
  margin: 5px 7px 0 0;
  background: var(--good);
}

.gr-tcell {
  min-width: 0;
  padding: 7px 11px 6px;
  border-top: 1px solid var(--line);
  border-left: 1px solid var(--line);
  font: 500 0.78rem/1.28 var(--font-body);
  color: #9aa4ab;
  overflow: hidden;
}
.gr-tcell.is-judge { color: #b6bec4; }
.gr-tcell.is-fix {
  color: #e2e7e9;
  background: #24201c;
}
.gr-tcell.is-tail { color: var(--fg); }

/* ---------- debug rail ---------- */
.gr-debug {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  border: 1px solid var(--line);
  background: #171e22;
  min-height: 0;
}
.gr-debug-head {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gr-debug-k {
  font: 700 0.66rem/1 var(--font-mono);
  letter-spacing: 0.18em;
  color: #68747b;
}
.gr-debug-title {
  margin: 0;
  font: 700 0.98rem/1.1 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--fg);
}
.gr-debug-note {
  margin: 2px 0 0;
  font: 500 0.78rem/1.3 var(--font-body);
  color: var(--fg-dim);
}
.gr-debug-slot {
  margin-top: auto;
  padding-top: 10px;
}

/* ---------- foot ---------- */
.gr-pit-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 7px;
  border-top: 1px solid var(--line);
}
.gr-pit-foot i {
  flex: none;
  width: 5px;
  height: 5px;
  background: var(--accent);
}
.gr-pit-foot span {
  font: 500 0.86rem/1.2 var(--font-body);
  color: var(--fg);
}

/* ---------- motion ---------- */
.gr-tcase,
.gr-tlabel,
.gr-tcell,
.gr-debug,
.gr-pit-foot {
  opacity: 0;
}
.gr-pit.is-active .gr-tcase {
  animation: gr-pit-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(70ms + var(--j) * 55ms);
}
.gr-pit.is-active .gr-tlabel,
.gr-pit.is-active .gr-tcell {
  animation: gr-pit-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(140ms + var(--i) * 55ms + var(--j, 0) * 25ms);
}
.gr-pit.is-active .gr-debug {
  animation: gr-pit-in 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) 240ms both;
}
.gr-pit.is-active .gr-pit-foot {
  animation: gr-pit-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) 320ms both;
}
@keyframes gr-pit-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .gr-tcase,
  .gr-tlabel,
  .gr-tcell,
  .gr-debug,
  .gr-pit-foot {
    opacity: 1 !important;
    animation: none !important;
    transform: none !important;
  }
}
@media print {
  .gr-tcase,
  .gr-tlabel,
  .gr-tcell,
  .gr-debug,
  .gr-pit-foot {
    opacity: 1 !important;
    animation: none !important;
    transform: none !important;
  }
  .gr-pit-table { break-inside: avoid; }
}
</style>
