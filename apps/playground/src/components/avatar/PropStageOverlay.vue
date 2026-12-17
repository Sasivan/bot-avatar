<script setup lang="ts">
import { computed, reactive } from 'vue';
import { getPropsForSlot, type PropSlot, type RosterPropId, type RosterPropMeta } from '../../lib/props';
import '../../styles/propAnimations.css';

const props = withDefaults(
  defineProps<{
    slotName: PropSlot;
    activeProps: readonly RosterPropId[];
    glassesOffsetY?: number;
    glassesScale?: number;
  }>(),
  {
    glassesOffsetY: 0,
    glassesScale: 1,
  },
);

const visibleProps = computed(() => getPropsForSlot(props.activeProps, props.slotName));
const failedIds = reactive(new Set<RosterPropId>());

function onError(id: RosterPropId) {
  failedIds.add(id);
}

function wrapperStyle(prop: RosterPropMeta) {
  const a = prop.anchorCss;
  const isGlasses = prop.id === '04_infinity_glasses';
  return {
    zIndex: prop.zIndex,
    left: a.left,
    right: a.right,
    top: a.top,
    bottom: a.bottom,
    width: a.width,
    '--plx': String(prop.parallax),
    '--rot-scale': String(prop.rotateScale),
    '--z-off': `${prop.zOffset}px`,
    '--item-scale': isGlasses ? String(props.glassesScale) : '1',
    '--glasses-off-y': isGlasses ? `${props.glassesOffsetY}px` : '0px',
  };
}

function wrapperClass(prop: RosterPropMeta) {
  return [
    'prop-node',
    `mode-${prop.anchorCss.centerMode ?? 'xy'}`,
    `layer-${prop.layer}`,
    `prop-id-${prop.id}`,
  ];
}
</script>

<template>
  <TransitionGroup
    name="prop-pop"
    tag="div"
    class="prop-stage-container"
    :class="`slot-${slotName}`"
    aria-hidden="true"
  >
    <div
      v-for="p in visibleProps"
      :key="p.id"
      :class="wrapperClass(p)"
      :style="wrapperStyle(p)"
    >
      <!-- Hydro Halo Live 360 Spin + Aqua-Cyan Glow + Orbiting Droplets -->
      <template v-if="p.id === '02_hydro_halo_aura'">
        <img
          v-if="!failedIds.has(p.id) && p.file"
          :src="p.file"
          :alt="p.id"
          class="prop-img hydro-spin-img"
          referrerPolicy="no-referrer"
          decoding="async"
          @error="onError(p.id)"
        />
        <div class="hydro-droplets">
          <span class="hydro-dot d1" />
          <span class="hydro-dot d2" />
          <span class="hydro-dot d3" />
        </div>
      </template>

      <!-- Shrine Lantern Hanging Pendulum Sway + Candle Flicker + Fireflies -->
      <template v-else-if="p.id === '08_shrine_lantern'">
        <div class="lantern-pendulum">
          <div class="lantern-cord" />
          <div class="lantern-halo" />
          <div class="lantern-fireflies">
            <span class="firefly-mote f1" />
            <span class="firefly-mote f2" />
            <span class="firefly-mote f3" />
          </div>
          <img
            v-if="!failedIds.has(p.id) && p.file"
            :src="p.file"
            :alt="p.id"
            class="prop-img"
            referrerPolicy="no-referrer"
            decoding="async"
            @error="onError(p.id)"
          />
        </div>
      </template>

      <!-- Astral Astrolabe Reactive Golden Spin + 3D Tilt + Star Glints -->
      <template v-else-if="p.id === '09_astral_astrolabe_halo'">
        <img
          v-if="!failedIds.has(p.id) && p.file"
          :src="p.file"
          :alt="p.id"
          class="prop-img astral-spin-img"
          referrerPolicy="no-referrer"
          decoding="async"
          @error="onError(p.id)"
        />
        <div class="astral-glints">
          <span class="astral-star a1" />
          <span class="astral-star a2" />
          <span class="astral-star a3" />
          <span class="astral-star a4" />
        </div>
      </template>

      <!-- Infinity Glasses & Universal Studio Desk -->
      <template v-else>
        <img
          v-if="!failedIds.has(p.id) && p.file"
          :src="p.file"
          :alt="p.id"
          class="prop-img"
          :class="{ 'studio-desk-img': p.id === '10_universal_studio_desk' }"
          referrerPolicy="no-referrer"
          decoding="async"
          @error="onError(p.id)"
        />
      </template>
    </div>
  </TransitionGroup>
</template>

<style scoped>
.prop-stage-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  user-select: none;
  perspective: 800px;
  transform-style: preserve-3d;
}
.slot-behind { z-index: 1; }
.slot-avatar-front { z-index: 3; }

.prop-node {
  position: absolute;
  pointer-events: none;
  user-select: none;
  will-change: transform, opacity;
  transform-origin: center center;
}

/* Infinity Glasses: locked pixel-for-pixel onto <bot-avatar>'s live eye bridge */
.prop-id-04_infinity_glasses {
  transform:
    translate(-50%, -50%)
    translate3d(
      var(--glasses-x, 0px),
      calc(var(--glasses-y, 33.5px) + var(--glasses-off-y, 0px)),
      var(--z-off, 24px)
    )
    rotateZ(var(--glasses-roll, 0deg))
    rotateY(var(--glasses-yaw, 0deg))
    rotateX(var(--glasses-pitch, 0deg))
    scale(calc(var(--glasses-scale-fit, 1) * var(--item-scale, 1)));
}

/* Behind-head auras with inverse 3D parallax */
.layer-behind.mode-xy {
  transform:
    translate(-50%, -50%)
    translate3d(
      calc(var(--lag-tx, var(--head-tx, 0px)) * var(--plx, -0.25)),
      calc(var(--lag-ty, var(--head-ty, 0px)) * var(--plx, -0.25) + var(--idle-y, 0px) * 0.45),
      var(--z-off, -40px)
    )
    rotateY(calc(var(--lag-yaw, var(--head-yaw, 0deg)) * var(--rot-scale, 0.35)))
    rotateX(calc(var(--lag-pitch, var(--head-pitch, 0deg)) * var(--rot-scale, 0.35)));
}

/* Avatar-relative foreground corner props (Lantern) */
.layer-foreground.mode-xy {
  transform:
    translate(-50%, -50%)
    translate3d(
      calc(var(--lag-tx, var(--head-tx, 0px)) * var(--plx, 0.2) + var(--action-x, 0px) * 0.22),
      calc(var(--lag-ty, var(--head-ty, 0px)) * var(--plx, 0.2) + var(--idle-y, 0px) * 0.35 + var(--action-y, 0px) * 0.18),
      var(--z-off, 14px)
    )
    rotateY(calc(var(--lag-yaw, var(--head-yaw, 0deg)) * var(--rot-scale, 0.22)))
    rotateX(calc(var(--lag-pitch, var(--head-pitch, 0deg)) * var(--rot-scale, 0.22)));
}

/* Avatar-relative compact studio desk reacting subtly to avatar & pointer motion */
.layer-foreground.mode-desk {
  transform:
    translate(-50%, -50%)
    translate3d(
      calc(var(--head-tx, 0px) * var(--plx, 0.24) + var(--action-x, 0px) * 0.25),
      calc(var(--head-ty, 0px) * var(--plx, 0.24) + var(--action-y, 0px) * 0.2),
      var(--z-off, 14px)
    )
    rotateY(calc(var(--head-yaw, 0deg) * var(--rot-scale, 0.26)))
    rotateX(calc(var(--head-pitch, 0deg) * var(--rot-scale, 0.26)));
}

.prop-img {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

.studio-desk-img {
  filter: drop-shadow(0 -6px 16px rgba(0, 0, 0, 0.24));
}

/* Lantern top cord */
.lantern-pendulum {
  position: relative;
  width: 100%;
}
.lantern-cord {
  position: absolute;
  left: 50%;
  bottom: 92%;
  width: 2.5px;
  height: 90px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, rgba(160, 32, 42, 0.15), #b92632);
}

.prop-pop-enter-active,
.prop-pop-leave-active {
  transition: opacity 0.18s ease;
}
.prop-pop-enter-from,
.prop-pop-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .prop-id-04_infinity_glasses {
    transform:
      translate(-50%, -50%)
      translate3d(var(--glasses-x, 0px), calc(var(--glasses-y, 33.5px) + var(--glasses-off-y, 0px)), 0)
      scale(calc(var(--glasses-scale-fit, 1) * var(--item-scale, 1)));
  }
  .layer-behind.mode-xy,
  .layer-foreground.mode-xy,
  .layer-foreground.mode-desk {
    transform: translate(-50%, -50%) scale(var(--item-scale, 1));
  }
}
</style>
