<template>
  <div class="cd" @click.stop @mousedown.stop>
    <div class="cd-display" :class="{ run: running, done: remaining === 0 }">
      {{ mm }}<i>:</i>{{ ss }}
    </div>

    <div class="cd-progress"><i :style="{ width: pct + '%' }" /></div>

    <div class="cd-presets">
      <button
        v-for="p in presets"
        :key="p"
        type="button"
        :class="{ on: duration === p * 60 }"
        @click.stop="setMinutes(p)"
      >{{ p }}′</button>
    </div>

    <div class="cd-custom">
      <span>自定义</span>
      <input
        v-model.number="customMin"
        type="number"
        min="1"
        max="60"
        step="1"
        @click.stop
        @change="setCustom"
      >
      <span>分</span>
      <button type="button" @click.stop="setCustom">设定</button>
    </div>

    <div class="cd-actions">
      <button type="button" class="main" @click.stop="toggle">
        {{ running ? '暂停' : (remaining === 0 ? '重新开始' : '开始') }}
      </button>
      <button type="button" class="minor" @click.stop="reset">重置</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

const presets = [3, 5, 10, 15]

const duration = ref(600)
const remaining = ref(600)
const running = ref(false)
const customMin = ref(10)

let timer = 0
let endAt = 0

const mm = computed(() => String(Math.floor(remaining.value / 60)).padStart(2, '0'))
const ss = computed(() => String(remaining.value % 60).padStart(2, '0'))
const pct = computed(() => duration.value ? (remaining.value / duration.value) * 100 : 0)

function clear() {
  window.clearInterval(timer)
  timer = 0
}

function tick() {
  remaining.value = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
  if (remaining.value <= 0) {
    clear()
    running.value = false
  }
}

function start() {
  if (remaining.value <= 0)
    remaining.value = duration.value
  endAt = Date.now() + remaining.value * 1000
  running.value = true
  clear()
  timer = window.setInterval(tick, 250)
}

function pause() {
  running.value = false
  clear()
  remaining.value = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
}

function toggle() {
  running.value ? pause() : start()
}

function reset() {
  clear()
  running.value = false
  remaining.value = duration.value
}

function setMinutes(min: number) {
  clear()
  running.value = false
  duration.value = min * 60
  remaining.value = duration.value
  customMin.value = min
}

function setCustom() {
  const min = Math.min(60, Math.max(1, Number(customMin.value) || 1))
  customMin.value = min
  setMinutes(min)
}

onBeforeUnmount(clear)
</script>

<style scoped>
.cd {
  margin-top: 16px;
  padding: 13px 13px 14px;
  border: 1px solid var(--line);
  border-top: 2px solid var(--accent);
  background: #0b0e10;
}

.cd-display {
  text-align: center;
  font: 700 3.05rem/1 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--fg);
  font-variant-numeric: tabular-nums;
}
.cd-display i {
  margin: 0 2px;
  font-style: normal;
  color: rgba(255, 90, 31, 0.65);
  animation: cd-blink 1s steps(2, start) infinite;
}
.cd-display.run { color: #ffd9c7; text-shadow: 0 0 14px rgba(255, 90, 31, 0.35); }
.cd-display.done { color: var(--accent); }
@keyframes cd-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

.cd-progress {
  height: 4px;
  margin: 10px 0 11px;
  background: #1b2126;
}
.cd-progress i {
  display: block;
  height: 100%;
  background: var(--accent);
  transition: width 0.25s linear;
}

.cd-presets {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}
.cd-presets button,
.cd-custom button,
.cd-actions button {
  font: 600 0.56rem/1 var(--font-mono);
  color: var(--fg-dim);
  background: transparent;
  border: 1px solid #2c363d;
  padding: 7px 0;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}
.cd-presets button:hover,
.cd-custom button:hover,
.cd-actions button:hover {
  color: var(--fg);
  border-color: #4a565e;
}
.cd-presets button.on {
  color: var(--accent);
  border-color: rgba(255, 90, 31, 0.55);
  background: rgba(255, 90, 31, 0.08);
}

.cd-custom {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  font: 500 0.46rem/1 var(--font-mono);
  color: #6c777e;
}
.cd-custom input {
  width: 42px;
  padding: 5px 4px;
  background: #0d1114;
  border: 1px solid #2c363d;
  color: var(--fg);
  font: 600 0.52rem/1 var(--font-mono);
  text-align: center;
}
.cd-custom input:focus {
  outline: none;
  border-color: var(--accent);
}
.cd-custom button {
  margin-left: auto;
  padding: 4px 8px;
}

.cd-actions {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 5px;
  margin-top: 7px;
}
.cd-actions .main {
  padding: 10px 0;
  font-size: 0.64rem;
  color: #08090a;
  background: var(--accent);
  border-color: var(--accent);
}
.cd-actions .main:hover { background: #ff7a45; color: #08090a; }
.cd-actions .minor { padding: 10px 0; }

@media print {
  .cd-presets, .cd-custom, .cd-actions { display: none; }
}
</style>
