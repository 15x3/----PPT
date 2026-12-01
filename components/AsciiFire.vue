<template>
  <pre class="ascii-fire" aria-hidden="true">{{ art }}</pre>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const W = 24
const H = 20
const CHARS = ' ..::-=+*#%@'

const art = ref('')
let heat: number[] = []
let timer = 0

const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function init() {}

function step() {
  const t = performance.now() / 1000
  const next = new Array(W * H).fill(0)
  for (let y = 0; y < H; y++) {
    const ty = y / (H - 1)
    const half = (0.10 + 0.74 * ty) * (W * 0.5)
    for (let x = 0; x < W; x++) {
      const sway = Math.sin(t * 2.1 + y * 0.55) * 0.9
      const dx = Math.abs(x - W / 2 + sway)
      if (dx > half) {
        next[y * W + x] = 0
        continue
      }
      const edge = 1 - dx / half
      const flick = 0.6
        + 0.32 * Math.sin(t * 7.3 + x * 1.7 + y * 0.9)
        + 0.12 * Math.sin(t * 13.1 + y * 2.3)
        + (Math.random() - 0.5) * 0.28
      const v = edge * (0.32 + 0.72 * ty) * flick
      next[y * W + x] = Math.max(0, Math.min(1, v))
    }
  }
  heat = next
}

function render() {
  const rows: string[] = []
  for (let y = 0; y < H; y++) {
    let line = ''
    for (let x = 0; x < W; x++) {
      const v = Math.min(1, Math.max(0, heat[y * W + x]))
      const idx = Math.min(CHARS.length - 1, Math.floor(v * CHARS.length))
      line += idx > 0 && Math.random() < 0.04 ? ' ' : CHARS[idx]
    }
    rows.push(line)
  }
  art.value = rows.join('\n')
}

function loop() {
  step()
  render()
  timer = window.setTimeout(loop, 80)
}

onMounted(() => {
  init()
  render()
  if (!REDUCE)
    loop()
})

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<style scoped>
.ascii-fire {
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  font: 500 10px/0.94 var(--font-mono, monospace);
  letter-spacing: 0.04em;
  color: #ffb057;
  text-shadow:
    0 0 6px rgba(255, 90, 31, 0.85),
    0 0 18px rgba(255, 90, 31, 0.45);
  white-space: pre;
  pointer-events: none;
  user-select: none;
  mix-blend-mode: screen;
}
</style>
