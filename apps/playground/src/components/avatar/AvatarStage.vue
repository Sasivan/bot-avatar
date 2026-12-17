<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { AvatarAction, AvatarClip } from '@bot-avatar/core';
import confetti from 'canvas-confetti';
import StageAtmosphere from './StageAtmosphere.vue';
import StageBackdropDiorama from './StageBackdropDiorama.vue';
import PropStageOverlay from './PropStageOverlay.vue';
import StageReactions from './StageReactions.vue';
import { useAvatarMouseSpring } from '../../composables/useAvatarMouseSpring';
import { useAvatarPhysics, type PhysicsConfig, type SquashImpulseKind } from '../../composables/useAvatarPhysics';
import { spawnMoEffect, spawnStageConfetti, type AtmosphereMode, type ReactionKind } from '../../lib/atmosphere';
import {
  buildAvatarFilterRender,
  DEFAULT_FILTER_SLIDERS,
  type AestheticFilterId,
  type FilterSliders,
} from '../../lib/filters';
import type { RosterPropId } from '../../lib/props';
import type { ActiveSticker } from '../../lib/reactions';
import { t } from '../../i18n';

/** A soft glowing backdrop with atmospheric overlays, 3-layer RGBA props, physics, local filters, hitbox micro-effects, and manga reactions. */
const props = withDefaults(
  defineProps<{
    tall?: boolean;
    atmosphere?: AtmosphereMode;
    activeProps?: RosterPropId[];
    glassesOffsetY?: number;
    glassesScale?: number;
    speedlinePulse?: number;
    interactive?: boolean;
    stickers?: ActiveSticker[];
    aestheticFilter?: AestheticFilterId;
    filterSliders?: FilterSliders;
    physicsConfig?: PhysicsConfig;
    scenicBg?: boolean;
    bgMouseMotion?: boolean;
    bgAvatarMotion?: boolean;
    bgMotionIntensity?: number;
    avatarSize?: number;
  }>(),
  {
    atmosphere: 'none',
    activeProps: () => [],
    glassesOffsetY: 0,
    glassesScale: 1,
    speedlinePulse: 0,
    interactive: false,
    stickers: () => [],
    aestheticFilter: 'none',
    filterSliders: () => ({ ...DEFAULT_FILTER_SLIDERS }),
    physicsConfig: () => ({
      enabled: true,
      squashStretch: true,
      layerLag: true,
      idleBreathing: true,
    }),
    scenicBg: false,
    bgMouseMotion: true,
    bgAvatarMotion: true,
    bgMotionIntensity: 100,
    avatarSize: 220,
  },
);

const emit = defineEmits<{
  headpat: [];
  poke: [];
}>();

const stageEl = ref<HTMLElement | null>(null);
const captureRootEl = ref<HTMLElement | null>(null);
const physicsRootEl = ref<HTMLElement | null>(null);
const moLayerEl = ref<HTMLElement | null>(null);
const anchorEl = ref<HTMLElement | null>(null);
const confettiCanvasEl = ref<HTMLCanvasElement | null>(null);
const compassNullRef = ref<HTMLElement | null>(null);
let confettiFire: confetti.CreateTypes | null = null;

const hasDesk = computed(() => props.activeProps.includes('10_universal_studio_desk'));
const motionActive = computed(() => props.activeProps.length > 0 || props.scenicBg);

const layerLagEnabled = computed(() => props.physicsConfig.enabled && props.physicsConfig.layerLag);
const idleBreathingEnabled = computed(() => props.physicsConfig.enabled && props.physicsConfig.idleBreathing);

const { physics, triggerSquashStretch } = useAvatarPhysics(physicsRootEl);

watch(
  () => props.physicsConfig,
  (next) => {
    physics.enabled = next.enabled;
    physics.squashStretch = next.squashStretch;
    physics.layerLag = next.layerLag;
    physics.idleBreathing = next.idleBreathing;
  },
  { immediate: true, deep: true },
);

const filterRender = computed(() => buildAvatarFilterRender(props.aestheticFilter, props.filterSliders));

const { triggerActionImpulse } = useAvatarMouseSpring({
  stageEl,
  avatarEl: anchorEl,
  compassEl: compassNullRef,
  enabled: motionActive,
  layerLagEnabled,
  idleBreathingEnabled,
});

onMounted(() => {
  if (confettiCanvasEl.value) {
    confettiFire = confetti.create(confettiCanvasEl.value, { resize: true, useWorker: false });
  }
});

onBeforeUnmount(() => {
  confettiFire?.reset();
  confettiFire = null;
});

function stageCoords(e: MouseEvent, fallbackEl: HTMLElement | null) {
  const stage = stageEl.value;
  if (!stage) return { x: 160, y: 160, w: 320, h: 320 };
  const sRect = stage.getBoundingClientRect();
  if (e.clientX === 0 && e.clientY === 0 && fallbackEl) {
    const fRect = fallbackEl.getBoundingClientRect();
    return {
      x: fRect.left - sRect.left + fRect.width * 0.5,
      y: fRect.top - sRect.top + fRect.height * 0.5,
      w: sRect.width,
      h: sRect.height,
    };
  }
  return {
    x: e.clientX - sRect.left,
    y: e.clientY - sRect.top,
    w: sRect.width,
    h: sRect.height,
  };
}

function onHitbox(kind: 'headpat' | 'poke', e: MouseEvent) {
  if (!props.interactive) return;
  const target = e.currentTarget as HTMLElement | null;
  const { x, y, w, h } = stageCoords(e, target);
  spawnMoEffect(moLayerEl.value, x, y, kind);
  triggerActionImpulse(kind);
  triggerSquashStretch(kind);
  if (kind === 'headpat') {
    spawnStageConfetti(confettiFire, 'headpat', w ? x / w : 0.5, h ? y / h : 0.35);
    emit('headpat');
  } else {
    emit('poke');
  }
}

function triggerCenterEffect(kind: ReactionKind, withConfetti = true) {
  const stage = stageEl.value;
  const anchor = anchorEl.value;
  if (!stage || !anchor) return;
  const sRect = stage.getBoundingClientRect();
  const aRect = anchor.getBoundingClientRect();
  const x = aRect.left - sRect.left + aRect.width * 0.5;
  const y = aRect.top - sRect.top + aRect.height * (kind === 'headpat' ? 0.25 : 0.48);
  spawnMoEffect(moLayerEl.value, x, y, kind);
  if (withConfetti) {
    spawnStageConfetti(
      confettiFire,
      kind,
      sRect.width ? x / sRect.width : 0.5,
      sRect.height ? y / sRect.height : 0.45,
    );
  }
}

function notifyAction(kind: AvatarAction | AvatarClip | 'headpat' | 'poke', squashKind: SquashImpulseKind = 'action') {
  triggerActionImpulse(kind);
  triggerSquashStretch(squashKind);
}

function triggerSquash(kind: SquashImpulseKind = 'expression') {
  triggerSquashStretch(kind);
}

function getCaptureTarget(): HTMLElement | null {
  return captureRootEl.value;
}

defineExpose({ triggerCenterEffect, notifyAction, triggerSquash, getCaptureTarget });
</script>

<template>
  <div ref="stageEl" class="stage" :class="{ tall, 'has-desk': hasDesk, 'has-scenic': scenicBg }">
    <div class="dots" aria-hidden="true" />
    <div class="glow" aria-hidden="true" />
    <StageAtmosphere layer="back" :mode="atmosphere" />
    <div class="content">
      <StageBackdropDiorama
        v-if="scenicBg"
        :avatar-size="avatarSize"
        :mouse-motion="bgMouseMotion"
        :avatar-motion="bgAvatarMotion"
        :motion-intensity="bgMotionIntensity"
      />
      <div ref="captureRootEl" class="capture-root">
        <div ref="physicsRootEl" class="avatar-physics-root">
          <div class="avatar-filter-scope" :style="filterRender.style">
            <div ref="anchorEl" class="avatar-anchor" :class="{ interactive }">
              <PropStageOverlay slot-name="behind" :active-props="activeProps" />
              <div class="avatar-slot">
                <slot />
              </div>
              <PropStageOverlay
                slot-name="avatar-front"
                :active-props="activeProps"
                :glasses-offset-y="glassesOffsetY"
                :glasses-scale="glassesScale"
              />
              <StageReactions :stickers="stickers" />
              <template v-if="interactive">
                <button
                  type="button"
                  class="hitbox hitbox-head"
                  :aria-label="t('home.play.headpat')"
                  :title="t('home.play.headpat')"
                  @click="onHitbox('headpat', $event)"
                />
                <button
                  type="button"
                  class="hitbox hitbox-face"
                  :aria-label="t('home.play.poke')"
                  :title="t('home.play.poke')"
                  @click="onHitbox('poke', $event)"
                />
              </template>
            </div>
            <div
              v-if="filterRender.halftoneOpacity > 0"
              class="avatar-overlay-halftone"
              :style="{ opacity: filterRender.halftoneOpacity }"
              aria-hidden="true"
            />
            <div
              v-if="filterRender.vhsOpacity > 0"
              class="avatar-overlay-vhs"
              :style="{ opacity: filterRender.vhsOpacity }"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
    <StageAtmosphere layer="front" :mode="atmosphere" :speedline-pulse="speedlinePulse" />
    <canvas ref="confettiCanvasEl" class="confetti-canvas" aria-hidden="true" />
    <div ref="moLayerEl" class="mo-layer" aria-hidden="true" />
    <div v-if="$slots.footer" class="footer"><slot name="footer" /></div>
  </div>
</template>

<style scoped>
.stage {
  position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-rows: 1fr auto;
  min-height: 340px; border-radius: var(--radius-xl); border: 1px solid var(--border);
  background: linear-gradient(180deg, var(--bg-soft), var(--surface));
}
.tall { min-height: 440px; }
.dots {
  position: absolute; inset: 0; z-index: -2;
  background-image: radial-gradient(var(--dots) 1px, transparent 1.2px);
  background-size: 18px 18px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 75%);
}
.glow {
  position: absolute; z-index: -1; left: 50%; top: 44%; width: 70%; aspect-ratio: 1; translate: -50% -50%;
  background: radial-gradient(circle at 45% 45%, var(--glow), transparent 62%),
    radial-gradient(circle at 62% 62%, var(--glow-2), transparent 55%);
  filter: blur(10px);
}
.has-scenic .glow {
  opacity: 0.35;
}
.confetti-canvas {
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 3;
}
.mo-layer {
  position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 4;
}
.content {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  padding: 20px 10px 6px;
  min-width: 0;
  transition: padding-bottom 0.24s var(--ease);
}
.has-desk .content { padding-top: 12px; padding-bottom: 18px; }
.capture-root {
  position: relative;
  z-index: 2;
  display: inline-grid;
  place-items: center;
  padding: 58px 72px 46px;
  background: transparent;
}
.avatar-physics-root {
  position: relative;
  display: inline-grid;
  place-items: center;
  transform-origin: bottom center;
  transform:
    translate3d(0, var(--phy-breath-y, 0px), 0)
    rotate(var(--phy-sway, 0deg))
    scale(var(--phy-sx, 1), var(--phy-sy, 1));
  will-change: transform;
}
.avatar-filter-scope {
  position: relative;
  display: inline-grid;
  place-items: center;
  transition: filter 0.16s ease;
}
.avatar-anchor { position: relative; display: inline-grid; place-items: center; }
.avatar-slot { position: relative; z-index: 2; display: inline-grid; place-items: center; }
.avatar-overlay-halftone,
.avatar-overlay-vhs {
  position: absolute;
  inset: -10%;
  z-index: 5;
  pointer-events: none;
  user-select: none;
  border-radius: 42%;
  mask-image: radial-gradient(ellipse 64% 68% at 50% 48%, #000 32%, rgba(0, 0, 0, 0.45) 66%, transparent 92%);
}
.avatar-overlay-halftone {
  background-image: radial-gradient(rgba(18, 18, 22, 0.92) 1.35px, transparent 1.45px);
  background-size: 5px 5px;
  mix-blend-mode: multiply;
}
.avatar-overlay-vhs {
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.08) 0px,
    rgba(255, 255, 255, 0.08) 1px,
    rgba(0, 0, 0, 0.22) 2px,
    transparent 3px
  );
  mix-blend-mode: overlay;
}
.hitbox {
  position: absolute; left: 0; right: 0; border: 0; padding: 0; margin: 0; background: transparent;
  appearance: none; -webkit-tap-highlight-color: transparent; z-index: 6;
}
.hitbox:focus-visible { outline: 2px dashed var(--brand); outline-offset: 2px; border-radius: 50%; }
.hitbox-head { top: 0; height: 38%; border-radius: 50% 50% 0 0; cursor: grab; }
.hitbox-head:active { cursor: grabbing; }
.hitbox-face { top: 38%; bottom: 0; border-radius: 0 0 50% 50%; cursor: pointer; }
.footer { position: relative; z-index: 4; padding: 0 16px 18px; display: grid; justify-items: center; gap: 10px; }

@media (prefers-reduced-motion: reduce) {
  .avatar-physics-root {
    transform: none !important;
  }
}
</style>
