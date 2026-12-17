import { tsParticles, MoveDirection, OutMode, type ISourceOptions } from '@tsparticles/engine';
import { loadFull } from 'tsparticles';
import { loadSnowPreset } from '@tsparticles/preset-snow';
import { loadFireflyPreset } from '@tsparticles/preset-firefly';
import { loadFirePreset } from '@tsparticles/preset-fire';
import { loadStarsPreset } from '@tsparticles/preset-stars';
import { loadBubblesPreset } from '@tsparticles/preset-bubbles';
import { loadTrianglesPreset } from '@tsparticles/preset-triangles';
import type { AtmosphereMode } from './atmosphere';

const FEATHER_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 28">
    <path d="M4 15C16 4 38 3 60 13C44 21 22 24 4 15Z" fill="#181822" stroke="#ef4444" stroke-opacity="0.55" stroke-width="1.2"/>
    <path d="M2 15L56 13" stroke="#94a3b8" stroke-opacity="0.55" stroke-width="1.1" stroke-linecap="round"/>
  </svg>`,
);

let initPromise: Promise<void> | null = null;

export function ensureTsParticles(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await loadFull(tsParticles);
      await Promise.all([
        loadSnowPreset(tsParticles),
        loadFireflyPreset(tsParticles),
        loadFirePreset(tsParticles),
        loadStarsPreset(tsParticles),
        loadBubblesPreset(tsParticles),
        loadTrianglesPreset(tsParticles),
      ]);
    })();
  }
  return initPromise;
}

export function isTsParticlesFrontMode(mode: AtmosphereMode): boolean {
  return (
    mode === 'snow' ||
    mode === 'fireflies' ||
    mode === 'embers' ||
    mode === 'stars' ||
    mode === 'bubbles' ||
    mode === 'feathers' ||
    mode === 'shards'
  );
}

export function buildTsParticlesOptions(mode: AtmosphereMode, dark: boolean): ISourceOptions | null {
  const base = {
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' }, image: '' },
    detectRetina: true,
    fpsLimit: 60,
  };

  if (mode === 'snow') {
    return {
      ...base,
      preset: 'snow',
      particles: {
        number: { value: 64 },
        paint: {
          fill: {
            color: { value: dark ? ['#ffffff', '#e0f2fe', '#bae6fd'] : ['#cbd5e1', '#93c5fd', '#bae6fd'] },
            enable: true,
          },
        },
        opacity: { value: { min: 0.35, max: 0.8 } },
        size: { value: { min: 2, max: 6.5 } },
        move: {
          direction: MoveDirection.bottom,
          enable: true,
          speed: { min: 1.2, max: 2.8 },
          straight: false,
        },
        wobble: { distance: 16, enable: true, speed: { min: -4, max: 4 } },
      },
    };
  }

  if (mode === 'fireflies') {
    return {
      ...base,
      preset: 'firefly',
      particles: {
        number: { value: 26 },
        paint: {
          fill: {
            color: { value: dark ? ['#fde047', '#bef264', '#fef08a'] : ['#eab308', '#84cc16', '#f59e0b'] },
            enable: true,
          },
        },
        life: { count: 0 },
        opacity: {
          value: { min: 0.15, max: 0.95 },
          animation: { enable: true, speed: 2.2, sync: false },
        },
        size: { value: { min: 2.2, max: 5 } },
        move: { enable: true, speed: { min: 0.7, max: 1.8 }, random: true, outModes: { default: OutMode.bounce } },
      },
    };
  }

  if (mode === 'embers') {
    return {
      ...base,
      preset: 'fire',
      particles: {
        number: { value: 48 },
        paint: {
          fill: {
            color: { value: ['#fdcf58', '#f97316', '#ef4444', '#fb923c'] },
            enable: true,
          },
        },
        opacity: {
          value: { min: 0.2, max: 0.85 },
          animation: { enable: true, speed: 1.6, sync: false },
        },
        size: { value: { min: 1.6, max: 4.2 } },
        move: {
          enable: true,
          direction: MoveDirection.top,
          speed: { min: 1.5, max: 4.2 },
          random: true,
          outModes: { default: OutMode.out },
        },
      },
    };
  }

  if (mode === 'stars') {
    return {
      ...base,
      preset: 'stars',
      particles: {
        number: { value: 46 },
        shape: { type: 'star', options: { star: { sides: 4 } } },
        paint: {
          fill: {
            color: { value: dark ? ['#ffffff', '#fde047', '#c4b5fd', '#7dd3fc'] : ['#8b7bf0', '#f59e0b', '#ec4899', '#38bdf8'] },
            enable: true,
          },
        },
        opacity: {
          value: { min: 0.15, max: 0.92 },
          animation: { enable: true, speed: 1.8, sync: false },
        },
        size: { value: { min: 2, max: 6 } },
        move: {
          enable: true,
          direction: MoveDirection.top,
          speed: { min: 0.25, max: 0.85 },
          outModes: { default: OutMode.out },
        },
        rotate: {
          value: { min: 0, max: 360 },
          animation: { enable: true, speed: 6 },
        },
      },
    };
  }

  if (mode === 'bubbles') {
    return {
      ...base,
      preset: 'bubbles',
      particles: {
        number: { value: 26 },
        shape: { type: 'circle' },
        paint: {
          fill: {
            color: { value: ['#38bdf8', '#7dd3fc', '#60a5fa', '#a5f3fc'] },
            enable: true,
          },
          stroke: {
            color: { value: dark ? '#bae6fd' : '#0284c7' },
            width: 1,
          },
        },
        opacity: { value: { min: 0.12, max: 0.36 } },
        size: { value: { min: 6, max: 18 } },
        move: {
          enable: true,
          direction: MoveDirection.top,
          speed: { min: 1.2, max: 2.8 },
          outModes: { default: OutMode.out },
        },
        wobble: { enable: true, distance: 12, speed: 4 },
      },
      emitters: [],
    };
  }

  if (mode === 'feathers') {
    return {
      ...base,
      particles: {
        number: { value: 22 },
        shape: {
          type: 'image',
          options: {
            image: [
              {
                src: `data:image/svg+xml;utf8,${FEATHER_SVG}`,
                width: 64,
                height: 28,
                replaceColor: false,
              },
            ],
          },
        },
        opacity: { value: { min: 0.55, max: 0.9 } },
        size: { value: { min: 10, max: 17 } },
        move: {
          enable: true,
          direction: MoveDirection.bottomRight,
          speed: { min: 1.1, max: 2.5 },
          outModes: { default: OutMode.out },
        },
        rotate: {
          value: { min: 0, max: 360 },
          animation: { enable: true, speed: 8, sync: false },
        },
        roll: {
          enable: true,
          speed: { min: 4, max: 10 },
          darken: { enable: true, value: 22 },
        },
        wobble: {
          enable: true,
          distance: 18,
          speed: { min: -5, max: 5 },
        },
      },
    };
  }

  if (mode === 'shards') {
    return {
      ...base,
      preset: 'triangles',
      particles: {
        number: { value: 36 },
        shape: { type: 'polygon', options: { polygon: { sides: 3 } } },
        paint: {
          fill: {
            color: { value: dark ? ['#ffffff', '#bae6fd', '#67e8f9', '#e0f2fe'] : ['#94a3b8', '#38bdf8', '#67e8f9', '#cbd5e1'] },
            enable: true,
          },
        },
        links: {
          enable: true,
          distance: 110,
          color: dark ? '#7dd3fc' : '#64748b',
          opacity: 0.22,
          triangles: {
            enable: true,
            color: dark ? '#bae6fd' : '#cbd5e1',
            opacity: 0.08,
          },
        },
        opacity: { value: { min: 0.35, max: 0.78 } },
        size: { value: { min: 3, max: 7 } },
        move: { enable: true, speed: { min: 0.9, max: 2.1 }, outModes: { default: OutMode.bounce } },
        rotate: {
          value: { min: 0, max: 360 },
          animation: { enable: true, speed: 4, sync: false },
        },
      },
    };
  }

  if (mode === 'aura') {
    return {
      ...base,
      particles: {
        number: { value: 44 },
        shape: {
          type: ['star', 'circle'],
          options: { star: { sides: 4 } },
        },
        paint: {
          fill: {
            color: {
              value: dark
                ? ['#c4b5fd', '#818cf8', '#38bdf8', '#f472b6', '#fde68a']
                : ['#7c3aed', '#4f46e5', '#0284c7', '#db2777'],
            },
            enable: true,
          },
        },
        opacity: {
          value: { min: 0.22, max: 0.85 },
          animation: { enable: true, speed: 1.8, sync: false },
        },
        size: {
          value: { min: 2, max: 7.5 },
          animation: { enable: true, speed: 2.6, sync: false },
        },
        rotate: {
          value: { min: 0, max: 360 },
          animation: { enable: true, speed: 8, sync: false },
        },
        move: {
          enable: true,
          direction: MoveDirection.top,
          speed: { min: 1.1, max: 2.8 },
          random: true,
          outModes: { default: OutMode.out },
        },
      },
    };
  }

  return null;
}
