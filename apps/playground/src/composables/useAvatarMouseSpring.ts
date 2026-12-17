import { onBeforeUnmount, onMounted, type Ref } from 'vue';
import type { AvatarAction, AvatarClip } from '@bot-avatar/core';

export interface AvatarMouseSpringOptions {
  stageEl: Ref<HTMLElement | null>;
  avatarEl: Ref<HTMLElement | null>;
  compassEl: Ref<HTMLElement | null>;
  enabled: Ref<boolean>;
  layerLagEnabled?: Ref<boolean>;
  idleBreathingEnabled?: Ref<boolean>;
}

interface RigBump {
  x: number;
  y: number;
  r?: number;
  rx?: number;
  ry?: number;
  depth: number;
  power?: number;
  mode?: string;
}

interface LiveRigConfig {
  head: { x: number; y: number; rx: number; ry: number; depth: number; profile?: number };
  bumps?: RigBump[];
  camera?: number;
  zoom?: number;
  faceWidth?: number;
  rest?: { yaw: number; pitch: number };
  eyes?: { at?: [number, number, number] };
}

interface LiveBotAvatarEl extends HTMLElement {
  config?: LiveRigConfig;
  fx?: { yaw?: number; pitch?: number; roll?: number; x?: number; y?: number; sy?: number };
  headPose?: () => [number, number];
}

const DEG = Math.PI / 180;
const RIN_BASE_EYE_SPAN = 0.6336 - 0.3702; // 0.2634
const HEAD_SMOOTHING = 0.14;
const LAG_SMOOTHING = 0.068;
const COMPANION_SMOOTHING = 0.06;
const COMPASS_SPRING_STIFFNESS = 0.14;
const COMPASS_DAMPING = 0.78;

function normalizeAngleDelta(target: number, current: number): number {
  let diff = ((target - current + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

function smax(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + (h * h * k) / 4;
}

function headReliefAt(h: LiveRigConfig['head'], u: number, v: number): number {
  const nx = (u - h.x) / h.rx;
  const ny = (v - h.y) / h.ry;
  const q = Math.max(0, 1 - nx * nx - ny * ny);
  return h.depth * Math.pow(q, h.profile ?? 0.5);
}

function reliefAtPoint(rig: LiveRigConfig, u: number, v: number): number {
  let z = headReliefAt(rig.head, u, v);
  for (const b of rig.bumps || []) {
    const dx = (u - b.x) / (b.rx ?? b.r ?? 0.2);
    const dy = (v - b.y) / (b.ry ?? b.r ?? 0.2);
    const d2 = dx * dx + dy * dy;
    if (b.mode === 'add') {
      const q = Math.max(0, 1 - d2);
      z += b.depth * q * q;
    } else {
      z = smax(z, b.depth * Math.pow(Math.max(0, 1 - d2), b.power ?? 0.5), 0.05);
    }
  }
  return z;
}

function widenX(rig: LiveRigConfig, xFromCenter: number): number {
  const s = rig.faceWidth ?? 1;
  if (s === 1) return xFromCenter;
  const k = s - 1;
  const a = 0.6 * rig.head.rx;
  const b = 1.1 * rig.head.rx;
  const pivot = rig.head.x - 0.5;
  const x = xFromCenter - pivot;
  const d = Math.abs(x);
  const t = Math.min(1, Math.max(0, (d - a) / (b - a)));
  return pivot + x + Math.sign(x) * k * (Math.min(d, a) + (b - a) * (t - t * t * t + 0.5 * t * t * t * t));
}

function headMatrix(rig: LiveRigConfig, yawDeg: number, pitchDeg: number): number[] {
  const restYaw = rig.rest?.yaw ?? 0;
  const restPitch = rig.rest?.pitch ?? 0;
  const ry = (a: number) => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
  const rx = (a: number) => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
  const mul = (A: number[], B: number[]) => {
    const C = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        for (let k = 0; k < 3; k++) {
          C[r * 3 + c] += A[r * 3 + k] * B[k * 3 + c];
        }
      }
    }
    return C;
  };
  return mul(mul(ry(yawDeg * DEG), rx((pitchDeg - restPitch) * DEG)), ry(-restYaw * DEG));
}

/**
 * Projects a normalized UV face coordinate through the exact same WebGL head rotation,
 * roll, squash, body hop, and perspective math used by <bot-avatar>.
 */
function projectFacePoint(
  rig: LiveRigConfig,
  u: number,
  v: number,
  yawDeg: number,
  pitchDeg: number,
  fx: NonNullable<LiveBotAvatarEl['fx']>,
  boxW: number,
  boxH: number,
  zLift = 0.025,
) {
  const cam = rig.camera ?? 4;
  const zoom = rig.zoom ?? 1;
  const ax0 = widenX(rig, u - 0.5);
  const ay0 = 0.5 - v;
  const az0 = reliefAtPoint(rig, u, v) + zLift;

  // Perspective pre-shrink at rest
  const shrink = 1 - az0 / cam;
  const ax = ax0 * shrink;
  const ay = ay0 * shrink;
  const az = az0;

  const pivX = rig.head.x - 0.5;
  const pivY = 0.5 - rig.head.y;
  const dx = ax - pivX;
  const dy = ay - pivY;
  const dz = az;

  const m = headMatrix(rig, yawDeg, pitchDeg);
  const px0 = m[0] * dx + m[1] * dy + m[2] * dz;
  const py0 = m[3] * dx + m[4] * dy + m[5] * dz;
  const pz0 = m[6] * dx + m[7] * dy + m[8] * dz;

  // Roll in picture plane (+roll = counter-clockwise), then body squash & offset
  const ra = (fx.roll ?? 0) * DEG;
  const c = Math.cos(ra);
  const s = Math.sin(ra);
  const rx = c * px0 - s * py0 + pivX;
  const ry = s * px0 + c * py0 + pivY;
  const rz = pz0;

  const squash = 1 + (fx.sy ?? 0);
  const sxFactor = 1 / Math.sqrt(Math.max(0.5, squash));
  const ancX = rig.head.x - 0.5;
  const ancY = 0.5 - (rig.head.y + rig.head.ry);
  const px = ancX + (rx - ancX) * sxFactor + (fx.x ?? 0);
  const py = ancY + (ry - ancY) * squash + (fx.y ?? 0);

  const w = Math.max(0.35, 1 - rz / cam);
  return {
    dx: ((px * zoom) / w) * boxW,
    dy: -((py * zoom) / w) * boxH,
    depthScale: Math.max(0.84, Math.min(1.16, 1 + ((rz - az0) / cam) * 0.65)),
  };
}

/**
 * Shared requestAnimationFrame tracker synced directly with <bot-avatar>'s WebGL head state
 * + spring-damped secondary motion for floating companions and cursor-tracking compass.
 */
export function useAvatarMouseSpring(options: AvatarMouseSpringOptions) {
  let targetNx = 0;
  let targetNy = 0;
  let rawMouseX = 0;
  let rawMouseY = 0;
  let hasMouse = false;

  // Fallback & blend spring state
  let headNx = 0;
  let headNy = 0;
  let prevHeadNx = 0;
  let prevHeadNy = 0;

  // Secondary-motion lag state for head-pinned wearables
  let lagTx = 0;
  let lagTy = 0;
  let lagYaw = 0;
  let lagPitch = 0;
  let lagRoll = 0;

  // Lagged companion spring state (smoothing = 0.06)
  let compNx = 0;
  let compNy = 0;

  // Compass needle spring state
  let compassDeg = -35;
  let compassVel = 0;

  // Velocity-reactive golden astrolabe accumulator
  let astralDeg = 0;

  // Action impulse state (Nod, Shake, Happy, Angry, headpat, poke)
  let impulseX = 0;
  let impulseY = 0;
  let impulseVx = 0;
  let impulseVy = 0;
  let actionPulse = 0;

  let rafId: number | null = null;
  let lastTime = 0;
  let reducedMotion = false;
  let motionMedia: MediaQueryList | null = null;

  function onPointerMove(e: PointerEvent) {
    rawMouseX = e.clientX;
    rawMouseY = e.clientY;
    hasMouse = true;
    const anchor = options.avatarEl.value ?? options.stageEl.value;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const spanX = Math.max(rect.width * 1.4, 220);
    const spanY = Math.max(rect.height * 1.4, 220);
    targetNx = Math.max(-1, Math.min(1, (e.clientX - cx) / spanX));
    targetNy = Math.max(-1, Math.min(1, (e.clientY - cy) / spanY));
  }

  function onPointerLeave() {
    hasMouse = false;
    targetNx = 0;
    targetNy = 0;
  }

  function triggerActionImpulse(kind: AvatarAction | AvatarClip | 'headpat' | 'poke') {
    if (reducedMotion) return;
    actionPulse = 1;
    if (kind === 'nod' || kind === 'blink') {
      impulseVy += 6.5;
    } else if (kind === 'shake') {
      impulseVx += 9.5;
    } else if (kind === 'happy' || kind === 'headpat') {
      impulseVy -= 8.5;
    } else if (kind === 'angry' || kind === 'poke') {
      impulseVx += 7.5;
      impulseVy -= 4.5;
    } else {
      impulseVy -= 4.0;
    }
  }

  function step(now: number) {
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;

    const stage = options.stageEl.value;
    if (stage && options.enabled.value) {
      const frameScale = dt / 0.016667;
      const anchor = options.avatarEl.value;
      const botEl = (anchor?.querySelector('bot-avatar') as LiveBotAvatarEl | null) ?? null;

      if (reducedMotion) {
        stage.style.setProperty('--head-tx', '0px');
        stage.style.setProperty('--head-ty', '0px');
        stage.style.setProperty('--head-yaw', '0deg');
        stage.style.setProperty('--head-pitch', '0deg');
        stage.style.setProperty('--head-roll', '0deg');
        stage.style.setProperty('--lag-tx', '0px');
        stage.style.setProperty('--lag-ty', '0px');
        stage.style.setProperty('--lag-yaw', '0deg');
        stage.style.setProperty('--lag-pitch', '0deg');
        stage.style.setProperty('--lag-roll', '0deg');
        stage.style.setProperty('--idle-y', '0px');
        stage.style.setProperty('--comp-tx', '0px');
        stage.style.setProperty('--comp-ty', '0px');
        stage.style.setProperty('--comp-yaw', '0deg');
        stage.style.setProperty('--comp-pitch', '0deg');
        stage.style.setProperty('--mouse-nx', '0');
        stage.style.setProperty('--mouse-ny', '0');
        stage.style.setProperty('--av-body-y', '0px');
        stage.style.setProperty('--compass-deg', '-35deg');
        stage.style.setProperty('--astral-deg', '0deg');
        stage.style.setProperty('--action-x', '0px');
        stage.style.setProperty('--action-y', '0px');
        stage.style.setProperty('--action-pulse', '0');
        stage.style.setProperty('--glasses-x', '0px');
        stage.style.setProperty('--glasses-y', '33.5px');
        stage.style.setProperty('--glasses-yaw', '0deg');
        stage.style.setProperty('--glasses-pitch', '0deg');
        stage.style.setProperty('--glasses-roll', '0deg');
        stage.style.setProperty('--glasses-scale-fit', '1');
      } else {
        const headAlpha = 1 - Math.pow(1 - HEAD_SMOOTHING, frameScale);
        const compAlpha = 1 - Math.pow(1 - COMPANION_SMOOTHING, frameScale);

        prevHeadNx = headNx;
        prevHeadNy = headNy;
        headNx += (targetNx - headNx) * headAlpha;
        headNy += (targetNy - headNy) * headAlpha;

        // Read live <bot-avatar> pose when available for exact 1:1 eye/head lock
        let liveNx = headNx;
        let liveNy = headNy;
        let headYaw = headNx * 14;
        let headPitch = -headNy * 11;
        let headRoll = 0;
        let headTx = headNx * 14;
        let headTy = headNy * 10;

        let glassesX = 0;
        let glassesY = 33.5;
        let glassesYaw = headYaw;
        let glassesPitch = headPitch;
        let glassesRoll = 0;
        let glassesScaleFit = 1;
        let avBodyY = 0;

        if (botEl?.config && botEl.headPose && botEl.fx && anchor) {
          const rig = botEl.config;
          const [poseYaw, posePitch] = botEl.headPose();
          const fx = botEl.fx;
          const aRect = anchor.getBoundingClientRect();
          const bRect = botEl.getBoundingClientRect();
          const boxW = bRect.width || aRect.width || 220;
          const boxH = bRect.height || aRect.height || 220;
          const centerDx = bRect.left + boxW * 0.5 - (aRect.left + aRect.width * 0.5);
          const centerDy = bRect.top + boxH * 0.5 - (aRect.top + aRect.height * 0.5);

          const relYaw = poseYaw - (rig.rest?.yaw ?? 0);
          const relPitch = posePitch - (rig.rest?.pitch ?? 0);
          liveNx = Math.max(-1.2, Math.min(1.2, relYaw / 15));
          liveNy = Math.max(-1.2, Math.min(1.2, relPitch / 11));

          headYaw = relYaw;
          headPitch = -relPitch;
          headRoll = -(fx.roll ?? 0);
          headTx = liveNx * (boxW * 0.068) + (fx.x ?? 0) * boxW;
          headTy = liveNy * (boxH * 0.048) - (fx.y ?? 0) * boxH;
          avBodyY = -(fx.y ?? 0) * boxH * 0.5 + (fx.sy ?? 0) * boxH * 0.14;

          const at = rig.eyes?.at;
          const uEye = at ? (at[0] + at[1]) * 0.5 : rig.head.x;
          const vEye = at ? at[2] : rig.head.y + rig.head.ry * 0.16;
          const eyeSpan = at ? Math.abs(at[1] - at[0]) : rig.head.rx * 0.72;
          const zoom = rig.zoom ?? 1;

          const eyeProj = projectFacePoint(rig, uEye, vEye, poseYaw, posePitch, fx, boxW, boxH, 0.025);
          glassesX = eyeProj.dx + centerDx;
          glassesY = eyeProj.dy + centerDy;
          glassesYaw = relYaw;
          glassesPitch = -relPitch;
          glassesRoll = -(fx.roll ?? 0);
          glassesScaleFit = ((eyeSpan * zoom) / RIN_BASE_EYE_SPAN) * eyeProj.depthScale;
        }

        const compTargetNx = liveNx * 0.7 + targetNx * 0.3;
        const compTargetNy = liveNy * 0.7 + targetNy * 0.3;
        const effectiveCompAlpha = options.layerLagEnabled?.value === false ? headAlpha : compAlpha;
        compNx += (compTargetNx - compNx) * effectiveCompAlpha;
        compNy += (compTargetNy - compNy) * effectiveCompAlpha;

        if (options.layerLagEnabled?.value === false) {
          lagTx = headTx;
          lagTy = headTy;
          lagYaw = headYaw;
          lagPitch = headPitch;
          lagRoll = headRoll;
        } else {
          const lagAlpha = 1 - Math.pow(1 - LAG_SMOOTHING, frameScale);
          lagTx += (headTx - lagTx) * lagAlpha;
          lagTy += (headTy - lagTy) * lagAlpha;
          lagYaw += (headYaw - lagYaw) * lagAlpha;
          lagPitch += (headPitch - lagPitch) * lagAlpha;
          lagRoll += (headRoll - lagRoll) * lagAlpha;
        }

        const speed = Math.hypot(headNx - prevHeadNx, headNy - prevHeadNy) / Math.max(dt, 0.008);
        const speedNorm = Math.min(1, speed * 0.42);

        // Action spring impulse decay
        impulseVx = (impulseVx - impulseX * 0.24) * Math.pow(0.8, frameScale);
        impulseVy = (impulseVy - impulseY * 0.24) * Math.pow(0.8, frameScale);
        impulseX += impulseVx * frameScale;
        impulseY += impulseVy * frameScale;
        actionPulse = actionPulse * Math.pow(0.9, frameScale);
        if (actionPulse < 0.005) actionPulse = 0;

        const tSec = now * 0.001;
        const idleY = options.idleBreathingEnabled?.value === false ? 0 : Math.sin(tSec * 2.1) * 3.5;

        const compYaw = compNx * 14;
        const compPitch = -compNy * 11;
        const compTx = compNx * 15;
        const compTy = compNy * 11;

        astralDeg = (astralDeg + dt * (10 + speedNorm * 42)) % 360;

        // Grand Line compass needle spring pointing directly at live cursor
        const compEl = options.compassEl.value;
        if (compEl) {
          let targetCompass = -35 + Math.sin(tSec * 1.4) * 3.5;
          if (hasMouse) {
            const cRect = compEl.getBoundingClientRect();
            const cx = cRect.left + cRect.width * 0.5;
            const cy = cRect.top + cRect.height * 0.5;
            const rad = Math.atan2(rawMouseY - cy, rawMouseX - cx);
            targetCompass = (rad * 180) / Math.PI + 90 + Math.sin(tSec * 3.2) * 1.6;
          }
          const delta = normalizeAngleDelta(targetCompass, compassDeg);
          compassVel =
            compassVel * Math.pow(COMPASS_DAMPING, frameScale) + delta * COMPASS_SPRING_STIFFNESS * frameScale;
          compassDeg += compassVel;
        }

        stage.style.setProperty('--head-tx', `${headTx.toFixed(2)}px`);
        stage.style.setProperty('--head-ty', `${headTy.toFixed(2)}px`);
        stage.style.setProperty('--head-yaw', `${headYaw.toFixed(2)}deg`);
        stage.style.setProperty('--head-pitch', `${headPitch.toFixed(2)}deg`);
        stage.style.setProperty('--head-roll', `${headRoll.toFixed(2)}deg`);
        stage.style.setProperty('--lag-tx', `${lagTx.toFixed(2)}px`);
        stage.style.setProperty('--lag-ty', `${lagTy.toFixed(2)}px`);
        stage.style.setProperty('--lag-yaw', `${lagYaw.toFixed(2)}deg`);
        stage.style.setProperty('--lag-pitch', `${lagPitch.toFixed(2)}deg`);
        stage.style.setProperty('--lag-roll', `${lagRoll.toFixed(2)}deg`);
        stage.style.setProperty('--idle-y', `${idleY.toFixed(2)}px`);

        stage.style.setProperty('--comp-tx', `${compTx.toFixed(2)}px`);
        stage.style.setProperty('--comp-ty', `${compTy.toFixed(2)}px`);
        stage.style.setProperty('--comp-yaw', `${compYaw.toFixed(2)}deg`);
        stage.style.setProperty('--comp-pitch', `${compPitch.toFixed(2)}deg`);

        stage.style.setProperty('--mouse-nx', headNx.toFixed(3));
        stage.style.setProperty('--mouse-ny', headNy.toFixed(3));
        stage.style.setProperty('--av-body-y', `${avBodyY.toFixed(2)}px`);
        stage.style.setProperty('--compass-deg', `${compassDeg.toFixed(2)}deg`);
        stage.style.setProperty('--astral-deg', `${astralDeg.toFixed(2)}deg`);
        stage.style.setProperty('--action-x', `${impulseX.toFixed(2)}px`);
        stage.style.setProperty('--action-y', `${impulseY.toFixed(2)}px`);
        stage.style.setProperty('--action-pulse', actionPulse.toFixed(3));

        stage.style.setProperty('--glasses-x', `${glassesX.toFixed(2)}px`);
        stage.style.setProperty('--glasses-y', `${glassesY.toFixed(2)}px`);
        stage.style.setProperty('--glasses-yaw', `${glassesYaw.toFixed(2)}deg`);
        stage.style.setProperty('--glasses-pitch', `${glassesPitch.toFixed(2)}deg`);
        stage.style.setProperty('--glasses-roll', `${glassesRoll.toFixed(2)}deg`);
        stage.style.setProperty('--glasses-scale-fit', glassesScaleFit.toFixed(3));
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function updateMotionPref() {
    reducedMotion = Boolean(motionMedia?.matches);
  }

  onMounted(() => {
    motionMedia = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;
    updateMotionPref();
    motionMedia?.addEventListener?.('change', updateMotionPref);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });
    rafId = requestAnimationFrame(step);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('blur', onPointerLeave);
    motionMedia?.removeEventListener?.('change', updateMotionPref);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  return { triggerActionImpulse };
}
