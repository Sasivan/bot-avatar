<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch, type Component } from 'vue';
import type { AvatarAction, AvatarExpression, AvatarTrack } from '@bot-avatar/core';
import { BotAvatar } from '@bot-avatar/vue';
import {
  Activity,
  Angry,
  Annoyed,
  Aperture,
  Ban,
  BedDouble,
  Camera,
  CircleOff,
  CloudRain,
  Coffee,
  Compass,
  Contrast,
  Cpu,
  Crosshair,
  Crown,
  Droplets,
  Eraser,
  Eye,
  FastForward,
  Feather,
  Flame,
  Flower2,
  Frown,
  Gem,
  Grid3x3,
  Heart,
  Laugh,
  Layers,
  LayoutGrid,
  Leaf,
  Lightbulb,
  Maximize2,
  Meh,
  Monitor,
  Moon,
  MoonStar,
  Mountain,
  MousePointerClick,
  MoveVertical,
  Music,
  Orbit,
  Paintbrush,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Smile,
  Snowflake,
  Sparkle,
  Sparkles,
  Star,
  Sun,
  Sunset,
  Theater,
  Tv,
  Type,
  Users,
  Volume2,
  VolumeX,
  Wand2,
  Waves,
  Wind,
  Zap,
  ZoomIn,
} from 'lucide-vue-next';
import RangeField from '../ui/RangeField.vue';
import UiCard from '../ui/UiCard.vue';
import AccordionSection from '../ui/AccordionSection.vue';
import AvatarStage from '../avatar/AvatarStage.vue';
import ActionBar from '../avatar/ActionBar.vue';
import ReactionIcon from '../avatar/ReactionIcon.vue';
import AvatarPicker from './AvatarPicker.vue';
import { allAvatars, demoAvatars, hiddenAvatarIds, toggleAvatarHidden } from '../../lib/avatars';
import { getAvatarControls } from '../../lib/expressions_and_actions';
import { ATMOSPHERE_MODES, classifyActionReaction, type AtmosphereMode } from '../../lib/atmosphere';
import { ROSTER_PROPS, type RosterPropId } from '../../lib/props';
import {
  AESTHETIC_FILTERS,
  DEFAULT_FILTER_SLIDERS,
  type AestheticFilterId,
  type FilterSliders,
} from '../../lib/filters';
import { captureTransparentSnapshot } from '../../lib/snapshot';
import { useAnimeSfx, type AnimeSfxId } from '../../composables/useAnimeSfx';
import type { PhysicsConfig } from '../../composables/useAvatarPhysics';
import {
  REACTION_CLIPS,
  REACTION_STICKERS,
  REACTION_SYNERGY,
  type ActiveSticker,
  type ReactionStickerId,
} from '../../lib/reactions';
import { t } from '../../i18n';

const PHYSICS_STORAGE_KEY = 'bot-avatar:physics-v1';
const WORD_MODE_STORAGE_KEY = 'bot-avatar:word-mode-v1';

function loadPhysicsPrefs(): PhysicsConfig {
  const defaults: PhysicsConfig = { enabled: true, squashStretch: true, layerLag: true, idleBreathing: true };
  try {
    const raw = localStorage.getItem(PHYSICS_STORAGE_KEY);
    if (!raw) return defaults;
    const p = JSON.parse(raw) as Partial<PhysicsConfig>;
    return {
      enabled: typeof p.enabled === 'boolean' ? p.enabled : defaults.enabled,
      squashStretch: typeof p.squashStretch === 'boolean' ? p.squashStretch : defaults.squashStretch,
      layerLag: typeof p.layerLag === 'boolean' ? p.layerLag : defaults.layerLag,
      idleBreathing: typeof p.idleBreathing === 'boolean' ? p.idleBreathing : defaults.idleBreathing,
    };
  } catch {
    return defaults;
  }
}

function loadWordMode(): boolean {
  try {
    return localStorage.getItem(WORD_MODE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

const wordMode = ref(loadWordMode());
watch(wordMode, (v) => {
  try {
    localStorage.setItem(WORD_MODE_STORAGE_KEY, v ? '1' : '0');
  } catch {
    /* ignore */
  }
});

const avatarId = ref('rin');
const expression = ref<AvatarExpression>('neutral');
const track = ref<AvatarTrack>('page');
const blink = ref(true);
const scenicBg = ref(true);
const bgMouseMotion = ref(true);
const bgAvatarMotion = ref(true);
const bgMotionIntensity = ref(100);
const size = ref(220);
const atmosphere = ref<AtmosphereMode>('sakura');
const activeProps = ref<RosterPropId[]>([]);
const glassesOffsetY = ref(0);
const glassesScale = ref(1);
const actionSpeedlines = ref(true);
const speedlinePulse = ref(0);
const aestheticFilter = ref<AestheticFilterId>('none');
const filterSliders = reactive<FilterSliders>({ ...DEFAULT_FILTER_SLIDERS });
const physicsConfig = reactive<PhysicsConfig>(loadPhysicsPrefs());

watch(
  physicsConfig,
  (val) => {
    try {
      localStorage.setItem(PHYSICS_STORAGE_KEY, JSON.stringify(val));
    } catch {
      /* ignore */
    }
  },
  { deep: true },
);

const EXPRESSION_FALLBACK_POOL: Component[] = [
  Laugh,
  Star,
  Crown,
  Frown,
  Heart,
  Coffee,
  Music,
  Crosshair,
  Annoyed,
  BedDouble,
  Moon,
  Theater,
  Compass,
  Waves,
];

function pickSemanticExpressionIcon(val: string): Component {
  if (val === 'neutral') return Meh;
  if (val === 'happy') return Smile;
  if (val === 'angry') return Angry;
  if (val.includes('wink')) return Laugh;
  if (
    val.includes('shock') ||
    val.includes('surprise') ||
    val.includes('awe') ||
    val.includes('sparkle') ||
    val.includes('wonder') ||
    val.includes('alert') ||
    val.includes('eyed') ||
    val.includes('confusion')
  ) {
    return Star;
  }
  if (
    val.includes('smug') ||
    val.includes('smirk') ||
    val.includes('skeptic') ||
    val.includes('poise') ||
    val.includes('challenge') ||
    val.includes('discernment') ||
    val.includes('pounce') ||
    val.includes('poke')
  ) {
    return Crown;
  }
  if (
    val.includes('sad') ||
    val.includes('pout') ||
    val.includes('rain') ||
    val.includes('tears') ||
    val.includes('sorrow') ||
    val.includes('longing') ||
    val.includes('regret') ||
    val.includes('whine') ||
    val.includes('lonely') ||
    val.includes('droopy')
  ) {
    return Frown;
  }
  if (val.includes('humming') || val.includes('piano')) return Music;
  if (val.includes('tea') || val.includes('tasting') || val.includes('calm') || val.includes('serene')) return Coffee;
  if (val.includes('bliss') || val.includes('fond') || val.includes('warmth') || val.includes('devotion')) return Heart;
  if (val.includes('glare') || val.includes('wrath') || val.includes('focus') || val.includes('resolve')) return Crosshair;
  if (val.includes('pinch') || val.includes('grin') || val.includes('meow')) return Annoyed;
  if (val.includes('sleep') || val.includes('nap') || val.includes('rest')) return BedDouble;
  if (val.includes('deadpan') || val.includes('trance') || val.includes('sigh')) return Moon;
  return Theater;
}

const ATMOSPHERE_ICONS: Record<AtmosphereMode, Component> = {
  none: Ban,
  sakura: Flower2,
  rain: CloudRain,
  snow: Snowflake,
  fireflies: Sparkle,
  embers: Flame,
  stars: Sparkles,
  bubbles: Droplets,
  feathers: Feather,
  shards: Gem,
  speedlines: Zap,
  aura: Orbit,
  leaves: Leaf,
};

const FILTER_ICONS: Record<AestheticFilterId, Component> = {
  none: CircleOff,
  bloom: Wand2,
  golden: Sunset,
  cyber: Cpu,
  moonlight: MoonStar,
  halftone: Grid3x3,
  vhs: Tv,
  matte: Aperture,
  pastel: Paintbrush,
  noir: Contrast,
  studio: Lightbulb,
};

const FILTER_SWATCHES: Record<AestheticFilterId, string> = {
  none: 'transparent',
  ...Object.fromEntries(AESTHETIC_FILTERS.map((f) => [f.id, f.swatch])),
} as Record<AestheticFilterId, string>;

const FILTER_OPTIONS: readonly { id: AestheticFilterId; swatch: string }[] = [
  { id: 'none', swatch: 'transparent' },
  ...AESTHETIC_FILTERS,
];

const TRACK_OPTIONS: readonly { value: AvatarTrack; icon: Component }[] = [
  { value: 'page', icon: Monitor },
  { value: 'hover', icon: MousePointerClick },
];

const activePropSet = computed(() => new Set(activeProps.value));
const hasGlassesActive = computed(() => activePropSet.value.has('04_infinity_glasses'));

const hasCustomSliders = computed(
  () =>
    filterSliders.brightness !== DEFAULT_FILTER_SLIDERS.brightness ||
    filterSliders.contrast !== DEFAULT_FILTER_SLIDERS.contrast ||
    filterSliders.saturation !== DEFAULT_FILTER_SLIDERS.saturation ||
    filterSliders.hue !== DEFAULT_FILTER_SLIDERS.hue ||
    filterSliders.glow !== DEFAULT_FILTER_SLIDERS.glow ||
    (aestheticFilter.value !== 'none' && filterSliders.intensity !== DEFAULT_FILTER_SLIDERS.intensity),
);

const hasAnyFilterChange = computed(() => aestheticFilter.value !== 'none' || hasCustomSliders.value);

const hasStageOverrides = computed(
  () => track.value !== 'page' || !blink.value || !actionSpeedlines.value || size.value !== 220,
);

const hasBgOverrides = computed(
  () => scenicBg.value || !bgMouseMotion.value || !bgAvatarMotion.value || bgMotionIntensity.value !== 100,
);

const filterSectionBadge = computed(() => {
  if (aestheticFilter.value !== 'none') {
    return t(('home.play.filterName.' + aestheticFilter.value) as Parameters<typeof t>[0]);
  }
  return hasCustomSliders.value ? 'Custom' : undefined;
});

const stickers = ref<ActiveSticker[]>([]);

const avatar = computed(() => demoAvatars.value.find((a) => a.id === avatarId.value) ?? demoAvatars.value[0]);
const activeControls = computed(() => getAvatarControls(avatar.value.id));

// Ensure 100% unique icon assignment across all active expressions for the current character
const expressionOptions = computed(() => {
  const used = new Set<Component>();
  return activeControls.value.expressions.map((opt) => {
    const val = String(opt.value);
    let icon = pickSemanticExpressionIcon(val);
    if (used.has(icon)) {
      icon = EXPRESSION_FALLBACK_POOL.find((cand) => !used.has(cand)) ?? icon;
    }
    used.add(icon);
    return { ...opt, icon };
  });
});

const activeExpressionLabel = computed(
  () => activeControls.value.expressions.find((e) => e.value === expression.value)?.label ?? expression.value,
);

watch(
  () => avatar.value.id,
  () => {
    const supported = getAvatarControls(avatar.value.id).expressions.map((e) => e.value);
    if (!supported.includes(expression.value)) {
      expression.value = 'neutral';
    }
  },
);

watch(demoAvatars, (list) => {
  if (!list.some((a) => a.id === avatarId.value)) avatarId.value = list[0]?.id ?? 'rin';
});

const el = ref<InstanceType<typeof BotAvatar> | null>(null);
const stageRef = ref<InstanceType<typeof AvatarStage> | null>(null);

const activeStickerIds = computed(() => new Set(stickers.value.map((s) => s.id)));

// Backend Web Audio SFX engine (auto-plays on emotes, hitboxes & shutter; muted via top-right button)
const { muted: sfxMuted, playSfx } = useAnimeSfx();

const STICKER_TO_SFX: Record<ReactionStickerId, AnimeSfxId> = {
  alert: 'alert',
  confused: 'confused',
  sweatdrop: 'sweatdrop',
  annoyed: 'annoyed',
  affection: 'affection',
  hype: 'hype',
  sleepy: 'sweatdrop',
  vibing: 'headpat',
  idea: 'idea',
};

let reactionSeq = 0;
const stickerTimers = new Map<number, ReturnType<typeof setTimeout>>();

function triggerSticker(id: ReactionStickerId, withSfx = true) {
  const uid = ++reactionSeq;
  const synergy = REACTION_SYNERGY[id];
  stickers.value = [...stickers.value.filter((s) => s.id !== id).slice(-2), { uid, id }];
  const timer = setTimeout(() => {
    stickers.value = stickers.value.filter((s) => s.uid !== uid);
    stickerTimers.delete(uid);
  }, synergy.durationMs);
  stickerTimers.set(uid, timer);

  const clip = REACTION_CLIPS[id];
  el.value?.play(clip);
  stageRef.value?.notifyAction(clip, 'emote');
  if (synergy.speedlines) triggerSpeedlinesIfEnabled();
  if (synergy.moKind) stageRef.value?.triggerCenterEffect(synergy.moKind, false);
  if (withSfx) {
    playSfx(STICKER_TO_SFX[id]);
  }
}

function triggerSpeedlinesIfEnabled() {
  if (actionSpeedlines.value) {
    speedlinePulse.value += 1;
  }
}

function onActionPlay(action: AvatarAction) {
  triggerSpeedlinesIfEnabled();
  stageRef.value?.notifyAction(action, 'action');
  stageRef.value?.triggerCenterEffect(classifyActionReaction(action));
}

function onHeadpat() {
  el.value?.play('happy');
  stageRef.value?.notifyAction('headpat', 'headpat');
  triggerSpeedlinesIfEnabled();
  playSfx('headpat');
}

let pokeAlt = false;
let pokeTimestamps: number[] = [];
function onPoke() {
  pokeAlt = !pokeAlt;
  const clip = pokeAlt ? 'nod' : 'blink';
  el.value?.play(clip);
  stageRef.value?.notifyAction('poke', 'poke');
  triggerSpeedlinesIfEnabled();
  playSfx('poke');
  const now = Date.now();
  pokeTimestamps = pokeTimestamps.filter((ts) => now - ts < 1800);
  pokeTimestamps.push(now);
  if (pokeTimestamps.length >= 3) {
    pokeTimestamps = [];
    triggerSticker('annoyed');
  }
}

function selectExpression(next: AvatarExpression) {
  expression.value = next;
  stageRef.value?.triggerSquash('expression');
}

function selectAtmosphere(mode: AtmosphereMode) {
  atmosphere.value = mode;
}

function toggleProp(id: RosterPropId) {
  if (activePropSet.value.has(id)) {
    activeProps.value = activeProps.value.filter((p) => p !== id);
  } else {
    activeProps.value = [...activeProps.value, id];
  }
}

function clearProps() {
  activeProps.value = [];
  glassesOffsetY.value = 0;
  glassesScale.value = 1;
}

function selectFilter(id: AestheticFilterId) {
  aestheticFilter.value = id;
}

function resetFilters() {
  aestheticFilter.value = 'none';
  Object.assign(filterSliders, DEFAULT_FILTER_SLIDERS);
}

function resetStageSettings() {
  track.value = 'page';
  blink.value = true;
  actionSpeedlines.value = true;
  size.value = 220;
}

function resetBackgroundSettings() {
  scenicBg.value = false;
  bgMouseMotion.value = true;
  bgAvatarMotion.value = true;
  bgMotionIntensity.value = 100;
}

function onAvatarPick(nextId: string) {
  avatarId.value = nextId;
}

function clearStageAll() {
  activeProps.value = [];
  glassesOffsetY.value = 0;
  glassesScale.value = 1;
  atmosphere.value = 'none';
  resetBackgroundSettings();
  resetFilters();
  expression.value = 'neutral';
  stickers.value = [];
  for (const timer of stickerTimers.values()) clearTimeout(timer);
  stickerTimers.clear();
  stageRef.value?.triggerSquash('expression');
}

// One-Click Transparent PNG Snapshot (icon-only camera button)
const snapshotBusy = ref(false);
const snapshotStatus = ref('');
let snapshotTimer: ReturnType<typeof setTimeout> | null = null;

async function takeSnapshot() {
  if (snapshotBusy.value) return;
  const target = stageRef.value?.getCaptureTarget();
  if (!target) return;

  snapshotBusy.value = true;
  snapshotStatus.value = '';
  try {
    await captureTransparentSnapshot(target, avatar.value.id);
    playSfx('shutter');
    snapshotStatus.value = t('home.play.snapshotSaved');
  } catch {
    snapshotStatus.value = t('home.play.snapshotFailed');
  } finally {
    snapshotBusy.value = false;
    if (snapshotTimer) clearTimeout(snapshotTimer);
    snapshotTimer = setTimeout(() => {
      snapshotStatus.value = '';
    }, 2400);
  }
}

// Avatar visibility popup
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
  for (const timer of stickerTimers.values()) clearTimeout(timer);
  stickerTimers.clear();
  if (snapshotTimer) clearTimeout(snapshotTimer);
});
</script>

<template>
  <section id="playground" class="section">
    <div class="container">
      <div class="grid">
        <div class="stage-wrap" :data-bot-zone="track === 'hover' ? '' : undefined" :class="{ zone: track === 'hover' }">
          <AvatarStage
            ref="stageRef"
            tall
            interactive
            :atmosphere="atmosphere"
            :active-props="activeProps"
            :glasses-offset-y="glassesOffsetY"
            :glasses-scale="glassesScale"
            :speedline-pulse="speedlinePulse"
            :stickers="stickers"
            :aesthetic-filter="aestheticFilter"
            :filter-sliders="filterSliders"
            :physics-config="physicsConfig"
            :scenic-bg="scenicBg"
            :bg-mouse-motion="bgMouseMotion"
            :bg-avatar-motion="bgAvatarMotion"
            :bg-motion-intensity="bgMotionIntensity"
            :avatar-size="size"
            @headpat="onHeadpat"
            @poke="onPoke"
          >
            <BotAvatar
              :key="avatar.id"
              ref="el"
              v-bind="avatar.bind"
              :track="track"
              :expression="expression"
              :blink="blink ? undefined : 'off'"
              :style="{ width: size + 'px' }"
            />
            <template #footer>
              <ActionBar :target="el" :actions="activeControls.actions" center @play="onActionPlay" />
              <p class="hint">{{ track === 'hover' ? t('home.play.hoverHint') : t('home.play.stageHint') }}</p>
            </template>
          </AvatarStage>
        </div>

        <UiCard class="controls" pad="lg">
          <!-- Top Toolbar: Panel Label on left; Icon/Word Toggle, Mute, Snapshot & Reset on top-right -->
          <div class="top-toolbar">
            <div class="top-title-wrap">
              <span class="panel-heading">{{ t('home.play.controlsTitle') }}</span>
              <span v-if="snapshotStatus" class="snapshot-status" role="status">{{ snapshotStatus }}</span>
            </div>

            <div class="top-actions">
              <button
                type="button"
                class="tool-icon-btn"
                :class="{ active: wordMode }"
                :aria-pressed="wordMode"
                :aria-label="wordMode ? t('home.play.showIcons') : t('home.play.showWords')"
                :title="wordMode ? t('home.play.showIcons') : t('home.play.showWords')"
                @click="wordMode = !wordMode"
              >
                <LayoutGrid v-if="wordMode" :size="16" />
                <Type v-else :size="16" />
              </button>
              <button
                type="button"
                class="tool-icon-btn"
                :class="{ muted: sfxMuted }"
                :aria-pressed="!sfxMuted"
                :aria-label="t('home.play.sfxToggle')"
                :title="t('home.play.sfxToggle')"
                @click="sfxMuted = !sfxMuted"
              >
                <VolumeX v-if="sfxMuted" :size="16" />
                <Volume2 v-else :size="16" />
              </button>
              <button
                type="button"
                class="tool-icon-btn primary"
                :disabled="snapshotBusy"
                :aria-label="t('home.play.snapshot')"
                :title="t('home.play.snapshot')"
                @click="takeSnapshot"
              >
                <Camera :size="16" />
              </button>
              <button
                type="button"
                class="tool-icon-btn"
                :aria-label="t('home.play.clearAll')"
                :title="t('home.play.clearAll')"
                @click="clearStageAll"
              >
                <RotateCcw :size="16" />
              </button>
            </div>
          </div>

          <!-- Avatar Picker -->
          <div ref="avatarField" class="control-block avatar-field">
            <div class="block-head">
              <span class="label">{{ t('home.play.avatar') }}</span>
              <button
                type="button"
                class="corner-icon-btn"
                :class="{ on: showAvatarPopup }"
                :aria-expanded="showAvatarPopup"
                aria-haspopup="dialog"
                aria-label="Show or hide avatars"
                title="Show or hide avatars"
                @click="showAvatarPopup = !showAvatarPopup"
              >
                <Users :size="15" />
              </button>
            </div>
            <AvatarPicker
              :model-value="avatarId"
              :avatars="demoAvatars"
              :label="t('home.play.avatar')"
              :word-mode="wordMode"
              @update:model-value="onAvatarPick"
            />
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
                <span class="switch-track" :class="{ on: !hiddenAvatarIds.includes(a.id) }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
            </div>
          </div>

          <!-- Collapsible 1: Expressions (Unique icon per expression + Reset corner icon) -->
          <AccordionSection
            :title="t('home.play.expression')"
            icon="smile"
            :badge="expression !== 'neutral' ? activeExpressionLabel : undefined"
            default-open
          >
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="expression === 'neutral'"
                :aria-label="t('home.play.resetExpression')"
                :title="t('home.play.resetExpression')"
                @click="selectExpression('neutral')"
              >
                <RotateCcw :size="14" />
              </button>
            </template>
            <div
              class="btn-grid expr-cols"
              :class="{ words: wordMode }"
              role="radiogroup"
              :aria-label="t('home.play.expression')"
            >
              <button
                v-for="opt in expressionOptions"
                :key="opt.value"
                type="button"
                role="radio"
                :aria-checked="expression === opt.value"
                :aria-label="opt.label"
                :title="opt.label"
                class="flat-btn expr-tile"
                :class="{ active: expression === opt.value, 'with-prefix': wordMode }"
                @click="selectExpression(opt.value)"
              >
                <component
                  :is="opt.icon"
                  :size="wordMode ? 15 : 16"
                  class="btn-prefix-icon"
                />
                <span v-if="wordMode" class="btn-word">{{ opt.label }}</span>
              </button>
            </div>
          </AccordionSection>

          <!-- Collapsible 2: Reactions -->
          <AccordionSection :title="t('home.play.reactionsTitle')" icon="sparkles" default-open>
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="!stickers.length"
                :aria-label="t('home.play.clearProps')"
                :title="t('home.play.clearProps')"
                @click="stickers = []"
              >
                <Eraser :size="14" />
              </button>
            </template>
            <div
              class="btn-grid reaction-cols"
              :class="{ words: wordMode }"
              role="group"
              :aria-label="t('home.play.reactions')"
            >
              <button
                v-for="rid in REACTION_STICKERS"
                :key="rid"
                type="button"
                class="flat-btn rx-tile"
                :class="{ active: activeStickerIds.has(rid) }"
                :data-rx="rid"
                :aria-pressed="activeStickerIds.has(rid)"
                :aria-label="t(('home.play.reaction.' + rid) as Parameters<typeof t>[0])"
                :title="t(('home.play.reaction.' + rid) as Parameters<typeof t>[0])"
                @click="triggerSticker(rid)"
              >
                <ReactionIcon v-if="!wordMode" :id="rid" :size="22" />
                <span v-else class="btn-word">{{ t(('home.play.reaction.' + rid) as Parameters<typeof t>[0]) }}</span>
              </button>
            </div>
          </AccordionSection>

          <!-- Collapsible 3: Atmosphere (Separated, Bigger Size, Keeps Prefix Icon with Name) -->
          <AccordionSection
            :title="t('home.play.atmosphere')"
            icon="wand"
            :badge="atmosphere !== 'none' ? t(('home.play.atmosphereMode.' + atmosphere) as Parameters<typeof t>[0]) : undefined"
            default-open
          >
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="atmosphere === 'none'"
                :aria-label="t('home.play.resetAtmosphere')"
                :title="t('home.play.resetAtmosphere')"
                @click="selectAtmosphere('none')"
              >
                <RotateCcw :size="14" />
              </button>
            </template>
            <div
              class="btn-grid atmo-cols"
              :class="{ words: wordMode }"
              role="radiogroup"
              :aria-label="t('home.play.atmosphere')"
            >
              <button
                v-for="opt in ATMOSPHERE_MODES"
                :key="opt.value"
                type="button"
                role="radio"
                :aria-checked="atmosphere === opt.value"
                :aria-label="t(('home.play.atmosphereMode.' + opt.value) as Parameters<typeof t>[0])"
                :title="t(('home.play.atmosphereMode.' + opt.value) as Parameters<typeof t>[0])"
                class="flat-btn atmo-tile"
                :class="{ active: atmosphere === opt.value, 'with-prefix': wordMode }"
                @click="selectAtmosphere(opt.value)"
              >
                <component
                  :is="ATMOSPHERE_ICONS[opt.value]"
                  :size="wordMode ? 17 : 20"
                  class="btn-prefix-icon"
                />
                <span v-if="wordMode" class="btn-word">
                  {{ t(('home.play.atmosphereMode.' + opt.value) as Parameters<typeof t>[0]) }}
                </span>
              </button>
            </div>
          </AccordionSection>

          <!-- Collapsible 4: Props & Wearables (Separated, Bigger Size, Keeps Prefix Thumbnail with Name) -->
          <AccordionSection
            :title="t('home.play.foregroundProps')"
            icon="boxes"
            :badge="activeProps.length ? String(activeProps.length) : undefined"
            default-open
          >
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="!activeProps.length"
                :aria-label="t('home.play.clearProps')"
                :title="t('home.play.clearProps')"
                @click="clearProps"
              >
                <RotateCcw :size="14" />
              </button>
            </template>
            <div
              class="btn-grid props-cols"
              :class="{ words: wordMode }"
              role="group"
              :aria-label="t('home.play.foregroundProps')"
            >
              <button
                v-for="prop in ROSTER_PROPS"
                :key="prop.id"
                type="button"
                class="flat-btn prop-tile"
                :class="{ active: activePropSet.has(prop.id), 'with-prefix': wordMode }"
                :aria-pressed="activePropSet.has(prop.id)"
                :aria-label="t(('home.play.rosterProp.' + prop.id) as Parameters<typeof t>[0])"
                :title="t(('home.play.rosterProp.' + prop.id) as Parameters<typeof t>[0])"
                @click="toggleProp(prop.id)"
              >
                <img
                  :src="prop.file"
                  :alt="t(('home.play.rosterProp.' + prop.id) as Parameters<typeof t>[0])"
                  class="prop-thumb"
                  :class="{ large: !wordMode }"
                  referrerPolicy="no-referrer"
                  decoding="async"
                />
                <span v-if="wordMode" class="btn-word">
                  {{ t(('home.play.rosterProp.' + prop.id) as Parameters<typeof t>[0]) }}
                </span>
              </button>
            </div>
            <div v-if="hasGlassesActive" class="slider-stack">
              <RangeField
                id="pg-glasses-y"
                v-model="glassesOffsetY"
                :label="t('home.play.glassesOffsetY')"
                :min="-24"
                :max="24"
                :step="1"
                :display="(glassesOffsetY > 0 ? '+' : '') + glassesOffsetY + 'px'"
              >
                <template #icon><MoveVertical :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-glasses-scale"
                v-model="glassesScale"
                :label="t('home.play.glassesScale')"
                :min="0.7"
                :max="1.5"
                :step="0.05"
                :display="glassesScale.toFixed(2) + '×'"
              >
                <template #icon><ZoomIn :size="13" /></template>
              </RangeField>
            </div>
          </AccordionSection>

          <!-- Collapsible 5: Dedicated 3D Parallax Background Toggle Section -->
          <AccordionSection
            :title="t('home.play.bgTitle')"
            icon="image"
            :badge="scenicBg ? 'ON' : undefined"
            default-open
          >
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="!hasBgOverrides"
                :aria-label="t('home.play.bgReset')"
                :title="t('home.play.bgReset')"
                @click="resetBackgroundSettings"
              >
                <RotateCcw :size="14" />
              </button>
            </template>

            <div class="toggle-stack">
              <button
                type="button"
                class="toggle-row master"
                :class="{ active: scenicBg }"
                role="switch"
                :aria-checked="scenicBg"
                @click="scenicBg = !scenicBg"
              >
                <span class="toggle-left">
                  <img
                    src="/assets/bg/01_sky_sun_bg.png"
                    alt=""
                    class="bg-thumb-mini"
                    referrerPolicy="no-referrer"
                    decoding="async"
                  />
                  <span class="toggle-name">{{ t('home.play.dioramaBg') }}</span>
                </span>
                <span class="switch-track" :class="{ on: scenicBg }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: bgMouseMotion, disabled: !scenicBg }"
                :disabled="!scenicBg"
                role="switch"
                :aria-checked="bgMouseMotion"
                @click="bgMouseMotion = !bgMouseMotion"
              >
                <span class="toggle-left">
                  <MousePointerClick :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.bgMouseSync') }}</span>
                </span>
                <span class="switch-track" :class="{ on: bgMouseMotion }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: bgAvatarMotion, disabled: !scenicBg }"
                :disabled="!scenicBg"
                role="switch"
                :aria-checked="bgAvatarMotion"
                @click="bgAvatarMotion = !bgAvatarMotion"
              >
                <span class="toggle-left">
                  <Activity :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.bgAvatarSync') }}</span>
                </span>
                <span class="switch-track" :class="{ on: bgAvatarMotion }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
            </div>

            <div v-if="scenicBg" class="slider-stack">
              <RangeField
                id="pg-bg-depth"
                v-model="bgMotionIntensity"
                :label="t('home.play.bgMotionIntensity')"
                :min="0"
                :max="150"
                :step="5"
                :display="bgMotionIntensity + '%'"
              >
                <template #icon><Mountain :size="13" /></template>
              </RangeField>
            </div>
          </AccordionSection>

          <!-- Collapsible 6: Aesthetic Filters + Sliders -->
          <AccordionSection
            :title="t('home.play.filtersTitle')"
            icon="sliders"
            :badge="filterSectionBadge"
            default-open
          >
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="!hasAnyFilterChange"
                :aria-label="t('home.play.filterResetAll')"
                :title="t('home.play.filterResetAll')"
                @click="resetFilters"
              >
                <RotateCcw :size="14" />
              </button>
            </template>

            <div
              class="btn-grid filter-cols"
              :class="{ words: wordMode }"
              role="radiogroup"
              :aria-label="t('home.play.filtersTitle')"
            >
              <button
                v-for="f in FILTER_OPTIONS"
                :key="f.id"
                type="button"
                role="radio"
                :aria-checked="aestheticFilter === f.id"
                :aria-label="f.id === 'none' ? t('home.play.filterReset') : t(('home.play.filterName.' + f.id) as Parameters<typeof t>[0])"
                :title="f.id === 'none' ? t('home.play.filterReset') : t(('home.play.filterName.' + f.id) as Parameters<typeof t>[0])"
                class="flat-btn filter-tile"
                :class="{ active: aestheticFilter === f.id }"
                @click="selectFilter(f.id)"
              >
                <template v-if="!wordMode">
                  <component :is="FILTER_ICONS[f.id]" :size="18" />
                  <span
                    v-if="f.id !== 'none'"
                    class="filter-accent-bar"
                    :style="{ background: FILTER_SWATCHES[f.id] }"
                    aria-hidden="true"
                  />
                </template>
                <span v-else class="btn-word">
                  {{ f.id === 'none' ? t('home.play.filterReset') : t(('home.play.filterName.' + f.id) as Parameters<typeof t>[0]) }}
                </span>
              </button>
            </div>

            <div class="slider-stack">
              <RangeField
                v-if="aestheticFilter !== 'none'"
                id="pg-filter-intensity"
                v-model="filterSliders.intensity"
                :label="t('home.play.filterIntensity')"
                :min="0"
                :max="100"
                :step="1"
                :display="filterSliders.intensity + '%'"
              >
                <template #icon><SlidersHorizontal :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-filter-brightness"
                v-model="filterSliders.brightness"
                :label="t('home.play.filterBrightness')"
                :min="60"
                :max="150"
                :step="1"
                :display="filterSliders.brightness + '%'"
              >
                <template #icon><Sun :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-filter-contrast"
                v-model="filterSliders.contrast"
                :label="t('home.play.filterContrast')"
                :min="60"
                :max="160"
                :step="1"
                :display="filterSliders.contrast + '%'"
              >
                <template #icon><Contrast :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-filter-saturation"
                v-model="filterSliders.saturation"
                :label="t('home.play.filterSaturation')"
                :min="0"
                :max="200"
                :step="1"
                :display="filterSliders.saturation + '%'"
              >
                <template #icon><Droplets :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-filter-hue"
                v-model="filterSliders.hue"
                :label="t('home.play.filterHue')"
                :min="-180"
                :max="180"
                :step="2"
                :display="(filterSliders.hue > 0 ? '+' : '') + filterSliders.hue + '°'"
              >
                <template #icon><Palette :size="13" /></template>
              </RangeField>
              <RangeField
                id="pg-filter-glow"
                v-model="filterSliders.glow"
                :label="t('home.play.filterGlow')"
                :min="0"
                :max="100"
                :step="1"
                :display="filterSliders.glow + '%'"
              >
                <template #icon><Sparkles :size="13" /></template>
              </RangeField>
            </div>
          </AccordionSection>

          <!-- Collapsible 6: Physics & Motion (Separate row for every named toggle) -->
          <AccordionSection
            :title="t('home.play.physicsTitle')"
            icon="activity"
            :badge="physicsConfig.enabled ? 'ON' : 'OFF'"
          >
            <div class="toggle-stack">
              <button
                type="button"
                class="toggle-row master"
                :class="{ active: physicsConfig.enabled }"
                role="switch"
                :aria-checked="physicsConfig.enabled"
                @click="physicsConfig.enabled = !physicsConfig.enabled"
              >
                <span class="toggle-left">
                  <Activity v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.physicsMaster') }}</span>
                </span>
                <span class="switch-track" :class="{ on: physicsConfig.enabled }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: physicsConfig.squashStretch, disabled: !physicsConfig.enabled }"
                :disabled="!physicsConfig.enabled"
                role="switch"
                :aria-checked="physicsConfig.squashStretch"
                @click="physicsConfig.squashStretch = !physicsConfig.squashStretch"
              >
                <span class="toggle-left">
                  <MoveVertical v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.physicsSquash') }}</span>
                </span>
                <span class="switch-track" :class="{ on: physicsConfig.squashStretch }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: physicsConfig.layerLag, disabled: !physicsConfig.enabled }"
                :disabled="!physicsConfig.enabled"
                role="switch"
                :aria-checked="physicsConfig.layerLag"
                @click="physicsConfig.layerLag = !physicsConfig.layerLag"
              >
                <span class="toggle-left">
                  <Layers v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.physicsLag') }}</span>
                </span>
                <span class="switch-track" :class="{ on: physicsConfig.layerLag }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: physicsConfig.idleBreathing, disabled: !physicsConfig.enabled }"
                :disabled="!physicsConfig.enabled"
                role="switch"
                :aria-checked="physicsConfig.idleBreathing"
                @click="physicsConfig.idleBreathing = !physicsConfig.idleBreathing"
              >
                <span class="toggle-left">
                  <Wind v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.physicsBreathing') }}</span>
                </span>
                <span class="switch-track" :class="{ on: physicsConfig.idleBreathing }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
            </div>
          </AccordionSection>

          <!-- Collapsible 8: Stage & Tracking Settings -->
          <AccordionSection :title="t('home.play.stageSettingsTitle')" icon="layers">
            <template #actions>
              <button
                type="button"
                class="corner-icon-btn"
                :disabled="!hasStageOverrides"
                :aria-label="t('home.play.resetStage')"
                :title="t('home.play.resetStage')"
                @click="resetStageSettings"
              >
                <RotateCcw :size="14" />
              </button>
            </template>

            <div class="control-block">
              <span class="label">{{ t('home.play.track') }}</span>
              <div class="btn-grid two-cols" role="radiogroup" :aria-label="t('home.play.track')">
                <button
                  v-for="opt in TRACK_OPTIONS"
                  :key="opt.value"
                  type="button"
                  role="radio"
                  :aria-checked="track === opt.value"
                  :aria-label="opt.value === 'page' ? t('home.play.trackPage') : t('home.play.trackHover')"
                  :title="opt.value === 'page' ? t('home.play.trackPage') : t('home.play.trackHover')"
                  class="flat-btn"
                  :class="{ active: track === opt.value, 'with-prefix': wordMode }"
                  @click="track = opt.value"
                >
                  <component :is="opt.icon" :size="wordMode ? 16 : 18" class="btn-prefix-icon" />
                  <span v-if="wordMode" class="btn-word">
                    {{ opt.value === 'page' ? t('home.play.trackPage') : t('home.play.trackHover') }}
                  </span>
                </button>
              </div>
            </div>

            <div class="toggle-stack block-divider">
              <button
                type="button"
                class="toggle-row"
                :class="{ active: blink }"
                role="switch"
                :aria-checked="blink"
                @click="blink = !blink"
              >
                <span class="toggle-left">
                  <Eye v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.blink') }}</span>
                </span>
                <span class="switch-track" :class="{ on: blink }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
              <button
                type="button"
                class="toggle-row"
                :class="{ active: actionSpeedlines }"
                role="switch"
                :aria-checked="actionSpeedlines"
                @click="actionSpeedlines = !actionSpeedlines"
              >
                <span class="toggle-left">
                  <FastForward v-if="!wordMode" :size="16" class="toggle-icon" />
                  <span class="toggle-name">{{ t('home.play.speedlines') }}</span>
                </span>
                <span class="switch-track" :class="{ on: actionSpeedlines }" aria-hidden="true">
                  <span class="switch-knob" />
                </span>
              </button>
            </div>

            <div class="slider-stack">
              <RangeField
                id="pg-size"
                v-model="size"
                :label="t('home.play.size')"
                :min="48"
                :max="260"
                :step="4"
                :display="size + 'px'"
              >
                <template #icon><Maximize2 :size="13" /></template>
              </RangeField>
            </div>
          </AccordionSection>
        </UiCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 20px 0 24px; }
.grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 24px;
  align-items: start;
}
.stage-wrap {
  position: sticky;
  top: calc(var(--header-h) + 18px);
  height: calc(100vh - var(--header-h) - 44px);
  min-height: 480px;
  display: grid;
  border-radius: var(--radius-xl);
  transition: box-shadow 0.2s;
}
.stage-wrap.zone { box-shadow: 0 0 0 2px var(--brand-line); }
.stage-wrap :deep(.stage) { height: 100%; }
.stage-wrap :deep(bot-avatar) { max-width: 70vw; }
.hint { color: var(--text-3); font-size: 12.5px; }

.controls {
  display: grid;
  gap: 14px;
  align-content: start;
  max-height: calc(100vh - var(--header-h) - 44px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: var(--border-strong) transparent;
}
.controls::-webkit-scrollbar { width: 7px; }
.controls::-webkit-scrollbar-track { background: transparent; }
.controls::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 999px; }
.controls::-webkit-scrollbar-thumb:hover { background: var(--text-3); }

/* Top Utility Toolbar: Panel title left, 4 flat icon buttons right */
.top-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}
.top-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.panel-heading {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--text);
}
.top-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.snapshot-status {
  font-size: 12px;
  font-weight: 600;
  color: var(--success);
  white-space: nowrap;
}

/* Borderless Unslopped Toolbar Icon Button */
.tool-icon-btn {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  color: var(--text-2);
  cursor: pointer;
  transition: background-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.tool-icon-btn:hover:not(:disabled) {
  background: var(--surface-3);
  color: var(--text);
}
.tool-icon-btn:active:not(:disabled) {
  transform: scale(0.95);
}
.tool-icon-btn.active {
  background: color-mix(in srgb, var(--brand) 16%, var(--surface-2));
  color: var(--brand-text);
}
.tool-icon-btn.muted {
  background: color-mix(in srgb, var(--danger) 14%, var(--surface-2));
  color: var(--danger);
}
.tool-icon-btn.primary {
  background: var(--brand);
  color: var(--on-brand);
}
.tool-icon-btn.primary:hover:not(:disabled) {
  background: var(--brand-hover);
  color: var(--on-brand);
}
.tool-icon-btn:disabled {
  opacity: 0.45;
  cursor: wait;
}

/* Top-Right Corner Icon Button (Reset / Clear / Avatars) */
.corner-icon-btn {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--text-2);
  cursor: pointer;
  flex: none;
  transition: background-color 0.14s ease, color 0.14s ease, opacity 0.14s ease;
}
.corner-icon-btn:hover:not(:disabled),
.corner-icon-btn.on {
  background: var(--surface-3);
  color: var(--text);
}
.corner-icon-btn:disabled {
  opacity: 0.28;
  cursor: default;
}

/* Control Block Containers */
.control-block {
  display: grid;
  gap: 8px;
  width: 100%;
  min-width: 0;
}
.block-divider {
  padding-top: 10px;
  border-top: 1px solid var(--border);
}
.block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}
.label {
  font-size: 12px;
  font-weight: 650;
  color: var(--text-3);
  letter-spacing: 0.02em;
}

/* Avatar Hide/Show Popup */
.avatar-field { position: relative; }
.avatar-popup {
  position: absolute;
  top: 34px;
  right: 0;
  z-index: 30;
  width: min(280px, 100%);
  display: grid;
  gap: 4px;
  padding: 10px;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-lg);
}
.popup-title {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--text-3);
  letter-spacing: 0.02em;
  padding: 2px 4px 6px;
}
.popup-row {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 5px 8px 5px 5px;
  border-radius: var(--radius-sm);
  border: 0;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 13.5px;
  font-weight: 550;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.14s ease;
}
.popup-row:hover { background: var(--surface-2); }
.popup-row.off .popup-name { color: var(--text-3); text-decoration: line-through; }
.popup-row.off .mini { opacity: 0.4; filter: grayscale(1); }
.mini { width: 26px; flex: none; }
.popup-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Symmetric Grid Layouts */
.btn-grid {
  display: grid;
  gap: 6px;
  width: 100%;
}
.btn-grid.expr-cols {
  grid-template-columns: repeat(auto-fill, minmax(38px, 1fr));
  gap: 5px;
}
.btn-grid.expr-cols.words {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.btn-grid.reaction-cols {
  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));
}
.btn-grid.reaction-cols.words {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.btn-grid.atmo-cols {
  grid-template-columns: repeat(auto-fill, minmax(54px, 1fr));
}
.btn-grid.atmo-cols.words {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.btn-grid.props-cols {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.btn-grid.props-cols.words {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.btn-grid.filter-cols {
  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));
}
.btn-grid.filter-cols.words {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.btn-grid.two-cols {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* Clean Borderless Matte Button (Zero Outline / Zero Gloss Slop) */
.flat-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 38px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  color: var(--text-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: background-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.flat-btn:hover {
  background: var(--surface-3);
  color: var(--text);
}
.flat-btn:active {
  transform: scale(0.97);
}
.flat-btn.active {
  background: var(--brand);
  color: var(--on-brand);
}
.flat-btn.with-prefix {
  justify-content: flex-start;
  padding: 0 11px;
}
.btn-prefix-icon {
  flex: none;
}
.btn-word {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

/* Compact Sizing for Expression Icon Boxes */
.expr-tile {
  min-height: 36px;
  padding: 0 6px;
}
.expr-tile.with-prefix {
  min-height: 38px;
  padding: 0 10px;
}

/* Generous Sizing for Separated Atmosphere & Props */
.atmo-tile {
  min-height: 48px;
}
.prop-tile {
  min-height: 60px;
}
.prop-tile.with-prefix {
  min-height: 52px;
}
.prop-tile.active,
.rx-tile.active {
  background: color-mix(in srgb, var(--brand) 18%, var(--surface-2));
  color: var(--brand-text);
}

.prop-thumb {
  width: 30px;
  height: 30px;
  object-fit: contain;
  flex: none;
}
.prop-thumb.large {
  width: 38px;
  height: 38px;
}

/* Filter Accent Indicator Bar */
.filter-accent-bar {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 4px;
  height: 2.5px;
  border-radius: 999px;
  opacity: 0.78;
}
.filter-tile.active .filter-accent-bar {
  opacity: 1;
}

/* Consistent Slider Stack */
.slider-stack {
  display: grid;
  gap: 10px;
  width: 100%;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

/* Separate Borderless Named Toggle Rows */
.toggle-stack {
  display: grid;
  gap: 6px;
  width: 100%;
}
.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 42px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  color: var(--text-2);
  font: inherit;
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.14s ease, color 0.14s ease;
}
.toggle-row:hover:not(:disabled) {
  background: var(--surface-3);
  color: var(--text);
}
.toggle-row.active {
  background: color-mix(in srgb, var(--brand) 12%, var(--surface-2));
  color: var(--text);
}
.toggle-row.master {
  font-weight: 650;
}
.toggle-row.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.toggle-left {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.toggle-icon {
  color: var(--text-3);
  flex: none;
}
.toggle-row.active .toggle-icon {
  color: var(--brand-text);
}
.toggle-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bg-thumb-mini {
  width: 28px;
  height: 20px;
  border-radius: 4px;
  object-fit: cover;
  flex: none;
}

/* Clean Switch Control */
.switch-track {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: var(--surface-3);
  transition: background-color 0.18s ease;
}
.switch-track.on {
  background: var(--brand);
}
.switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s var(--ease);
}
.switch-track.on .switch-knob {
  transform: translateX(14px);
}

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .stage-wrap { position: static; height: auto; min-height: 380px; }
  .controls { max-height: none; overflow-y: visible; }
}
@media (max-width: 520px) {
  .btn-grid.props-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .btn-grid.props-cols.words,
  .btn-grid.atmo-cols.words,
  .btn-grid.filter-cols.words,
  .btn-grid.expr-cols.words { grid-template-columns: minmax(0, 1fr); }
  .btn-grid.reaction-cols.words { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
