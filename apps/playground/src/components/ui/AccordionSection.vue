<script setup lang="ts">
import { ref } from 'vue';
import Icon, { type IconName } from './Icon.vue';

const props = withDefaults(
  defineProps<{
    title: string;
    icon?: IconName;
    badge?: string;
    defaultOpen?: boolean;
  }>(),
  {
    defaultOpen: false,
  },
);

const open = ref(props.defaultOpen);
</script>

<template>
  <section class="acc" :class="{ open }">
    <div class="acc-head-bar">
      <button
        type="button"
        class="acc-head"
        :aria-expanded="open"
        @click="open = !open"
      >
        <span class="acc-title-wrap">
          <Icon v-if="icon" :name="icon" :size="15" class="acc-icon" />
          <span class="acc-title">{{ title }}</span>
        </span>
        <span class="acc-meta">
          <span v-if="badge" class="acc-badge">{{ badge }}</span>
        </span>
      </button>
      <div class="acc-right">
        <div v-if="$slots.actions" class="acc-actions" @click.stop>
          <slot name="actions" />
        </div>
        <button
          type="button"
          class="acc-chev-btn"
          :aria-expanded="open"
          :aria-label="title"
          @click="open = !open"
        >
          <Icon name="chevron-right" :size="15" class="acc-chev" />
        </button>
      </div>
    </div>
    <div v-show="open" class="acc-body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.acc {
  width: 100%;
  border-top: 1px solid var(--border);
  padding-top: 6px;
}
.acc-head-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-radius: var(--radius-sm);
  transition: background-color 0.14s ease;
}
.acc-head-bar:hover {
  background: var(--surface-2);
}
.acc-head {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 4px 9px 8px;
  border: 0;
  background: transparent;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.acc-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.acc-icon {
  color: var(--text-3);
  flex: none;
  transition: color 0.14s ease;
}
.acc.open .acc-icon {
  color: var(--brand-text);
}
.acc-title {
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.acc-meta {
  display: inline-flex;
  align-items: center;
  flex: none;
}
.acc-badge {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
.acc-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-right: 4px;
  flex: none;
}
.acc-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.acc-chev-btn {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--text-3);
  cursor: pointer;
  transition: color 0.14s ease;
}
.acc-chev-btn:hover {
  color: var(--text);
}
.acc-chev {
  transition: transform 0.18s var(--ease), color 0.14s ease;
}
.acc.open .acc-chev {
  transform: rotate(90deg);
  color: var(--text-2);
}
.acc-body {
  display: grid;
  gap: 12px;
  padding: 10px 2px 6px;
}
</style>
