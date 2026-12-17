<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { tsParticles, type Container } from '@tsparticles/engine';
import type { AtmosphereMode } from '../../lib/atmosphere';
import { buildTsParticlesOptions, ensureTsParticles, isTsParticlesFrontMode } from '../../lib/tsparticlesPresets';

const props = withDefaults(
  defineProps<{
    mode: AtmosphereMode;
    layer?: 'back' | 'front';
    speedlinePulse?: number;
  }>(),
  {
    layer: 'front',
    speedlinePulse: 0,
  },
);

const canvasEl = ref<HTMLCanvasElement | null>(null);
const particlesHostEl = ref<HTMLElement | null>(null);
const containerId = `bot-stage-particles-${props.layer}-${Math.random().toString(36).slice(2, 8)}`;

const showAuraBackdrop = computed(() => props.layer === 'back' && props.mode === 'aura');

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  flutter: number;
  vFlutter: number;
  alpha: number;
  hue: number;
}

interface Leaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  sway: number;
  vSway: number;
  tumble: number;
  alpha: number;
  color: string;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface Splash {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

interface SpeedRay {
  angle: number;
  width: number;
  innerFactor: number;
  alpha: number;
  jitter: number;
}

interface AuraWisp {
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  swaySpeed: number;
  radius: number;
  alpha: number;
  color: string;
}

let raf = 0;
let ro: ResizeObserver | null = null;
let themeObserver: MutationObserver | null = null;
let particlesContainer: Container | null = null;
let loadSeq = 0;

let width = 0;
let height = 0;
let dpr = 1;
let lastTime = 0;
let pulseUntil = 0;
let lightningAlpha = 0;
let nextLightningAt = 0;

let petals: Petal[] = [];
let leaves: Leaf[] = [];
let raindrops: RainDrop[] = [];
let splashes: Splash[] = [];
let speedRays: SpeedRay[] = [];
let auraWisps: AuraWisp[] = [];

function isReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isDarkTheme(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark';
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

// Smooth 1D gust noise for Sakura Rain Engine style wind gusts
function windGust(t: number): number {
  return Math.sin(t * 0.45) * 18 + Math.sin(t * 1.15 + 1.3) * 9 + Math.cos(t * 2.1) * 4;
}

function usesCanvas(): boolean {
  if (props.layer === 'back') {
    return props.mode === 'leaves';
  }
  return (
    props.mode === 'sakura' ||
    props.mode === 'rain' ||
    props.mode === 'leaves' ||
    props.mode === 'aura' ||
    props.mode === 'speedlines' ||
    pulseUntil > performance.now()
  );
}

function usesTsParticles(): boolean {
  if (props.layer === 'back') {
    return props.mode === 'aura';
  }
  return isTsParticlesFrontMode(props.mode);
}

function seedCanvasParticles() {
  const w = Math.max(width, 320);
  const h = Math.max(height, 320);

  if (props.layer === 'front' && props.mode === 'sakura') {
    petals = Array.from({ length: 30 }, () => ({
      x: rand(-20, w + 20),
      y: rand(-h, h),
      vx: rand(-10, 22),
      vy: rand(26, 54),
      size: rand(5.5, 10.5),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-1.5, 1.5),
      flutter: rand(0, Math.PI * 2),
      vFlutter: rand(1.8, 3.8),
      alpha: rand(0.48, 0.9),
      hue: rand(342, 358),
    }));
  } else if (props.layer === 'front' && props.mode === 'rain') {
    raindrops = Array.from({ length: 64 }, () => ({
      x: rand(-40, w + 40),
      y: rand(-h, h),
      len: rand(15, 30),
      speed: rand(440, 720),
      alpha: rand(0.2, 0.48),
    }));
    splashes = [];
    nextLightningAt = performance.now() + rand(2200, 4800);
    lightningAlpha = 0;
  } else if (props.mode === 'leaves') {
    // 50/50 split between back layer and front layer for depth
    const leafColors = ['#e76f51', '#f4a261', '#e63946', '#d97706', '#b45309'];
    const count = 14; // 14 back + 14 front = 28 total maple leaves
    leaves = Array.from({ length: count }, (_, i) => ({
      x: rand(-24, w + 24),
      y: rand(-h, h),
      vx: rand(-12, 20),
      vy: rand(24, 52) * (props.layer === 'back' ? 0.85 : 1.05),
      size: rand(7.5, 13.5) * (props.layer === 'back' ? 0.86 : 1),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-1.4, 1.4),
      sway: rand(0, Math.PI * 2),
      vSway: rand(1.4, 2.8),
      tumble: rand(0, Math.PI * 2),
      alpha: props.layer === 'back' ? rand(0.38, 0.65) : rand(0.62, 0.92),
      color: leafColors[i % leafColors.length],
    }));
  } else if (props.layer === 'front' && props.mode === 'aura') {
    const auraPalette = ['167, 139, 250', '96, 165, 250', '244, 114, 182', '125, 211, 252'];
    auraWisps = Array.from({ length: 20 }, (_, i) => ({
      x: rand(w * 0.14, w * 0.86),
      y: rand(h * 0.08, h * 0.98),
      vy: rand(28, 62),
      swayPhase: rand(0, Math.PI * 2),
      swaySpeed: rand(1.4, 2.8),
      radius: rand(2.2, 5.2),
      alpha: rand(0.32, 0.78),
      color: auraPalette[i % auraPalette.length],
    }));
  }
}

function ensureSpeedRays() {
  if (speedRays.length) return;
  speedRays = Array.from({ length: 46 }, (_, i) => ({
    angle: (i / 46) * Math.PI * 2 + rand(-0.04, 0.04),
    width: rand(1.2, 3.8),
    innerFactor: rand(0.28, 0.46),
    alpha: rand(0.2, 0.56),
    jitter: rand(0, Math.PI * 2),
  }));
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  const scaleY = 0.35 + 0.65 * Math.abs(Math.cos(p.flutter));
  ctx.scale(1, scaleY);
  ctx.globalAlpha = p.alpha;

  const s = p.size;
  const grad = ctx.createLinearGradient(-s, -s, s, s);
  grad.addColorStop(0, `hsla(${p.hue}, 95%, 89%, 1)`);
  grad.addColorStop(1, `hsla(${p.hue}, 82%, 72%, 0.92)`);
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.95, -s * 0.75, s * 0.85, s * 0.45, 0, s * 0.92);
  ctx.bezierCurveTo(-s * 0.85, s * 0.45, -s * 0.95, -s * 0.75, 0, -s);
  ctx.fill();
  ctx.restore();
}

function drawMapleLeaf(ctx: CanvasRenderingContext2D, lf: Leaf) {
  ctx.save();
  ctx.translate(lf.x, lf.y);
  ctx.rotate(lf.rot);
  const scaleX = 0.45 + 0.55 * Math.abs(Math.cos(lf.tumble));
  ctx.scale(scaleX, 1);
  ctx.globalAlpha = lf.alpha;
  ctx.fillStyle = lf.color;

  const s = lf.size;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.22, -s * 0.42);
  ctx.lineTo(s * 0.82, -s * 0.48);
  ctx.lineTo(s * 0.46, -s * 0.02);
  ctx.lineTo(s * 0.88, s * 0.28);
  ctx.lineTo(s * 0.3, s * 0.36);
  ctx.lineTo(s * 0.14, s * 0.76);
  ctx.lineTo(0, s * 0.52);
  ctx.lineTo(-s * 0.14, s * 0.76);
  ctx.lineTo(-s * 0.3, s * 0.36);
  ctx.lineTo(-s * 0.88, s * 0.28);
  ctx.lineTo(-s * 0.46, -s * 0.02);
  ctx.lineTo(-s * 0.82, -s * 0.48);
  ctx.lineTo(-s * 0.22, -s * 0.42);
  ctx.closePath();
  ctx.fill();

  // Subtle stem
  ctx.strokeStyle = lf.color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.lineTo(0, s * 1.05);
  ctx.stroke();
  ctx.restore();
}

function drawSpeedlines(ctx: CanvasRenderingContext2D, now: number, intensity: number) {
  ensureSpeedRays();
  const cx = width * 0.5;
  const cy = height * 0.46;
  const maxR = Math.hypot(width, height) * 0.65;
  const dark = isDarkTheme();
  const baseColor = dark ? '220, 214, 255' : '90, 72, 210';
  const accentColor = dark ? '255, 210, 110' : '106, 85, 224';

  ctx.save();
  for (let i = 0; i < speedRays.length; i++) {
    const ray = speedRays[i];
    const flicker = 0.65 + 0.35 * Math.sin(now * 0.024 + ray.jitter);
    const angle = ray.angle + Math.sin(now * 0.015 + ray.jitter) * 0.012;
    const innerR = Math.min(width, height) * (ray.innerFactor + 0.03 * Math.sin(now * 0.03 + i));
    const outerR = maxR;

    const x1 = cx + Math.cos(angle) * innerR;
    const y1 = cy + Math.sin(angle) * innerR;
    const x2 = cx + Math.cos(angle) * outerR;
    const y2 = cy + Math.sin(angle) * outerR;

    const perpX = -Math.sin(angle) * ray.width * (0.7 + 0.5 * intensity);
    const perpY = Math.cos(angle) * ray.width * (0.7 + 0.5 * intensity);

    const a = ray.alpha * flicker * intensity;
    const rgb = i % 5 === 0 ? accentColor : baseColor;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, `rgba(${rgb}, 0)`);
    grad.addColorStop(0.25, `rgba(${rgb}, ${(a * 0.65).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rgb}, ${a.toFixed(3)})`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 + perpX, y2 + perpY);
    ctx.lineTo(x2 - perpX, y2 - perpY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function step(now: number) {
  const canvas = canvasEl.value;
  if (!canvas) {
    raf = 0;
    return;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx || width <= 0 || height <= 0) {
    raf = requestAnimationFrame(step);
    return;
  }

  const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
  lastTime = now;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const reduced = isReducedMotion();
  const dark = isDarkTheme();
  const pulseRemaining = props.layer === 'front' ? Math.max(0, pulseUntil - now) : 0;
  const pulseIntensity = pulseRemaining > 0 ? Math.min(1, pulseRemaining / 520) : 0;

  if (props.layer === 'front' && props.mode === 'sakura') {
    const gust = windGust(now * 0.001);
    for (const p of petals) {
      if (!reduced) {
        p.x += (p.vx + gust + Math.sin(now * 0.0012 + p.flutter) * 14) * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        p.flutter += p.vFlutter * dt;
        if (p.y > height + 20 || p.x > width + 36 || p.x < -36) {
          p.x = rand(-20, width + 12);
          p.y = rand(-24, -6);
        }
      }
      drawPetal(ctx, p);
    }
  } else if (props.layer === 'front' && props.mode === 'rain') {
    if (!reduced && now >= nextLightningAt) {
      lightningAlpha = rand(0.32, 0.56);
      nextLightningAt = now + rand(2600, 6200);
    }
    if (lightningAlpha > 0.01) {
      ctx.fillStyle = dark
        ? `rgba(210, 232, 255, ${lightningAlpha.toFixed(3)})`
        : `rgba(186, 218, 255, ${(lightningAlpha * 0.7).toFixed(3)})`;
      ctx.fillRect(0, 0, width, height);
      lightningAlpha *= Math.pow(0.06, dt);
    }

    const rainRgb = dark ? '168, 206, 255' : '80, 126, 206';
    ctx.lineCap = 'round';
    for (const d of raindrops) {
      if (!reduced) {
        d.x -= d.speed * 0.18 * dt;
        d.y += d.speed * dt;
        if (d.y > height - 10) {
          if (Math.random() < 0.45 && splashes.length < 20) {
            splashes.push({ x: d.x, y: height - rand(5, 18), r: 1.5, maxR: rand(6, 13), alpha: d.alpha * 1.1 });
          }
          d.y = rand(-40, -8);
          d.x = rand(-20, width + 70);
        }
      }
      ctx.strokeStyle = `rgba(${rainRgb}, ${d.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.len * 0.18, d.y + d.len);
      ctx.stroke();
    }
    for (let i = splashes.length - 1; i >= 0; i--) {
      const sp = splashes[i];
      if (!reduced) {
        sp.r += 34 * dt;
        sp.alpha -= 1.2 * dt;
      }
      if (sp.alpha <= 0 || sp.r >= sp.maxR) {
        splashes.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(${rainRgb}, ${sp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, sp.r, sp.r * 0.32, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (props.mode === 'leaves') {
    const gust = windGust(now * 0.0008 + (props.layer === 'back' ? 1.5 : 0));
    for (const lf of leaves) {
      if (!reduced) {
        lf.sway += lf.vSway * dt;
        lf.tumble += lf.vSway * 1.2 * dt;
        lf.x += (lf.vx + gust * 0.55 + Math.sin(lf.sway) * 24) * dt;
        lf.y += lf.vy * dt;
        lf.rot += lf.vRot * dt;
        if (lf.y > height + 24 || lf.x > width + 40 || lf.x < -40) {
          lf.y = rand(-28, -8);
          lf.x = rand(-16, width + 16);
        }
      }
      drawMapleLeaf(ctx, lf);
    }
  } else if (props.layer === 'front' && props.mode === 'aura') {
    for (const m of auraWisps) {
      if (!reduced) {
        m.swayPhase += m.swaySpeed * dt;
        m.x += Math.sin(m.swayPhase) * 16 * dt;
        m.y -= m.vy * dt;
        if (m.y < -18) {
          m.y = height + rand(4, 24);
          m.x = rand(width * 0.14, width * 0.86);
        }
      }
      const pulse = 0.68 + 0.32 * Math.sin(now * 0.004 + m.swayPhase);
      const a = m.alpha * pulse;
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 3.4);
      g.addColorStop(0, `rgba(255, 255, 255, ${a.toFixed(3)})`);
      g.addColorStop(0.35, `rgba(${m.color}, ${(a * 0.85).toFixed(3)})`);
      g.addColorStop(1, `rgba(${m.color}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (props.layer === 'front' && !reduced && (props.mode === 'speedlines' || pulseIntensity > 0)) {
    const strength = props.mode === 'speedlines' ? Math.max(0.72, pulseIntensity) : pulseIntensity;
    drawSpeedlines(ctx, now, strength);
  }

  if (!reduced && usesCanvas()) {
    raf = requestAnimationFrame(step);
  } else {
    raf = 0;
  }
}

function startCanvasLoop() {
  if (!usesCanvas()) {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    const canvas = canvasEl.value;
    const ctx = canvas?.getContext('2d');
    if (ctx && width > 0 && height > 0) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
    }
    return;
  }
  if (raf) return;
  lastTime = 0;
  raf = requestAnimationFrame(step);
}

function syncCanvasSize() {
  const canvas = canvasEl.value;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = rect.width;
  height = rect.height;
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  seedCanvasParticles();
  startCanvasLoop();
}

function destroyParticles() {
  if (particlesContainer) {
    particlesContainer.destroy(false);
    particlesContainer = null;
  }
  if (particlesHostEl.value) {
    particlesHostEl.value.innerHTML = '';
  }
}

async function syncTsParticles() {
  const seq = ++loadSeq;
  destroyParticles();
  if (!usesTsParticles() || isReducedMotion()) return;
  const host = particlesHostEl.value;
  if (!host) return;
  const options = buildTsParticlesOptions(props.mode, isDarkTheme());
  if (!options) return;

  await ensureTsParticles();
  if (seq !== loadSeq || !particlesHostEl.value) return;
  const instance = await tsParticles.load({
    id: containerId,
    element: particlesHostEl.value,
    options,
  });
  if (seq !== loadSeq) {
    instance?.destroy(false);
    return;
  }
  particlesContainer = instance ?? null;
}

watch(
  () => props.mode,
  () => {
    seedCanvasParticles();
    startCanvasLoop();
    void syncTsParticles();
  },
);

watch(
  () => props.speedlinePulse,
  (val) => {
    if (!val || props.layer !== 'front') return;
    pulseUntil = performance.now() + 850;
    startCanvasLoop();
  },
);

onMounted(() => {
  syncCanvasSize();
  void syncTsParticles();
  if (canvasEl.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => syncCanvasSize());
    ro.observe(canvasEl.value);
  }
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(() => {
      if (usesTsParticles()) {
        void syncTsParticles();
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
});

onBeforeUnmount(() => {
  loadSeq++;
  if (raf) cancelAnimationFrame(raf);
  ro?.disconnect();
  themeObserver?.disconnect();
  destroyParticles();
});
</script>

<template>
  <div class="atmosphere-layer" :class="layer" aria-hidden="true">
    <div v-if="showAuraBackdrop" class="aura-backdrop">
      <div class="aura-core" />
      <svg class="aura-rune-svg" viewBox="0 0 240 240" fill="none">
        <defs>
          <linearGradient id="auraRuneGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c4b5fd" />
            <stop offset="50%" stop-color="#60a5fa" />
            <stop offset="100%" stop-color="#f472b6" />
          </linearGradient>
        </defs>
        <!-- Outer rotating sacred geometry circle -->
        <g class="rune-cw">
          <circle cx="120" cy="120" r="106" stroke="url(#auraRuneGrad)" stroke-width="1.3" stroke-opacity="0.7" />
          <circle cx="120" cy="120" r="97" stroke="url(#auraRuneGrad)" stroke-width="1" stroke-dasharray="4 6" stroke-opacity="0.75" />
          <rect x="45" y="45" width="150" height="150" stroke="url(#auraRuneGrad)" stroke-width="1.2" stroke-opacity="0.52" />
          <rect x="45" y="45" width="150" height="150" transform="rotate(45 120 120)" stroke="url(#auraRuneGrad)" stroke-width="1.2" stroke-opacity="0.52" />
          <circle cx="120" cy="14" r="2.6" fill="#e9d5ff" />
          <circle cx="226" cy="120" r="2.6" fill="#93c5fd" />
          <circle cx="120" cy="226" r="2.6" fill="#fbcfe8" />
          <circle cx="14" cy="120" r="2.6" fill="#93c5fd" />
        </g>
        <!-- Inner counter-rotating arcane glyph ring -->
        <g class="rune-ccw">
          <circle cx="120" cy="120" r="74" stroke="url(#auraRuneGrad)" stroke-width="1.4" stroke-dasharray="10 5 2 5" stroke-opacity="0.72" />
          <polygon points="120,52 179,154 61,154" stroke="url(#auraRuneGrad)" stroke-width="1.15" stroke-opacity="0.46" />
          <polygon points="120,188 179,86 61,86" stroke="url(#auraRuneGrad)" stroke-width="1.15" stroke-opacity="0.46" />
        </g>
      </svg>
      <div class="aura-ring" />
      <div class="aura-ring r2" />
    </div>
    <div
      ref="particlesHostEl"
      class="particles-host"
      :class="{ screen: layer === 'back' && mode === 'aura' }"
    />
    <canvas ref="canvasEl" class="atmosphere-canvas" />
  </div>
</template>

<style scoped>
.atmosphere-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.atmosphere-layer.back { z-index: 0; }
.atmosphere-layer.front { z-index: 2; }

.particles-host,
.atmosphere-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particles-host.screen {
  mix-blend-mode: screen;
}

.aura-backdrop {
  position: absolute;
  left: 50%;
  top: 44%;
  width: 82%;
  max-width: 420px;
  aspect-ratio: 1;
  translate: -50% -50%;
  pointer-events: none;
}

.aura-core {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(167, 139, 250, 0.56) 0%,
    rgba(96, 165, 250, 0.34) 36%,
    rgba(244, 114, 182, 0.16) 60%,
    transparent 76%
  );
  filter: blur(18px);
  animation: auraPulse 2.8s ease-in-out infinite;
}

.aura-rune-svg {
  position: absolute;
  inset: 4%;
  width: 92%;
  height: 92%;
  filter: drop-shadow(0 0 10px rgba(139, 92, 246, 0.45));
}
.rune-cw {
  transform-origin: 120px 120px;
  animation: runeSpinCW 28s linear infinite;
}
.rune-ccw {
  transform-origin: 120px 120px;
  animation: runeSpinCCW 19s linear infinite;
}

.aura-ring {
  position: absolute;
  inset: 14%;
  border-radius: 50%;
  border: 1.5px solid rgba(167, 139, 250, 0.52);
  box-shadow: 0 0 28px rgba(139, 92, 246, 0.4), inset 0 0 22px rgba(96, 165, 250, 0.25);
  animation: auraRing 3.4s ease-out infinite;
}
.aura-ring.r2 {
  animation-delay: 1.7s;
  border-color: rgba(96, 165, 250, 0.45);
}

@keyframes auraPulse {
  0%, 100% { transform: scale(0.94); opacity: 0.74; }
  50% { transform: scale(1.08); opacity: 1; }
}

@keyframes auraRing {
  0% { transform: scale(0.72); opacity: 0.78; }
  100% { transform: scale(1.26); opacity: 0; }
}

@keyframes runeSpinCW {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes runeSpinCCW {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}
</style>
