<script setup lang="ts">
import { computed, reactive } from 'vue';

const props = withDefaults(
  defineProps<{
    avatarSize?: number;
    mouseMotion?: boolean;
    avatarMotion?: boolean;
    motionIntensity?: number;
  }>(),
  {
    avatarSize: 220,
    mouseMotion: true,
    avatarMotion: true,
    motionIntensity: 100,
  },
);

const failed = reactive(new Set<string>());

const BG_LAYERS = [
  { id: 'sky', src: '/assets/bg/01_sky_sun_bg.png', plx: 0.22, z: -56, scale: 1.12 },
  { id: 'mountains', src: '/assets/bg/02_mountains_mid.png', plx: 0.46, z: -34, scale: 1.10 },
  { id: 'lake', src: '/assets/bg/03_hills_lake_mid.png', plx: 0.72, z: -16, scale: 1.07 },
  { id: 'trees', src: '/assets/bg/04_trees_shoreline_fg.png', plx: 1.0, z: 8, scale: 1.05 },
] as const;

const FRAME_SRC = '/assets/bg/05_vignette_frame_fg.png';

const rootStyle = computed(() => {
  const s = Math.max(0, Math.min(1.5, props.motionIntensity / 100));
  return {
    '--av-size': `${props.avatarSize}px`,
    '--bg-m': props.mouseMotion ? String(s) : '0',
    '--bg-a': props.avatarMotion ? String(s) : '0',
  };
});

function layerStyle(layer: (typeof BG_LAYERS)[number]) {
  return {
    '--l-plx': String(layer.plx),
    '--l-z': `${layer.z}px`,
    '--l-scale': String(layer.scale),
  };
}
</script>

<template>
  <div class="diorama-root" :style="rootStyle" aria-hidden="true">
    <!-- Subtle warm stage ambience behind the 3D paper-cut frame -->
    <div class="diorama-ambience" />

    <div class="diorama-perspective">
      <div class="diorama-box">
        <!-- Clipped strictly along the opaque center ribbon of 05_vignette_frame_fg.png -->
        <div class="diorama-layers-clip">
          <div
            v-for="layer in BG_LAYERS"
            :key="layer.id"
            class="diorama-plane"
            :class="`plane-${layer.id}`"
            :style="layerStyle(layer)"
          >
            <img
              v-if="!failed.has(layer.id)"
              :src="layer.src"
              alt=""
              class="plane-img"
              referrerPolicy="no-referrer"
              decoding="async"
              @error="failed.add(layer.id)"
            />
          </div>

          <!-- Soft warm bloom behind the sun & crimson shimmer on avatar/emote pulses -->
          <div class="sun-pulse-glow" />
        </div>

        <!-- Foremost 3-Bevel Scalloped Vignette Frame -->
        <div class="diorama-frame-fg">
          <img
            v-if="!failed.has('frame')"
            :src="FRAME_SRC"
            alt=""
            class="frame-img"
            referrerPolicy="no-referrer"
            decoding="async"
            @error="failed.add('frame')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.diorama-root {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  user-select: none;
  overflow: hidden;
}

.diorama-ambience {
  position: absolute;
  width: clamp(320px, 88%, 640px);
  aspect-ratio: 3 / 2;
  transform: translateY(-10px) scale(calc(1.06 + var(--action-pulse, 0) * 0.05 * var(--bg-a, 1)));
  background: radial-gradient(
    ellipse 62% 56% at 50% 44%,
    rgba(214, 46, 56, calc(0.2 + var(--action-pulse, 0) * 0.16 * var(--bg-a, 1))),
    rgba(105, 18, 28, 0.08) 56%,
    transparent 78%
  );
  filter: blur(24px);
}

.diorama-perspective {
  width: clamp(296px, max(80%, min(93%, calc(var(--av-size, 220px) * 2.48))), 620px);
  max-width: 94%;
  max-height: 94%;
  aspect-ratio: 3 / 2;
  perspective: 980px;
  transform: translate3d(
    calc(var(--action-x, 0px) * -0.16 * var(--bg-a, 1)),
    calc(-10px + var(--action-y, 0px) * -0.16 * var(--bg-a, 1)),
    0
  );
}

.diorama-box {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  will-change: transform;
  transform:
    rotateY(
      calc(
        var(--mouse-nx, 0) * -6.5deg * var(--bg-m, 1) +
        var(--head-yaw, 0deg) * -0.26 * var(--bg-a, 1)
      )
    )
    rotateX(
      calc(
        var(--mouse-ny, 0) * 5.2deg * var(--bg-m, 1) +
        var(--head-pitch, 0deg) * -0.24 * var(--bg-a, 1)
      )
    )
    rotateZ(calc(var(--head-roll, 0deg) * 0.14 * var(--bg-a, 1)))
    translate3d(
      calc(
        var(--mouse-nx, 0) * -4px * var(--bg-m, 1) +
        var(--head-tx, 0px) * -0.16 * var(--bg-a, 1)
      ),
      calc(
        var(--mouse-ny, 0) * -3px * var(--bg-m, 1) +
        var(--head-ty, 0px) * -0.14 * var(--bg-a, 1) +
        var(--idle-y, 0px) * 0.2 * var(--bg-a, 1)
      ),
      0
    );
}

/* Follows mid-thickness ribbon of 05_vignette_frame_fg.png so inner sky corners stay concealed */
.diorama-layers-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  transform-style: preserve-3d;
  clip-path: polygon(
    93.99% 50.0%, 93.83% 53.79%, 93.31% 57.63%, 90.54% 60.82%, 88.5% 64.0%, 87.14% 67.31%,
    88.1% 72.0%, 87.66% 76.38%, 86.74% 80.83%, 83.93% 83.89%, 78.89% 84.44%, 73.48% 83.53%,
    69.99% 84.62%, 66.87% 86.24%, 64.02% 88.52%, 60.86% 90.56%, 57.09% 90.32%, 53.49% 89.84%,
    50.0% 88.94%, 46.67% 87.8%, 43.03% 89.36%, 39.1% 90.56%, 35.26% 90.38%, 31.81% 88.94%,
    28.97% 86.36%, 26.48% 83.53%, 21.71% 83.65%, 16.75% 83.23%, 12.46% 81.49%, 10.66% 77.52%,
    10.14% 72.96%, 7.37% 69.83%, 5.81% 66.05%, 5.53% 61.9%, 7.65% 57.45%, 9.13% 53.55%,
    8.97% 50.0%, 8.13% 46.33%, 7.65% 42.49%, 6.53% 38.34%, 5.81% 33.89%, 7.37% 30.11%,
    9.29% 26.44%, 11.5% 23.02%, 13.98% 19.77%, 16.03% 16.05%, 19.75% 13.94%, 24.76% 13.94%,
    29.97% 15.32%, 34.33% 16.47%, 38.02% 17.07%, 41.19% 17.13%, 43.91% 15.5%, 46.83% 14.12%,
    49.96% 11.96%, 53.49% 10.1%, 57.09% 9.62%, 60.86% 9.38%, 64.02% 11.42%, 66.87% 13.7%,
    69.47% 16.17%, 72.92% 17.19%, 78.25% 16.29%, 83.21% 16.71%, 87.5% 18.45%, 89.3% 22.42%,
    90.67% 26.44%, 89.86% 31.37%, 89.46% 35.58%, 89.58% 39.36%, 90.34% 42.85%, 91.83% 46.33%
  );
  background: #8f141c;
}

.diorama-plane {
  position: absolute;
  inset: 0;
  pointer-events: none;
  will-change: transform;
  transform:
    translateZ(var(--l-z, 0px))
    scale(var(--l-scale, 1.06))
    translate3d(
      calc(
        (var(--mouse-nx, 0) * 16px * var(--bg-m, 1) +
        (var(--head-tx, 0px) * 0.65 + var(--action-x, 0px) * 0.55) * var(--bg-a, 1)) * var(--l-plx, 0.5)
      ),
      calc(
        (var(--mouse-ny, 0) * 11px * var(--bg-m, 1) +
        (var(--head-ty, 0px) * 0.55 + var(--av-body-y, 0px) * 0.45 + var(--action-y, 0px) * 0.5) * var(--bg-a, 1)) * var(--l-plx, 0.5)
      ),
      0
    );
}

.plane-sky {
  filter: brightness(calc(1 + var(--action-pulse, 0) * 0.14 * var(--bg-a, 1)));
}

.plane-trees {
  transform-origin: center 70%;
}

.plane-img,
.frame-img {
  width: 100%;
  height: 100%;
  object-fit: fill;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

.sun-pulse-glow {
  position: absolute;
  left: 48.5%;
  top: 36%;
  width: 34%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%) translateZ(-40px) scale(calc(1 + var(--action-pulse, 0) * 0.1 * var(--bg-a, 1)));
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 244, 218, calc(0.18 + var(--action-pulse, 0) * 0.32 * var(--bg-a, 1))),
    rgba(255, 180, 120, 0.08) 50%,
    transparent 74%
  );
  mix-blend-mode: screen;
  pointer-events: none;
}

.diorama-frame-fg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  will-change: transform;
  transform:
    translateZ(20px)
    translate3d(
      calc(
        var(--mouse-nx, 0) * -2.5px * var(--bg-m, 1) +
        var(--head-tx, 0px) * -0.1 * var(--bg-a, 1)
      ),
      calc(
        var(--mouse-ny, 0) * -2px * var(--bg-m, 1) +
        var(--head-ty, 0px) * -0.08 * var(--bg-a, 1)
      ),
      0
    );
  filter: drop-shadow(0 20px 34px rgba(0, 0, 0, 0.65));
}

@media (prefers-reduced-motion: reduce) {
  .diorama-box,
  .diorama-plane,
  .diorama-frame-fg,
  .diorama-perspective {
    transform: none !important;
  }
}
</style>
