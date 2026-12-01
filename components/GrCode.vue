<template>
  <div class="gr-ide" :data-len="typed.join('').length">
    <div class="gr-ide-bar">
      <i /><i /><i />
      <span class="gr-ide-file">{{ file }}</span>
      <span style="margin-left:auto">{{ meta }}</span>
    </div>
    <div class="gr-ide-body">
      <div
        v-for="(l, i) in lines"
        :key="i"
        class="gr-code-line"
        :class="{ done: done[i] }"
      >
        <span class="gr-code-no">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="gr-code-text">{{ typed[i] }}<span v-if="i === caretLine && running" class="gr-caret" /></span>
        <span class="gr-code-note">{{ l.note }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'

const props = defineProps({
  file: { type: String, default: 'reward_shaping.py' },
  meta: { type: String, default: 'PPO / TASK 04' },
  code: {
    type: Array,
    default: () => [
      { code: 'def reward(obs, act):', note: '' },
      { code: '    v = obs["forward_speed"]', note: '' },
      { code: '    u = obs["upright"]', note: '' },
      { code: '    e = obs["energy"]', note: '' },
      { code: '    r  = 1.5 * clip(v, -0.5, 1.0)', note: '前进奖励' },
      { code: '    r += 0.8 * u', note: '直立姿态' },
      { code: '    r -= 0.35 * abs(v - TARGET)', note: '速度偏移' },
      { code: '    r -= 0.12 * e', note: '能量惩罚' },
      { code: '    r -= 0.025 * abs(act) ** 2', note: '动作幅度' },
      { code: '    self.steps += 1', note: '统计计数' },
      { code: '    self.episode_forward += progress', note: '' },
      { code: '    self.episode_upright += upright', note: '' },
      { code: '    self.episode_energy += energy', note: '' },
      { code: '    return r * dt', note: '' },
    ],
  },
})

const lines = props.code as Array<{ code: string, note: string }>

const CHAR_MS = 12
const LINE_PAUSE = 70
const START_DELAY = 300

const schedule: Array<{ start: number, end: number }> = []
let cursor = START_DELAY
for (const l of lines) {
  const dur = l.code.length * CHAR_MS
  schedule.push({ start: cursor, end: cursor + dur })
  cursor += dur + LINE_PAUSE
}
const TOTAL_MS = cursor

const typed = ref<string[]>(lines.map(() => ''))
const done = ref<boolean[]>(lines.map(() => false))
const caretLine = ref(0)
const running = ref(false)

let raf = 0
let t0 = 0

const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function reset() {
  typed.value = lines.map(() => '')
  done.value = lines.map(() => false)
  caretLine.value = 0
}

function finish() {
  typed.value = lines.map(l => l.code)
  done.value = lines.map(() => true)
  caretLine.value = lines.length
  running.value = false
}

function frame() {
  const elapsed = performance.now() - t0
  const nextTyped: string[] = []
  const nextDone: boolean[] = []
  let caret = 0

  for (let i = 0; i < lines.length; i++) {
    const s = schedule[i]
    if (elapsed >= s.end) {
      nextTyped.push(lines[i].code)
      nextDone.push(true)
    }
    else if (elapsed <= s.start) {
      nextTyped.push('')
      nextDone.push(false)
      if (caret === 0)
        caret = i
    }
    else {
      const n = Math.floor((elapsed - s.start) / CHAR_MS)
      nextTyped.push(lines[i].code.slice(0, n))
      nextDone.push(false)
      caret = i
    }
  }

  typed.value = nextTyped
  done.value = nextDone
  caretLine.value = caret

  if (elapsed < TOTAL_MS)
    raf = requestAnimationFrame(frame)
  else
    running.value = false
}

function start() {
  cancelAnimationFrame(raf)
  if (REDUCE) {
    finish()
    return
  }
  reset()
  running.value = true
  t0 = performance.now()
  raf = requestAnimationFrame(frame)
}

onSlideEnter(() => start())

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>
