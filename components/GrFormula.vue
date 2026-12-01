<template>
  <div class="gr-formula">
    <div class="gr-formula-head">
      <div class="gr-formula-title">{{ title }}</div>
      <div class="gr-formula-total" v-html="render(total)" />
    </div>
    <div class="gr-terms">
      <div
        v-for="(t, i) in items"
        :key="i"
        class="gr-term"
        :class="{ on: i <= active, cur: i === active }"
      >
        <div class="gr-term-no">{{ String(i + 1).padStart(2, '0') }}</div>
        <div class="gr-term-tex" v-html="render(t.tex)" />
        <div class="gr-term-label">{{ t.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import katex from 'katex'

const props = defineProps({
  active: { type: Number, default: 0 },
  title: { type: String, default: 'PPO奖励机制代码编写与训练' },
  total: { type: String, default: 'R=\\Big(\\sum_i w_i\\,f_i(s,a)\\Big)\\cdot\\Delta t' },
  terms: {
    type: Array,
    default: () => [
      { tex: '+1.5\\ \\mathrm{clip}(v_x,\\,-0.5,\\,1.0)', label: '前进奖励 / FORWARD' },
      { tex: '+0.8\\ u', label: '直立姿态 / UPRIGHT' },
      { tex: '-0.35\\ |v-T|', label: '速度偏移 / VELOCITY' },
      { tex: '-0.12\\ e', label: '能量惩罚 / ENERGY' },
      { tex: '-0.025\\ |a|^2', label: '动作幅度 / ACTION' },
    ],
  },
})

const items = props.terms as Array<{ tex: string, label: string }>

const render = (tex: string) =>
  katex.renderToString(tex, { throwOnError: false, displayMode: false })
</script>
