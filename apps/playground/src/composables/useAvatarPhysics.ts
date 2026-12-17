import { onBeforeUnmount, onMounted, reactive, type Ref } from 'vue';

export interface PhysicsConfig {
  enabled: boolean;
  squashStretch: boolean;
  layerLag: boolean;
  idleBreathing: boolean;
}

export type SquashImpulseKind = 'expression' | 'action' | 'emote' | 'headpat' | 'poke';

const STORAGE_KEY = 'bot-avatar:physics-v1';

function loadInitialPhysics(): PhysicsConfig {
  const defaults: PhysicsConfig = {
    enabled: true,
    squashStretch: true,
    layerLag: true,
    idleBreathing: true,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PhysicsConfig>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : defaults.enabled,
      squashStretch: typeof parsed.squashStretch === 'boolean' ? parsed.squashStretch : defaults.squashStretch,
      layerLag: typeof parsed.layerLag === 'boolean' ? parsed.layerLag : defaults.layerLag,
      idleBreathing: typeof parsed.idleBreathing === 'boolean' ? parsed.idleBreathing : defaults.idleBreathing,
    };
  } catch {
    return defaults;
  }
}

export function useAvatarPhysics(targetEl: Ref<HTMLElement | null>) {
  const config = reactive<PhysicsConfig>(loadInitialPhysics());

  let sx = 1;
  let sy = 1;
  let vx = 0;
  let vy = 0;
  let rafId: number | null = null;
  let lastTime = 0;
  let reducedMotion = false;
  let motionMedia: MediaQueryList | null = null;

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      /* ignore storage errors */
    }
  }

  function writeCss(nextSx: number, nextSy: number, swayDeg = 0, breathY = 0) {
    const el = targetEl.value;
    if (!el) return;
    el.style.setProperty('--phy-sx', nextSx.toFixed(4));
    el.style.setProperty('--phy-sy', nextSy.toFixed(4));
    el.style.setProperty('--phy-sway', `${swayDeg.toFixed(3)}deg`);
    el.style.setProperty('--phy-breath-y', `${breathY.toFixed(3)}px`);
  }

  function tick(now: number) {
    const dt = lastTime ? Math.min(0.04, (now - lastTime) / 1000) : 0.016;
    lastTime = now;

    if (reducedMotion || !config.enabled) {
      sx = 1;
      sy = 1;
      vx = 0;
      vy = 0;
      writeCss(1, 1, 0, 0);
      rafId = requestAnimationFrame(tick);
      return;
    }

    // Spring-damper returning (sx, sy) smoothly back to (1, 1)
    if (config.squashStretch) {
      const stiffness = 210;
      const damping = 13.5;
      const ax = (1 - sx) * stiffness - vx * damping;
      const ay = (1 - sy) * stiffness - vy * damping;
      vx += ax * dt;
      vy += ay * dt;
      sx += vx * dt;
      sy += vy * dt;
    } else {
      sx = 1;
      sy = 1;
      vx = 0;
      vy = 0;
    }

    const t = now * 0.001;
    const breathY = config.idleBreathing ? Math.sin(t * 2.05) * 2.6 : 0;
    const swayDeg = config.idleBreathing ? Math.sin(t * 1.15) * 0.85 : 0;

    writeCss(sx, sy, swayDeg, breathY);
    rafId = requestAnimationFrame(tick);
  }

  function triggerSquashStretch(kind: SquashImpulseKind = 'action') {
    if (reducedMotion || !config.enabled || !config.squashStretch) return;
    if (kind === 'headpat') {
      // Gentle squash down on touch then playful bounce up
      sx = Math.max(sx, 1.075);
      sy = Math.min(sy, 0.925);
      vy += 0.45;
    } else if (kind === 'poke') {
      sx = Math.max(sx, 1.09);
      sy = Math.min(sy, 0.91);
      vx -= 0.35;
      vy += 0.55;
    } else if (kind === 'emote') {
      // Vertical stretch pop
      sx = Math.min(sx, 0.945);
      sy = Math.max(sy, 1.065);
      vy -= 0.25;
    } else if (kind === 'expression') {
      sx = Math.min(sx, 0.96);
      sy = Math.max(sy, 1.045);
    } else {
      sx = Math.max(sx, 1.06);
      sy = Math.min(sy, 0.94);
      vy += 0.35;
    }
  }

  function updateMotionPref() {
    reducedMotion = Boolean(motionMedia?.matches);
  }

  onMounted(() => {
    motionMedia = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;
    updateMotionPref();
    motionMedia?.addEventListener?.('change', updateMotionPref);
    rafId = requestAnimationFrame(tick);
  });

  onBeforeUnmount(() => {
    motionMedia?.removeEventListener?.('change', updateMotionPref);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  return {
    physics: config,
    savePhysicsConfig: saveConfig,
    triggerSquashStretch,
  };
}
