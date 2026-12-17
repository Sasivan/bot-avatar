import type { CSSProperties } from 'vue';

export type AestheticFilterId =
  | 'none'
  | 'bloom'
  | 'golden'
  | 'cyber'
  | 'moonlight'
  | 'halftone'
  | 'vhs'
  | 'matte'
  | 'pastel'
  | 'noir'
  | 'studio';

export interface AestheticFilterMeta {
  id: Exclude<AestheticFilterId, 'none'>;
  swatch: string;
}

export interface FilterSliders {
  intensity: number;
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  glow: number;
}

export const DEFAULT_FILTER_SLIDERS: FilterSliders = {
  intensity: 75,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  hue: 0,
  glow: 0,
};

export const AESTHETIC_FILTERS: readonly AestheticFilterMeta[] = [
  { id: 'bloom', swatch: 'linear-gradient(135deg, #ffe9f2, #ffd7a8)' },
  { id: 'golden', swatch: 'linear-gradient(135deg, #f59e0b, #fb7185)' },
  { id: 'cyber', swatch: 'linear-gradient(135deg, #06b6d4, #d946ef)' },
  { id: 'moonlight', swatch: 'linear-gradient(135deg, #60a5fa, #312e81)' },
  { id: 'halftone', swatch: 'radial-gradient(circle, #18181b 34%, #f4f4f5 36%)' },
  { id: 'vhs', swatch: 'linear-gradient(90deg, #ef4444, #22c55e, #3b82f6)' },
  { id: 'matte', swatch: 'linear-gradient(135deg, #78716c, #d6d3d1)' },
  { id: 'pastel', swatch: 'linear-gradient(135deg, #fbcfe8, #bfdbfe)' },
  { id: 'noir', swatch: 'linear-gradient(135deg, #18181b, #52525b)' },
  { id: 'studio', swatch: 'linear-gradient(135deg, #f8fafc, #cbd5e1)' },
] as const;

export interface AvatarFilterRender {
  style: CSSProperties;
  halftoneOpacity: number;
  vhsOpacity: number;
}

function lerp(base: number, target: number, t: number): number {
  return base + (target - base) * t;
}

/**
 * Computes CSS filter + scoped overlay parameters strictly for the avatar & wearables wrapper.
 * Combines preset aesthetic filter with Brightness, Contrast, Saturation, Hue Shift, and Rim Glow sliders.
 */
export function buildAvatarFilterRender(
  filterId: AestheticFilterId,
  sliders: FilterSliders,
): AvatarFilterRender {
  const t = filterId === 'none' ? 0 : Math.max(0, Math.min(1, sliders.intensity / 100));

  let brightMul = sliders.brightness / 100;
  let contrastMul = sliders.contrast / 100;
  let satMul = sliders.saturation / 100;
  let hueDeg = sliders.hue;
  let sepiaVal = 0;
  let grayVal = 0;
  let halftoneOpacity = 0;
  let vhsOpacity = 0;
  const dropShadows: string[] = [];

  if (t > 0.001) {
    switch (filterId) {
      case 'bloom':
        brightMul *= lerp(1, 1.12, t);
        satMul *= lerp(1, 1.14, t);
        contrastMul *= lerp(1, 0.96, t);
        dropShadows.push(`0 0 ${lerp(0, 14, t).toFixed(1)}px rgba(255, 224, 240, ${lerp(0, 0.55, t).toFixed(3)})`);
        break;
      case 'golden':
        sepiaVal = lerp(0, 0.28, t);
        satMul *= lerp(1, 1.26, t);
        brightMul *= lerp(1, 1.05, t);
        hueDeg += -6 * t;
        dropShadows.push(
          `${(3 * t).toFixed(1)}px ${(-1 * t).toFixed(1)}px ${lerp(0, 10, t).toFixed(1)}px rgba(251, 165, 60, ${lerp(0, 0.72, t).toFixed(3)})`,
        );
        break;
      case 'cyber': {
        contrastMul *= lerp(1, 1.16, t);
        satMul *= lerp(1, 1.28, t);
        const a = lerp(0, 0.78, t).toFixed(3);
        const off = lerp(0, 4.5, t).toFixed(1);
        const blur = lerp(0, 9, t).toFixed(1);
        dropShadows.push(`${-Number(off)}px 0 ${blur}px rgba(34, 211, 238, ${a})`);
        dropShadows.push(`${off}px 0 ${blur}px rgba(232, 121, 249, ${a})`);
        break;
      }
      case 'moonlight':
        satMul *= lerp(1, 0.72, t);
        brightMul *= lerp(1, 0.94, t);
        contrastMul *= lerp(1, 1.08, t);
        hueDeg += 14 * t;
        dropShadows.push(`0 0 ${lerp(0, 12, t).toFixed(1)}px rgba(147, 197, 253, ${lerp(0, 0.62, t).toFixed(3)})`);
        break;
      case 'halftone':
        grayVal = lerp(0, 1, t);
        contrastMul *= lerp(1, 1.48, t);
        brightMul *= lerp(1, 1.06, t);
        halftoneOpacity = lerp(0, 0.34, t);
        break;
      case 'vhs': {
        satMul *= lerp(1, 1.18, t);
        contrastMul *= lerp(1, 1.08, t);
        sepiaVal = lerp(0, 0.12, t);
        const shift = lerp(0, 3.2, t).toFixed(1);
        const a = lerp(0, 0.58, t).toFixed(3);
        dropShadows.push(`${-Number(shift)}px 0 0 rgba(255, 59, 92, ${a})`);
        dropShadows.push(`${shift}px 0 0 rgba(56, 189, 248, ${a})`);
        vhsOpacity = lerp(0, 0.28, t);
        break;
      }
      case 'matte':
        contrastMul *= lerp(1, 0.84, t);
        brightMul *= lerp(1, 1.05, t);
        satMul *= lerp(1, 0.8, t);
        sepiaVal = lerp(0, 0.16, t);
        break;
      case 'pastel':
        brightMul *= lerp(1, 1.11, t);
        contrastMul *= lerp(1, 0.88, t);
        satMul *= lerp(1, 1.14, t);
        dropShadows.push(`0 0 ${lerp(0, 10, t).toFixed(1)}px rgba(244, 180, 224, ${lerp(0, 0.42, t).toFixed(3)})`);
        break;
      case 'noir':
        grayVal = lerp(0, 0.92, t);
        contrastMul *= lerp(1, 1.38, t);
        brightMul *= lerp(1, 0.92, t);
        dropShadows.push(`0 8px 16px rgba(10, 15, 28, ${lerp(0, 0.48, t).toFixed(3)})`);
        break;
      case 'studio':
        contrastMul *= lerp(1, 1.1, t);
        satMul *= lerp(1, 1.07, t);
        brightMul *= lerp(1, 1.04, t);
        dropShadows.push(`0 6px 14px rgba(15, 23, 42, ${lerp(0, 0.24, t).toFixed(3)})`);
        break;
    }
  }

  // Additive custom Rim Glow slider (0..100%)
  const glowT = Math.max(0, Math.min(1, sliders.glow / 100));
  if (glowT > 0.01) {
    const r = lerp(4, 22, glowT).toFixed(1);
    const a = lerp(0.18, 0.72, glowT).toFixed(3);
    dropShadows.push(`0 0 ${r}px rgba(167, 139, 250, ${a})`);
  }

  const parts: string[] = [];
  if (Math.abs(brightMul - 1) > 0.005) parts.push(`brightness(${brightMul.toFixed(3)})`);
  if (Math.abs(contrastMul - 1) > 0.005) parts.push(`contrast(${contrastMul.toFixed(3)})`);
  if (Math.abs(satMul - 1) > 0.005) parts.push(`saturate(${satMul.toFixed(3)})`);
  if (sepiaVal > 0.005) parts.push(`sepia(${sepiaVal.toFixed(3)})`);
  if (grayVal > 0.005) parts.push(`grayscale(${grayVal.toFixed(3)})`);
  if (Math.abs(hueDeg) > 0.5) parts.push(`hue-rotate(${hueDeg.toFixed(1)}deg)`);
  for (const ds of dropShadows) {
    parts.push(`drop-shadow(${ds})`);
  }

  const filter = parts.join(' ');
  return {
    style: filter ? { filter } : {},
    halftoneOpacity,
    vhsOpacity,
  };
}
