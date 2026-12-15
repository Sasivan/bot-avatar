<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { AvatarExpression, AvatarTrack } from '@bot-avatar/core';
import { BotAvatar } from '@bot-avatar/vue';
import SegmentedControl from '../ui/SegmentedControl.vue';
import UiSwitch from '../ui/UiSwitch.vue';
import RangeField from '../ui/RangeField.vue';
import UiCard from '../ui/UiCard.vue';
import Icon from '../ui/Icon.vue';
import AvatarStage from '../avatar/AvatarStage.vue';
import ActionBar from '../avatar/ActionBar.vue';
import AvatarPicker from './AvatarPicker.vue';
import { allAvatars, demoAvatars, hiddenAvatarIds, toggleAvatarHidden } from '../../lib/avatars';
import { getAvatarControls } from '../../lib/expressions_and_actions';
import { t } from '../../i18n';

const avatarId = ref('rin');
const expression = ref<AvatarExpression>('neutral');
const track = ref<AvatarTrack>('page');
const blink = ref(true);
const size = ref(220);

const avatar = computed(() => demoAvatars.value.find((a) => a.id === avatarId.value) ?? demoAvatars.value[0]);
const activeControls = computed(() => getAvatarControls(avatar.value.id));

// changing the avatar back to a neutral expression
watch(() => avatar.value.id, () => {
  expression.value = 'neutral';
});
// a hidden or deleted avatar → switch to the first visible one
watch(demoAvatars, (list) => {
  if (!list.some((a) => a.id === avatarId.value)) avatarId.value = list[0]?.id ?? 'rin';
});

const el = ref<InstanceType<typeof BotAvatar> | null>(null);
const trackOptions = computed(() => [
  { value: 'page' as const, label: t('home.play.trackPage') },
  { value: 'hover' as const, label: t('home.play.trackHover') },
]);

// avatar popup: show / hide avatars in the panel
const showAvatarPopup = ref(false);
const avatarField = ref<HTMLElement | null>(null);
function closeOnOutside(e: MouseEvent) {
  if (!showAvatarPopup.value) return;
  if (avatarField.value && e.target instanceof Node && avatarField.value.contains(e.target)) return;
  showAvatarPopup.value = false;
}
function closeOnEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') showAvatarPopup.value = false;
}
onMounted(() => {
  document.addEventListener('mousedown', closeOnOutside);
  document.addEventListener('keydown', closeOnEsc);
});
onBeforeUnmount(() => {
  document.removeEventListener('mousedown', closeOnOutside);
  document.removeEventListener('keydown', closeOnEsc);
});
</script>

<template>
  <section id="playground" class="section">
    <div class="container">
      <div class="grid">
        <div class="stage-wrap" :data-bot-zone="track === 'hover' ? '' : undefined" :class="{ zone: track === 'hover' }">
          <AvatarStage tall>
            <BotAvatar
              :key="avatar.id" ref="el" v-bind="avatar.bind" :track="track" :expression="expression"
              :blink="blink ? undefined : 'off'" :style="{ width: size + 'px' }"
            />
            <template #footer>
              <ActionBar :target="el" :actions="activeControls.actions" center />
              <p v-if="track === 'hover'" class="hint">{{ t('home.play.hoverHint') }}</p>
            </template>
          </AvatarStage>
        </div>

        <UiCard class="controls" pad="lg">
          <div ref="avatarField" class="field avatar-field">
            <div class="field-head">
              <span class="label">{{ t('home.play.avatar') }}</span>
              <button
                type="button"
                class="popup-btn"
                :class="{ on: showAvatarPopup }"
                :aria-expanded="showAvatarPopup"
                aria-haspopup="dialog"
                aria-label="Show or hide avatars"
                title="Show or hide avatars"
                @click="showAvatarPopup = !showAvatarPopup"
              >
                <Icon :name="showAvatarPopup ? 'eye-off' : 'eye'" :size="15" />
              </button>
            </div>
            <AvatarPicker v-model="avatarId" :avatars="demoAvatars" :label="t('home.play.avatar')" />
            <div v-if="showAvatarPopup" class="avatar-popup" role="dialog" aria-label="Show or hide avatars">
              <p class="popup-title">Show or hide avatars</p>
              <button
                v-for="a in allAvatars"
                :key="a.id"
                type="button"
                class="popup-row"
                :class="{ off: hiddenAvatarIds.includes(a.id) }"
                role="switch"
                :aria-checked="!hiddenAvatarIds.includes(a.id)"
                :title="hiddenAvatarIds.includes(a.id) ? `Show ${a.name}` : `Hide ${a.name}`"
                @click="toggleAvatarHidden(a.id)"
              >
                <BotAvatar v-bind="a.bind" class="mini" />
                <span class="popup-name">{{ a.name }}</span>
                <span class="toggle" :class="{ on: !hiddenAvatarIds.includes(a.id) }" aria-hidden="true"><span class="knob" /></span>
              </button>
            </div>
          </div>
          <div class="field expr-field">
            <span class="label">{{ t('home.play.expression') }}</span>
            <div class="expr-grid" role="radiogroup" :aria-label="t('home.play.expression')">
              <button
                v-for="opt in activeControls.expressions"
                :key="opt.value"
                type="button"
                class="expr-btn"
                :class="{ active: expression === opt.value }"
                @click="expression = opt.value"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>
          <div class="row2">
            <div class="field">
              <span class="label">{{ t('home.play.track') }}</span>
              <SegmentedControl v-model="track" :options="trackOptions" :label="t('home.play.track')" />
            </div>
            <div class="field">
              <span class="label">&nbsp;</span>
              <UiSwitch v-model="blink" :label="t('home.play.blink')" />
            </div>
          </div>
          <RangeField id="pg-size" v-model="size" :label="t('home.play.size')" :min="48" :max="260" :step="4" :display="size + 'px'" />
        </UiCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 20px 0 24px; }
.grid {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; align-items: stretch;
  min-height: calc(100vh - var(--header-h) - 44px);
}
.stage-wrap { display: grid; border-radius: var(--radius-xl); transition: box-shadow 0.2s; }
.stage-wrap.zone { box-shadow: 0 0 0 2px var(--brand-line); }
.stage-wrap :deep(.stage) { height: 100%; }
.stage-wrap :deep(bot-avatar) { max-width: 70vw; }
.hint { color: var(--text-3); font-size: 12.5px; }
.controls { display: grid; gap: 22px; align-content: start; }
.field { display: grid; gap: 8px; justify-items: start; min-width: 0; width: 100%; }
.label { font-size: 12.5px; font-weight: 650; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.04em; }
.avatar-field { position: relative; }
.field-head { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.popup-btn {
  width: 28px; height: 28px; display: grid; place-items: center; border-radius: var(--radius-sm);
  border: 1px solid var(--border); background: var(--surface-2); color: var(--text-2); cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s;
}
.popup-btn:hover, .popup-btn.on { border-color: var(--brand-line); color: var(--text); background: var(--surface-3); }
.avatar-popup {
  position: absolute; top: 34px; right: 0; z-index: 30; width: min(280px, 100%);
  display: grid; gap: 4px; padding: 10px; border-radius: var(--radius);
  background: var(--surface); border: 1px solid var(--border-strong); box-shadow: var(--shadow-lg);
}
.popup-title { font-size: 11.5px; font-weight: 650; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.04em; padding: 2px 4px 6px; }
.popup-row {
  display: flex; align-items: center; gap: 9px; width: 100%; padding: 5px 8px 5px 5px; border-radius: var(--radius-sm);
  border: 1px solid transparent; background: transparent; color: var(--text); font: inherit; font-size: 13.5px; font-weight: 550;
  cursor: pointer; text-align: left; transition: background-color 0.15s, border-color 0.15s;
}
.popup-row:hover { background: var(--surface-2); }
.popup-row.off .popup-name { color: var(--text-3); text-decoration: line-through; }
.popup-row.off .mini { opacity: 0.4; filter: grayscale(1); }
.mini { width: 26px; flex: none; }
.popup-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.toggle {
  position: relative; flex: none; width: 30px; height: 18px; border-radius: 999px;
  background: var(--surface-3); border: 1px solid var(--border-strong); transition: background-color 0.18s, border-color 0.18s;
}
.toggle.on { background: var(--brand); border-color: var(--brand); }
.knob {
  position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 50%; background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25); transition: transform 0.18s var(--ease);
}
.toggle.on .knob { transform: translateX(12px); }
.expr-grid {
  display: flex; flex-wrap: wrap; gap: 4px; width: 100%; padding: 3px;
  border-radius: 10px; background: var(--surface-2); border: 1px solid var(--border);
}
.expr-btn {
  padding: 6px 12px; border: 0; border-radius: var(--radius-xs); font: inherit; font-size: 13px; font-weight: 550;
  background: transparent; color: var(--text-2); cursor: pointer; white-space: nowrap;
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}
.expr-btn:hover { color: var(--text); }
.expr-btn.active { background: var(--surface-3); color: var(--text); box-shadow: var(--shadow-sm), 0 0 0 1px var(--border); }
.row2 { display: flex; flex-wrap: wrap; gap: 22px 32px; }
.row2 .field:last-child { align-self: end; padding-bottom: 6px; }
@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); min-height: 0; }
}
</style>
