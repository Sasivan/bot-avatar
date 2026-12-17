<script setup lang="ts">
import type { AvatarAction } from '@bot-avatar/core';
import UiButton from '../ui/UiButton.vue';
import { ACTIONS } from '../../lib/avatars';
import type { ButtonOption } from '../../lib/expressions_and_actions';
import { t } from '../../i18n';

const props = defineProps<{
  target: { play(a: AvatarAction): unknown } | null;
  center?: boolean;
  actions?: ButtonOption<AvatarAction>[];
}>();

const emit = defineEmits<{
  play: [action: AvatarAction];
}>();

function trigger(action: AvatarAction) {
  props.target?.play(action);
  emit('play', action);
}
</script>

<template>
  <div class="acts" :class="{ center }" role="group" :aria-label="t('common.actions')">
    <template v-if="props.actions && props.actions.length">
      <UiButton v-for="a in props.actions" :key="a.value" size="sm" variant="soft" @click="trigger(a.value)">{{ a.label }}</UiButton>
    </template>
    <template v-else>
      <UiButton v-for="a in ACTIONS" :key="a" size="sm" variant="soft" @click="trigger(a)">{{ t(('common.action.' + a) as Parameters<typeof t>[0]) }}</UiButton>
    </template>
  </div>
</template>

<style scoped>
.acts { display: flex; flex-wrap: wrap; gap: 6px; }
.center { justify-content: center; }
</style>
