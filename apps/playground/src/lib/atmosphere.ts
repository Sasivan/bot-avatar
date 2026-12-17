import mojs from '@mojs/core';
import type confetti from 'canvas-confetti';
import type { AvatarAction } from '@bot-avatar/core';

export type AtmosphereMode =
  | 'none'
  | 'sakura'
  | 'rain'
  | 'snow'
  | 'fireflies'
  | 'embers'
  | 'stars'
  | 'bubbles'
  | 'feathers'
  | 'shards'
  | 'speedlines'
  | 'aura'
  | 'leaves';

export type ReactionKind = 'headpat' | 'poke' | 'happy' | 'angry' | 'action';

export const ATMOSPHERE_MODES: readonly {
  value: AtmosphereMode;
  icon:
    | 'ban'
    | 'flower'
    | 'cloud-rain'
    | 'snowflake'
    | 'firefly'
    | 'flame'
    | 'sparkles'
    | 'bubbles'
    | 'feather'
    | 'gem'
    | 'zap'
    | 'aura'
    | 'leaf';
}[] = [
  { value: 'none', icon: 'ban' },
  { value: 'sakura', icon: 'flower' },
  { value: 'rain', icon: 'cloud-rain' },
  { value: 'snow', icon: 'snowflake' },
  { value: 'fireflies', icon: 'firefly' },
  { value: 'embers', icon: 'flame' },
  { value: 'stars', icon: 'sparkles' },
  { value: 'bubbles', icon: 'bubbles' },
  { value: 'feathers', icon: 'feather' },
  { value: 'shards', icon: 'gem' },
  { value: 'speedlines', icon: 'zap' },
  { value: 'aura', icon: 'aura' },
  { value: 'leaves', icon: 'leaf' },
];

let shapesRegistered = false;

function ensureMoShapes() {
  if (shapesRegistered || typeof window === 'undefined') return;
  shapesRegistered = true;

  class HeartShape extends mojs.CustomShape {
    getShape() {
      return '<path d="M50 86C50 86 12 61 12 34C12 20 23 11 35 11C43 11 48 16 50 21C52 16 57 11 65 11C77 11 88 20 88 34C88 61 50 86 50 86Z"/>';
    }
  }

  class SparkleShape extends mojs.CustomShape {
    getShape() {
      return '<path d="M50 6L59 41L94 50L59 59L50 94L41 59L6 50L41 41Z"/>';
    }
  }

  mojs.addShape('avatarHeart', HeartShape);
  mojs.addShape('avatarSparkle', SparkleShape);
}

export function classifyActionReaction(action: AvatarAction): ReactionKind {
  const name = String(action).toLowerCase();
  if (
    name === 'happy' ||
    name.includes('wink') ||
    name.includes('hop') ||
    name.includes('bounce') ||
    name.includes('grin') ||
    name.includes('bliss') ||
    name.includes('sway')
  ) {
    return 'happy';
  }
  if (
    name === 'angry' ||
    name.includes('glare') ||
    name.includes('objection') ||
    name.includes('verdict') ||
    name.includes('charge') ||
    name.includes('flare') ||
    name.includes('stare') ||
    name.includes('stance') ||
    name.includes('focus') ||
    name.includes('summon') ||
    name.includes('lock') ||
    name.includes('flash')
  ) {
    return 'angry';
  }
  return 'action';
}

function cleanupEl(instance: { el?: HTMLElement }) {
  if (instance?.el?.parentNode) {
    instance.el.parentNode.removeChild(instance.el);
  }
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function spawnStageConfetti(
  fire: confetti.CreateTypes | null,
  kind: ReactionKind,
  originX = 0.5,
  originY = 0.45,
) {
  if (!fire || prefersReducedMotion()) return;
  if (kind !== 'happy' && kind !== 'headpat') return;

  fire({
    particleCount: kind === 'happy' ? 22 : 12,
    spread: kind === 'happy' ? 70 : 52,
    startVelocity: kind === 'happy' ? 26 : 18,
    scalar: 0.72,
    ticks: 90,
    gravity: 0.8,
    origin: { x: Math.min(0.85, Math.max(0.15, originX)), y: Math.min(0.8, Math.max(0.15, originY)) },
    colors: kind === 'headpat' ? ['#ff5c8a', '#ff9ebb', '#ffd166', '#b3a6ff'] : ['#9583ff', '#ffc93c', '#ff6b9d', '#7dd3fc'],
    disableForReducedMotion: true,
  });
}

export function spawnMoEffect(parent: HTMLElement | null, x: number, y: number, kind: ReactionKind) {
  if (!parent || prefersReducedMotion()) return;
  ensureMoShapes();

  const common = { parent, left: 0, top: 0, x, y };

  if (kind === 'headpat') {
    const ring = new mojs.Shape({
      ...common,
      shape: 'circle',
      radius: { 8: 52 },
      fill: 'none',
      stroke: '#ff7aa2',
      strokeWidth: { 3: 0 },
      opacity: { 0.85: 0 },
      duration: 520,
      easing: 'cubic.out',
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    const hearts = new mojs.Burst({
      ...common,
      radius: { 14: 74 },
      count: 7,
      degree: 170,
      angle: -175,
      children: {
        shape: 'avatarHeart',
        fill: ['#ff5c8a', '#ff85a9', '#ffb3c6'],
        radius: { 9: 3 },
        degreeShift: 'rand(-18, 18)',
        duration: 680,
        easing: 'cubic.out',
      },
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    ring.play();
    hearts.play();

    for (let i = 0; i < 2; i++) {
      const swirl = new mojs.ShapeSwirl({
        parent,
        left: 0,
        top: 0,
        x: x + (i === 0 ? -14 : 14),
        y: { [y - 4]: y - 58 },
        shape: 'avatarHeart',
        fill: i === 0 ? '#ff5c8a' : '#ff9ebb',
        radius: { 7: 0 },
        swirlSize: 10,
        swirlFrequency: 2.4,
        direction: i === 0 ? -1 : 1,
        duration: 760,
        delay: i * 90,
        onComplete() {
          cleanupEl(this as unknown as { el?: HTMLElement });
        },
      });
      swirl.play();
    }
    return;
  }

  if (kind === 'poke') {
    const ripple = new mojs.Shape({
      ...common,
      shape: 'circle',
      radius: { 4: 38 },
      fill: 'none',
      stroke: '#8b7bf0',
      strokeWidth: { 3: 0 },
      opacity: { 0.8: 0 },
      duration: 420,
      easing: 'cubic.out',
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    const sparkles = new mojs.Burst({
      ...common,
      radius: { 8: 56 },
      count: 6,
      children: {
        shape: 'avatarSparkle',
        fill: ['#8b7bf0', '#ffc93c', '#5ce1e6'],
        radius: { 8: 0 },
        angle: { 0: 90 },
        duration: 540,
        easing: 'cubic.out',
      },
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    ripple.play();
    sparkles.play();
    return;
  }

  if (kind === 'happy') {
    const burst = new mojs.Burst({
      ...common,
      radius: { 32: 112 },
      count: 9,
      children: {
        shape: ['avatarHeart', 'avatarSparkle'],
        fill: ['#ff6b9d', '#ffc93c', '#9583ff'],
        radius: { 10: 0 },
        angle: { 0: 120 },
        duration: 720,
        easing: 'cubic.out',
      },
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });
    burst.play();
    return;
  }

  if (kind === 'angry') {
    const shock = new mojs.Shape({
      ...common,
      shape: 'circle',
      radius: { 18: 98 },
      fill: 'none',
      stroke: '#ff5252',
      strokeWidth: { 4: 0 },
      opacity: { 0.85: 0 },
      duration: 450,
      easing: 'expo.out',
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    const sparks = new mojs.Burst({
      ...common,
      radius: { 28: 108 },
      count: 10,
      children: {
        shape: 'line',
        stroke: ['#ff5252', '#ff9f1c', '#ffd166'],
        strokeWidth: { 3: 0 },
        radius: { 14: 4 },
        duration: 480,
        easing: 'expo.out',
      },
      onComplete() {
        cleanupEl(this as unknown as { el?: HTMLElement });
      },
    });

    shock.play();
    sparks.play();
    return;
  }

  const ring = new mojs.Shape({
    ...common,
    shape: 'circle',
    radius: { 20: 84 },
    fill: 'none',
    stroke: '#9583ff',
    strokeWidth: { 2.5: 0 },
    opacity: { 0.7: 0 },
    duration: 480,
    easing: 'cubic.out',
    onComplete() {
      cleanupEl(this as unknown as { el?: HTMLElement });
    },
  });

  const stars = new mojs.Burst({
    ...common,
    radius: { 26: 94 },
    count: 7,
    children: {
      shape: 'avatarSparkle',
      fill: ['#9583ff', '#b3a6ff', '#ffc93c'],
      radius: { 8: 0 },
      angle: { 0: 75 },
      duration: 560,
      easing: 'cubic.out',
    },
    onComplete() {
      cleanupEl(this as unknown as { el?: HTMLElement });
    },
  });

  ring.play();
  stars.play();
}
