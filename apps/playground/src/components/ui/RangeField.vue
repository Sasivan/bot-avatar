<script setup lang="ts">
import { computed } from 'vue';

/** A consistent, unoutlined studio slider bar with dynamic fill track and tabular numeric readout. */
const props = defineProps<{
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  display: string;
}>();

const model = defineModel<number>({ required: true });

const fillPercent = computed(() => {
  const span = props.max - props.min;
  if (span <= 0) return '0%';
  const pct = ((model.value - props.min) / span) * 100;
  return `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`;
});
</script>

<template>
  <div class="range">
    <label :for="id" class="range-label" :title="label">
      <span v-if="$slots.icon" class="range-icon" aria-hidden="true">
        <slot name="icon" />
      </span>
      <span class="range-text">{{ label }}</span>
    </label>
    <div class="slider-wrap" :style="{ '--fill-pct': fillPercent }">
      <input :id="id" v-model.number="model" type="range" :min="min" :max="max" :step="step" />
    </div>
    <output :for="id" class="range-val">{{ display }}</output>
  </div>
</template>

<style scoped>
.range {
  display: grid;
  grid-template-columns: minmax(96px, 8.6em) minmax(0, 1fr) 3.8em;
  align-items: center;
  gap: 12px;
  min-height: 28px;
}
.range-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 550;
  color: var(--text-2);
  min-width: 0;
  cursor: pointer;
}
.range-icon {
  display: inline-flex;
  align-items: center;
  color: var(--text-3);
  flex: none;
}
.range-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.slider-wrap {
  position: relative;
  display: flex;
  align-items: center;
  height: 22px;
}
input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  margin: 0;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--brand) 0%,
    var(--brand) var(--fill-pct, 50%),
    var(--surface-3) var(--fill-pct, 50%),
    var(--surface-3) 100%
  );
  cursor: pointer;
}
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 15px;
  height: 15px;
  border: 0;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  transition: transform 0.14s var(--ease), box-shadow 0.14s ease;
}
input[type="range"]:hover::-webkit-slider-thumb {
  transform: scale(1.14);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.32), 0 0 0 5px var(--brand-soft);
}
input[type="range"]:active::-webkit-slider-thumb {
  transform: scale(1.06);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28), 0 0 0 7px var(--brand-soft);
}
input[type="range"]::-moz-range-track {
  height: 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
}
input[type="range"]::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border: 0;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  transition: transform 0.14s var(--ease), box-shadow 0.14s ease;
}
.range-val {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-2);
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-family: var(--font-mono);
  white-space: nowrap;
}
@media (max-width: 440px) {
  .range {
    grid-template-columns: minmax(82px, 7em) minmax(0, 1fr) 3.4em;
    gap: 8px;
  }
}
</style>
