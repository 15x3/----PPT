<template>
  <figure class="gr-slot" :style="{ '--ratio': ratio }">
    <img v-if="src" :src="src" :alt="label" draggable="false">
    <template v-else>
      <span class="gr-slot-frame" aria-hidden="true"><i /><i /><i /><i /></span>
      <span class="gr-slot-kicker">{{ kicker }}</span>
      <span class="gr-slot-label">{{ label }}</span>
      <span v-if="note" class="gr-slot-note">{{ note }}</span>
      <span class="gr-slot-tag">待补素材</span>
    </template>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
/**
 * Image / video placeholder frame.
 * Fill it later by passing `src` (e.g. src="/media/survey-visit.jpg"); the
 * placeholder chrome disappears automatically once a source is provided.
 */
withDefaults(
  defineProps<{
    label: string
    note?: string
    kicker?: string
    ratio?: string
    src?: string
    caption?: string
  }>(),
  {
    note: '',
    kicker: 'IMAGE SLOT',
    ratio: '16 / 9',
    src: '',
    caption: '',
  },
)
</script>

<style scoped>
.gr-slot {
  position: relative;
  width: 100%;
  aspect-ratio: var(--ratio, 16 / 9);
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.6rem;
  overflow: hidden;
  background:
    repeating-linear-gradient(
      -45deg,
      rgba(255, 90, 31, 0.045) 0,
      rgba(255, 90, 31, 0.045) 6px,
      transparent 6px,
      transparent 14px
    ),
    var(--ink-2);
  border: 1px dashed rgba(255, 90, 31, 0.5);
}

.gr-slot img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gr-slot-frame {
  position: absolute;
  inset: 6px;
  pointer-events: none;
}
.gr-slot-frame i {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 0 solid rgba(255, 90, 31, 0.75);
}
.gr-slot-frame i:nth-child(1) { left: 0; top: 0; border-left-width: 1px; border-top-width: 1px; }
.gr-slot-frame i:nth-child(2) { right: 0; top: 0; border-right-width: 1px; border-top-width: 1px; }
.gr-slot-frame i:nth-child(3) { left: 0; bottom: 0; border-left-width: 1px; border-bottom-width: 1px; }
.gr-slot-frame i:nth-child(4) { right: 0; bottom: 0; border-right-width: 1px; border-bottom-width: 1px; }

.gr-slot-kicker {
  font: 600 0.66rem/1 var(--font-mono);
  letter-spacing: 0.16em;
  color: rgba(255, 90, 31, 0.72);
}

.gr-slot-label {
  padding: 0 0.5rem;
  font: 700 0.82rem/1.35 var(--font-body);
  letter-spacing: 0.02em;
  text-align: center;
  color: var(--fg);
}

.gr-slot-note {
  padding: 0 0.8rem;
  font: 500 0.78rem/1.4 var(--font-body);
  text-align: center;
  color: var(--fg-dim);
}

.gr-slot-tag {
  position: absolute;
  right: 10px;
  bottom: 8px;
  padding: 2px 6px;
  font: 700 0.78rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--on-accent);
  background: var(--accent);
}

.gr-slot figcaption {
  position: absolute;
  left: 10px;
  bottom: 8px;
  font: 500 0.78rem/1.3 var(--font-mono);
  color: var(--fg-dim);
}

@media print {
  .gr-slot { break-inside: avoid; }
}
</style>
