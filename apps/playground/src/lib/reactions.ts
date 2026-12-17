import type { AvatarClip } from '@bot-avatar/core';
import type { ReactionKind } from './atmosphere';

export type ReactionStickerId =
  | 'alert'
  | 'confused'
  | 'sweatdrop'
  | 'annoyed'
  | 'affection'
  | 'hype'
  | 'sleepy'
  | 'vibing'
  | 'idea';

export interface ActiveSticker {
  uid: number;
  id: ReactionStickerId;
}

export const REACTION_STICKERS: readonly ReactionStickerId[] = [
  'alert',
  'confused',
  'sweatdrop',
  'annoyed',
  'affection',
  'hype',
  'sleepy',
  'vibing',
  'idea',
];

export interface ReactionStageSynergy {
  speedlines?: boolean;
  moKind?: ReactionKind;
  durationMs: number;
}

export const REACTION_SYNERGY: Record<ReactionStickerId, ReactionStageSynergy> = {
  alert: { speedlines: true, moKind: 'poke', durationMs: 2100 },
  confused: { durationMs: 2300 },
  sweatdrop: { durationMs: 2300 },
  annoyed: { speedlines: true, moKind: 'angry', durationMs: 2050 },
  affection: { moKind: 'headpat', durationMs: 2250 },
  hype: { speedlines: true, moKind: 'happy', durationMs: 2150 },
  sleepy: { durationMs: 2600 },
  vibing: { durationMs: 2450 },
  idea: { moKind: 'poke', durationMs: 2200 },
};

/**
 * Keyframed <bot-avatar> reaction choreography paired with each manga sticker.
 * Eye channels stay symmetrical and return to 'base' so every rig (including single-eye Zoro)
 * and any held expression restores smoothly.
 */
export const REACTION_CLIPS: Record<ReactionStickerId, AvatarClip> = {
  alert: {
    tracks: {
      lid: [[0, 'from'], [0.08, 1.3, 'outBack'], [1.05, 1.26], [1.45, 'base', 'out']],
      cut: [[0, 'from'], [0.08, 0, 'out'], [1.05, 0], [1.45, 'base']],
      bend: [[0, 'from'], [0.08, 0, 'out'], [1.05, 0], [1.45, 'base']],
      y: [[0, 0], [0.1, 0.055, 'outBack'], [0.28, 0.015], [0.55, 0]],
      sy: [[0, 0], [0.09, 0.06, 'out'], [0.24, -0.035, 'out'], [0.42, 0]],
      pitch: [[0, 0], [0.11, -9, 'outBack'], [0.95, -7], [1.45, 0]],
      roll: [[0, 0], [0.12, -5, 'out'], [0.26, 3], [0.95, 2], [1.45, 0]],
    },
  },
  confused: {
    tracks: {
      lid: [[0, 'from'], [0.16, 1.16, 'out'], [0.95, 1.14], [1.08, 0.25, 'in'], [1.24, 1.12, 'out'], [1.6, 1.1], [1.95, 'base']],
      cut: [[0, 'from'], [0.18, -0.25, 'out'], [1.55, -0.2], [1.95, 'base']],
      roll: [[0, 0], [0.28, 14, 'outBack'], [0.85, 15], [1.25, 10], [1.6, 13], [1.95, 0]],
      yaw: [[0, 0], [0.3, -9, 'out'], [1.45, -8], [1.95, 0]],
      pitch: [[0, 0], [0.3, -5, 'out'], [1.45, -4], [1.95, 0]],
      sy: [[0, 0], [0.24, 0.025, 'out'], [1.45, 0], [1.95, 0]],
    },
  },
  sweatdrop: {
    tracks: {
      lid: [[0, 'from'], [0.18, 0.72, 'out'], [1.45, 0.72], [1.85, 'base']],
      cut: [[0, 'from'], [0.18, -0.78, 'out'], [1.45, -0.78], [1.85, 'base']],
      bend: [[0, 'from'], [0.14, 0, 'out'], [1.45, 0], [1.85, 'base']],
      pitch: [[0, 0], [0.28, 9, 'out'], [1.4, 10], [1.85, 0]],
      roll: [[0, 0], [0.28, -7, 'out'], [0.75, -5], [1.35, -7], [1.85, 0]],
      yaw: [[0, 0], [0.28, 7, 'out'], [1.35, 6], [1.85, 0]],
      y: [[0, 0], [0.3, -0.025, 'out'], [1.35, -0.025], [1.85, 0]],
      sy: [[0, 0], [0.25, -0.04, 'out'], [1.35, -0.03], [1.85, 0]],
    },
  },
  annoyed: {
    tracks: {
      cut: [[0, 'from'], [0.14, 1.05, 'outBack'], [1.45, 1.05], [1.75, 'base']],
      lid: [[0, 'from'], [0.14, 0.82, 'out'], [1.45, 0.82], [1.75, 'base']],
      bend: [[0, 'from'], [0.1, 0, 'out'], [1.45, 0], [1.75, 'base']],
      pitch: [[0, 0], [0.16, 8, 'out'], [1.35, 8], [1.75, 0]],
      roll: [[0, 0], [0.14, -5, 'out'], [0.32, 4], [0.5, -4], [1.35, -3], [1.75, 0]],
      yaw: [[0.14, 0], [0.2, 3.2], [0.26, -3.2], [0.32, 2.8], [0.38, -2.8], [0.44, 1.8], [0.52, 0]],
      sy: [[0, 0], [0.14, -0.045, 'out'], [0.32, 0.03, 'out'], [0.48, -0.025], [0.7, 0]],
    },
  },
  affection: {
    tracks: {
      lid: [[0, 'from'], [0.1, 0, 'in'], [1.45, 0], [1.75, 'base', 'out']],
      bend: [[0.06, 'from'], [0.22, 1.0, 'outBack'], [1.38, 1.0], [1.75, 'base', 'in']],
      cut: [[0, 'from'], [0.12, 0, 'out'], [1.45, 0], [1.75, 'base']],
      y: [[0.06, 0], [0.24, 0.036, 'out'], [0.42, 0], [0.62, 0.028, 'out'], [0.82, 0]],
      sy: [[0, 0], [0.1, -0.045, 'out'], [0.24, 0.03, 'out'], [0.42, -0.03], [0.62, 0.02], [0.85, 0]],
      roll: [[0.04, 0], [0.34, 10, 'inOut'], [0.78, -9, 'inOut'], [1.22, 6, 'inOut'], [1.75, 0]],
      pitch: [[0, 0], [0.28, -4, 'out'], [1.25, -4], [1.75, 0]],
    },
  },
  hype: {
    tracks: {
      lid: [[0, 'from'], [0.1, 1.28, 'outBack'], [1.35, 1.24], [1.65, 'base']],
      cut: [[0, 'from'], [0.1, 0, 'out'], [1.35, 0], [1.65, 'base']],
      y: [[0, 0], [0.16, 0.052, 'out'], [0.32, 0, 'in'], [0.48, 0.048, 'out'], [0.66, 0, 'in']],
      sy: [[0, 0], [0.08, -0.055, 'out'], [0.18, 0.045, 'out'], [0.32, -0.05, 'in'], [0.48, 0.04, 'out'], [0.68, 0]],
      roll: [[0, 0], [0.24, -7, 'out'], [0.58, 7, 'inOut'], [0.95, -5, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.18, -8, 'out'], [1.2, -6], [1.65, 0]],
    },
  },
  sleepy: {
    tracks: {
      lid: [[0, 'from'], [0.35, 0.38, 'inOut'], [0.7, 0, 'in'], [1.25, 0], [1.38, 0.34, 'out'], [1.56, 0, 'in'], [1.95, 0], [2.25, 'base', 'out']],
      bend: [[0.25, 'from'], [0.65, -0.35, 'out'], [1.9, -0.35], [2.25, 'base']],
      pitch: [[0, 0], [0.6, 13, 'inOut'], [1.2, 15, 'inOut'], [1.36, 6, 'out'], [1.65, 13, 'inOut'], [2.25, 0]],
      roll: [[0, 0], [0.65, 8, 'inOut'], [1.36, 4], [1.7, 9, 'inOut'], [2.25, 0]],
      sy: [[0, 0], [0.6, -0.035, 'inOut'], [1.36, 0.015, 'out'], [1.7, -0.03, 'inOut'], [2.25, 0]],
    },
  },
  vibing: {
    tracks: {
      lid: [[0, 'from'], [0.14, 0, 'in'], [1.85, 0], [2.15, 'base', 'out']],
      bend: [[0.08, 'from'], [0.24, -0.74, 'out'], [1.8, -0.74], [2.15, 'base']],
      pitch: [[0, 0], [0.24, 5, 'out'], [0.48, -3, 'inOut'], [0.72, 5, 'inOut'], [0.96, -3, 'inOut'], [1.2, 5, 'inOut'], [1.44, -3, 'inOut'], [1.68, 4, 'inOut'], [2.15, 0]],
      roll: [[0, 0], [0.36, -9, 'inOut'], [0.84, 9, 'inOut'], [1.32, -8, 'inOut'], [1.76, 7, 'inOut'], [2.15, 0]],
      yaw: [[0, 0], [0.36, 6, 'inOut'], [0.84, -6, 'inOut'], [1.32, 6, 'inOut'], [1.76, -5, 'inOut'], [2.15, 0]],
      sy: [[0, 0], [0.24, -0.03, 'out'], [0.48, 0.015], [0.72, -0.03, 'out'], [0.96, 0.015], [1.2, -0.028, 'out'], [1.44, 0.015], [1.75, 0]],
    },
  },
  idea: {
    tracks: {
      lid: [[0, 'from'], [0.12, 0.45, 'out'], [0.28, 0.45], [0.42, 1.24, 'outBack'], [1.45, 1.2], [1.8, 'base']],
      cut: [[0, 'from'], [0.12, 0.25, 'out'], [0.28, 0.25], [0.42, 0, 'out'], [1.45, 0], [1.8, 'base']],
      pitch: [[0, 0], [0.18, 6, 'out'], [0.42, -9, 'outBack'], [0.7, -5], [0.92, 4, 'inOut'], [1.14, -2], [1.8, 0]],
      y: [[0, 0], [0.26, -0.015], [0.44, 0.048, 'outBack'], [0.7, 0.01], [1.05, 0]],
      sy: [[0, 0], [0.2, -0.04, 'out'], [0.44, 0.05, 'outBack'], [0.7, 0]],
      roll: [[0, 0], [0.22, -4], [0.46, 5, 'out'], [1.4, 3], [1.8, 0]],
    },
  },
};
