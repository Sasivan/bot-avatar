<script setup lang="ts">
import type { DemoAvatar } from '../../lib/avatars';

/** Pick one of the demo avatars in a clean, borderless flat tile grid with Icon/Word support. */
withDefaults(
  defineProps<{
    avatars: DemoAvatar[];
    label: string;
    wordMode?: boolean;
  }>(),
  {
    wordMode: false,
  },
);
const model = defineModel<string>({ required: true });
</script>

<template>
  <div class="picker" :class="{ words: wordMode }" role="radiogroup" :aria-label="label">
    <button
      v-for="a in avatars"
      :key="a.id"
      type="button"
      role="radio"
      :aria-checked="model === a.id"
      :aria-label="a.name"
      :title="a.name"
      class="avatar-tile"
      :class="{ on: model === a.id }"
      data-bot-zone
      @click="model = a.id"
    >
      <BotAvatar v-bind="a.bind" class="tile-avatar" :class="{ compact: wordMode }" />
      <span v-if="wordMode" class="tile-word">{{ a.name }}</span>
    </button>
  </div>
</template>

<style scoped>
.picker {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 6px;
  width: 100%;
}
.picker.words {
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
}
.avatar-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 44px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  color: var(--text-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.picker.words .avatar-tile {
  justify-content: flex-start;
  padding: 0 10px 0 7px;
  height: 42px;
}
.avatar-tile:hover {
  background: var(--surface-3);
  color: var(--text);
}
.avatar-tile:active {
  transform: scale(0.97);
}
.avatar-tile.on {
  background: color-mix(in srgb, var(--brand) 16%, var(--surface-2));
  color: var(--brand-text);
}
.tile-avatar {
  width: 30px;
  flex: none;
}
.tile-avatar.compact {
  width: 26px;
}
.tile-word {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
</style>
