export type RosterPropId =
  | '02_hydro_halo_aura'
  | '04_infinity_glasses'
  | '08_shrine_lantern'
  | '09_astral_astrolabe_halo'
  | '10_universal_studio_desk';

export type PropLayer = 'behind' | 'head-pinned' | 'foreground';
export type PropSlot = 'behind' | 'avatar-front';

export interface RosterPropMeta {
  id: RosterPropId;
  file: string;
  layer: PropLayer;
  slot: PropSlot;
  zIndex: number;
  parallax: number;
  rotateScale: number;
  zOffset: number;
  anchorCss: {
    left?: string;
    right?: string;
    top?: string;
    bottom?: string;
    width: string;
    centerMode: 'xy' | 'desk';
  };
}

export const ROSTER_PROPS: readonly RosterPropMeta[] = [
  {
    id: '02_hydro_halo_aura',
    file: '/assets/props/02_hydro_halo_aura.png',
    layer: 'behind',
    slot: 'behind',
    zIndex: 1,
    parallax: -0.25,
    rotateScale: 0.35,
    zOffset: -40,
    anchorCss: { left: '50%', top: '48%', width: '130%', centerMode: 'xy' },
  },
  {
    id: '04_infinity_glasses',
    file: '/assets/props/04_infinity_glasses.png',
    layer: 'head-pinned',
    slot: 'avatar-front',
    zIndex: 3,
    parallax: 1.0,
    rotateScale: 1.0,
    zOffset: 24,
    anchorCss: { left: '50%', top: '50%', width: '63%', centerMode: 'xy' },
  },
  {
    id: '08_shrine_lantern',
    file: '/assets/props/08_shrine_lantern.png',
    layer: 'foreground',
    slot: 'avatar-front',
    zIndex: 3,
    parallax: 0.2,
    rotateScale: 0.22,
    zOffset: 14,
    anchorCss: { left: '97%', top: '20%', width: '58%', centerMode: 'xy' },
  },
  {
    id: '09_astral_astrolabe_halo',
    file: '/assets/props/09_astral_astrolabe_halo.png',
    layer: 'behind',
    slot: 'behind',
    zIndex: 1,
    parallax: -0.3,
    rotateScale: 0.35,
    zOffset: -40,
    anchorCss: { left: '50%', top: '48%', width: '142%', centerMode: 'xy' },
  },
  {
    id: '10_universal_studio_desk',
    file: '/assets/props/10_universal_studio_desk.png',
    layer: 'foreground',
    slot: 'avatar-front',
    zIndex: 3,
    parallax: 0.24,
    rotateScale: 0.26,
    zOffset: 14,
    anchorCss: { left: '50%', top: '68%', width: '185%', centerMode: 'desk' },
  },
] as const;

export function getPropsForSlot(activeIds: readonly RosterPropId[], slot: PropSlot): RosterPropMeta[] {
  const active = new Set(activeIds);
  return ROSTER_PROPS.filter((p) => p.slot === slot && active.has(p.id));
}
