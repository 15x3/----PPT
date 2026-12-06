<template>
  <div class="gmem">
    <div class="gmem-bg" :style="{ backgroundImage: `url(${bg})` }" aria-hidden="true" />
    <div class="gmem-veil" aria-hidden="true" />

    <header class="gmem-head">
      <h1 class="gmem-title">54 个生命，定格在两场火灾里</h1>
    </header>

    <div class="gmem-body">
      <div class="gmem-count">
        <b>54</b>
      </div>

      <div class="gmem-list">
        <article v-for="a in accidents" :key="a.date" class="gmem-item">
          <div class="gmem-meta">
            <time>{{ a.date }}</time>
            <em>{{ a.toll }}</em>
          </div>
          <b class="gmem-place">{{ a.place }}</b>
        </article>
      </div>
    </div>

    <footer class="gmem-foot">
      <p class="gmem-mourn">深切缅怀每一位遇难者，向所有逆火而行的消防救援人员致敬</p>
      <p class="gmem-question">面对危险，技术还能为生命做些什么？</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
const bg = `${import.meta.env.BASE_URL}media/memorial-fire.jpg`

const accidents = [
  {
    date: '2026.07.09',
    place: '晋江市陈埭镇 · 福建辉腾鞋业厂房',
    toll: '28 人遇难',
  },
  {
    date: '2026.12.05',
    place: '沈海高速宁德福鼎段 · 吉坑隧道',
    toll: '26 死 · 10 伤',
  },
]
</script>

<style scoped>
.gmem {
  position: relative;
  isolation: isolate;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px 56px 0;
  box-sizing: border-box;
}
.gmem-bg {
  position: absolute;
  inset: -92px -56px -54px;
  z-index: 0;
  background-position: center 42%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.95) brightness(0.9);
}
.gmem-veil {
  position: absolute;
  inset: -92px -56px -54px;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(7, 9, 10, 0.9) 0%, rgba(7, 9, 10, 0.68) 42%, rgba(7, 9, 10, 0.22) 100%),
    linear-gradient(180deg, rgba(7, 9, 10, 0.72) 0%, rgba(7, 9, 10, 0.16) 42%, rgba(7, 9, 10, 0.86) 100%);
}
.gmem-head, .gmem-body, .gmem-foot { position: relative; z-index: 1; }
.gmem-head { flex: none; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.gmem-title {
  margin: 10px 0 0;
  font: 700 1.9rem/1.1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--fg);
}

.gmem-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: 36px;
  align-items: center;
  padding: 16px 0;
}
.gmem-count { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px; }
.gmem-count b {
  font: 700 8.6rem/0.82 var(--font-display);
  letter-spacing: -0.06em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.gmem-list { display: flex; flex-direction: column; justify-content: space-between; align-self: stretch; padding: 8px 0; }
.gmem-item {
  display: grid;
  padding: 26px 0;
  border-top: 1px solid var(--line);
}
.gmem-item:last-child { border-bottom: 1px solid var(--line); }
.gmem-item time {
  font: 600 0.94rem/1.3 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.gmem-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 18px;
}
.gmem-place {
  display: block;
  margin-top: 10px;
  font: 700 1.2rem/1.35 var(--font-body);
  color: var(--fg);
}
.gmem-item em {
  justify-self: end;
  font: 700 1.24rem/1.2 var(--font-display);
  font-style: normal;
  color: var(--fg);
  text-align: right;
  white-space: nowrap;
}

.gmem-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0 0;
  border-top: 1px solid var(--line);
}
.gmem-foot p { margin: 0; }
.gmem-mourn { font: 500 0.82rem/1.5 var(--font-body); color: var(--fg-dim); }
.gmem-question { font: 700 1.05rem/1.3 var(--font-display); color: var(--accent); white-space: nowrap; }
</style>
