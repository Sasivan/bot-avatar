// Unified v2 Expressive Registry — Furina (10+10) & Neuvillette (10+10)
// Drop into: apps/playground/src/lib/expressions_and_actions.ts
import '@bot-avatar/core';
import type { AvatarAction, AvatarExpression } from '@bot-avatar/core';

export const V2_EXPRESSIONS = {
  // Furina (7 custom + 3 built-in: neutral, happy, angry)
  archon_wink:       { lid: 1.08, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.95, cutR: 0,     roll: 9,  yaw: -5 },
  spotlight_shock:   { lid: 1.26, bend: 0,     cut: 0,     pitch: -8,  sy: 0.045 },
  theatrical_smug:   { lid: 0.55, bend: 0,     cut: 0.45,  lidR: 0.78, bendR: 0,    cutR: -0.35, yaw: -9,  pitch: -6, roll: -7 },
  teary_pout:        { lid: 0.78, bend: 0,     cut: -0.90, pitch: 9,   roll: 6 },
  salon_tea_bliss:   { lid: 0,    bend: -0.65, cut: 0,     roll: -8,   pitch: -3 },
  flustered_pinch:   { lid: 0,    bend: 0.60,  cut: 0,     lidR: 0.58, bendR: 0,    cutR: 0.65,  pitch: 9,  yaw: 8, sy: -0.03 },
  courtroom_deadpan: { lid: 0.32, bend: 0,     cut: 0.12,  pitch: 4 },

  // Neuvillette (7 custom + 3 built-in: neutral, happy, angry)
  iudex_skeptic:     { lid: 0.56, bend: 0,     cut: 0.55,  lidR: 0.90, bendR: 0,    cutR: -0.35, yaw: 8,  roll: -6 },
  sovereign_wrath:   { lid: 0.50, bend: 0,     cut: 1.10,  pitch: 9 },
  fontaine_rain:     { lid: 0.72, bend: 0,     cut: -0.92, pitch: 10,  roll: 5 },
  water_tasting:     { lid: 0,    bend: 0,     cut: 0,     pitch: -4,  roll: 6 },
  melusine_fond:     { lid: 0,    bend: -0.55, cut: 0,     roll: -7,   pitch: 3 },
  subtle_wink:       { lid: 0.96, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.75, cutR: 0,     yaw: -8, roll: 7 },
  court_surprise:    { lid: 1.24, bend: 0,     cut: 0,     pitch: -8,  sy: 0.035 },
  // Aemeath (7 custom + 3 built-in: neutral, happy, angry)
  idol_wink:        { lid: 1.05, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.95,  cutR: 0,     roll: -8, yaw: 7,   pitch: -4 },
  starry_eyed:      { lid: 1.24, bend: 0,     cut: 0,     lidR: 1.24, bendR: 0,     cutR: 0,     pitch: -8, sy: 0.04 },
  digital_sleep:    { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 8,  roll: 5 },
  bliss_humming:    { lid: 0,    bend: -0.78, cut: 0,     lidR: 0,    bendR: -0.78, cutR: 0,     roll: 7,   pitch: -3 },
  teasing_smug:     { lid: 0.56, bend: 0,     cut: 0.42,  lidR: 0.72, bendR: 0,     cutR: 0.18,  yaw: -10,  roll: -6 },
  poignant_sad:     { lid: 0.76, bend: 0,     cut: -0.82, lidR: 0.76, bendR: 0,     cutR: -0.82, pitch: 9,  roll: -5 },
  glitch_pinch:     { lid: 0,    bend: 0.62,  cut: 0,     lidR: 0.58, bendR: 0,     cutR: 0.65,  pitch: 7,  yaw: 9,  sy: -0.03 },

  // Shorekeeper (7 custom + 3 built-in: neutral, happy, angry)
  astral_wink:      { lid: 1.02, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.85,  cutR: 0,     roll: 6,   yaw: -6, pitch: -3 },
  serene_devotion:  { lid: 0,    bend: -0.72, cut: 0,     lidR: 0,    bendR: -0.72, cutR: 0,     roll: 6,   pitch: 4 },
  piano_trance:     { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 7,  roll: -5 },
  starlight_wonder: { lid: 1.24, bend: 0,     cut: 0,     lidR: 1.24, bendR: 0,     cutR: 0,     pitch: -9, sy: 0.03 },
  tethys_calm:      { lid: 0.50, bend: 0,     cut: 0.14,  lidR: 0.50, bendR: 0,     cutR: 0.14,  yaw: -6,   pitch: 3 },
  discernment:      { lid: 0.62, bend: 0,     cut: 0.68,  lidR: 0.62, bendR: 0,     cutR: 0.68,  pitch: -4, yaw: 5 },
  shore_longing:    { lid: 0.78, bend: 0,     cut: -0.85, lidR: 0.78, bendR: 0,     cutR: -0.85, pitch: 10, roll: -6 },


  // Kafka
  whisper_wink:      { lid: 1.02, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.88,  cutR: 0,     roll: 8,   yaw: -8, pitch: -2 },
  hunter_smirk:      { lid: 0.56, bend: 0,     cut: 0.44,  lidR: 0.72, bendR: 0,     cutR: 0.18,  yaw: -10,  roll: 6 },
  velvet_bliss:      { lid: 0,    bend: -0.74, cut: 0,     lidR: 0,    bendR: -0.74, cutR: 0,     roll: -6,  pitch: 3 },
  silk_serene:       { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 5,  roll: 4 },
  web_glare:         { lid: 0.62, bend: 0,     cut: 0.66,  lidR: 0.62, bendR: 0,     cutR: 0.66,  pitch: -5, yaw: 6 },
  script_surprise:   { lid: 1.22, bend: 0,     cut: 0,     lidR: 1.22, bendR: 0,     cutR: 0,     pitch: -6, sy: 0.03 },
  lonely_thread:     { lid: 0.78, bend: 0,     cut: -0.80, lidR: 0.78, bendR: 0,     cutR: -0.80, pitch: 8,  roll: -6 },

  // #7 Nanally
  kitty_wink:        { lid: 1.06, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.95,  cutR: 0,     roll: -9, yaw: 8,   pitch: -4 },
  catnap_bliss:      { lid: 0,    bend: -0.80, cut: 0,     lidR: 0,    bendR: -0.80, cutR: 0,     roll: 8,   pitch: 3 },
  purr_sleep:        { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 8,  roll: -4 },
  treat_sparkle:     { lid: 1.25, bend: 0,     cut: 0,     lidR: 1.25, bendR: 0,     cutR: 0,     pitch: -8, sy: 0.04 },
  cheeky_pounce:     { lid: 0.58, bend: 0,     cut: 0.45,  lidR: 0.74, bendR: 0,     cutR: 0.16,  yaw: 9,   roll: -6 },
  droopy_ears:       { lid: 0.76, bend: 0,     cut: -0.84, lidR: 0.76, bendR: 0,     cutR: -0.84, pitch: 10, roll: -5 },
  flustered_meow:    { lid: 0,    bend: 0.62,  cut: 0,     lidR: 0.58, bendR: 0,     cutR: 0.65,  pitch: 7,  yaw: 8,  sy: -0.03 },

  // #8 Cinderella
  glass_wink:        { lid: 1.04, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.90,  cutR: 0,     roll: 7,   yaw: -6, pitch: -3 },
  crystal_bliss:     { lid: 0,    bend: -0.76, cut: 0,     lidR: 0,    bendR: -0.76, cutR: 0,     roll: -6,  pitch: 2 },
  mirror_trance:     { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 6,  roll: 4 },
  radiant_awe:       { lid: 1.24, bend: 0,     cut: 0,     lidR: 1.24, bendR: 0,     cutR: 0,     pitch: -8, sy: 0.03 },
  regal_poise:       { lid: 0.56, bend: 0,     cut: 0.36,  lidR: 0.68, bendR: 0,     cutR: 0.20,  yaw: -8,   pitch: -2 },
  shattered_tears:   { lid: 0.78, bend: 0,     cut: -0.85, lidR: 0.78, bendR: 0,     cutR: -0.85, pitch: 10, roll: -5 },
  slipper_resolve:   { lid: 0.62, bend: 0,     cut: 0.68,  lidR: 0.62, bendR: 0,     cutR: 0.68,  pitch: -4, yaw: 5 },

  // #9 Laevatain
  ember_wink:        { lid: 1.04, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.92,  cutR: 0,     roll: -7, yaw: 7,   pitch: -3 },
  flame_smirk:       { lid: 0.56, bend: 0,     cut: 0.48,  lidR: 0.74, bendR: 0,     cutR: 0.20,  yaw: 9,   roll: -5 },
  cinder_glare:      { lid: 0.60, bend: 0,     cut: 0.70,  lidR: 0.60, bendR: 0,     cutR: 0.70,  pitch: -5, yaw: -6 },
  hearth_bliss:      { lid: 0,    bend: -0.74, cut: 0,     lidR: 0,    bendR: -0.74, cutR: 0,     roll: 6,   pitch: 3 },
  ash_calm:          { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 6 },
  blaze_shock:       { lid: 1.24, bend: 0,     cut: 0,     lidR: 1.24, bendR: 0,     cutR: 0,     pitch: -7, sy: 0.04 },
  smoldering_sad:    { lid: 0.78, bend: 0,     cut: -0.82, lidR: 0.78, bendR: 0,     cutR: -0.82, pitch: 9,  roll: -5 },

  // #10 Minato Namikaze
  flash_wink:        { lid: 1.04, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.92,  cutR: 0,     roll: -7, yaw: 7,   pitch: -3 },
  hokage_warmth:     { lid: 0,    bend: -0.76, cut: 0,     lidR: 0,    bendR: -0.76, cutR: 0,     roll: 6,   pitch: 2 },
  kunai_focus:       { lid: 0.62, bend: 0,     cut: 0.66,  lidR: 0.62, bendR: 0,     cutR: 0.66,  pitch: -4, yaw: -5 },
  sage_calm:         { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 5 },
  rasengan_awe:      { lid: 1.24, bend: 0,     cut: 0,     lidR: 1.24, bendR: 0,     cutR: 0,     pitch: -7, sy: 0.03 },
  gentle_regret:     { lid: 0.78, bend: 0,     cut: -0.82, lidR: 0.78, bendR: 0,     cutR: -0.82, pitch: 9,  roll: -5 },
  sheepish_grin:     { lid: 0,    bend: 0.62,  cut: 0,     lidR: 0.60, bendR: 0,     cutR: 0.55,  pitch: 6,  yaw: 8,  sy: -0.02 },

  // #11 Itachi Uchiha
  sharingan_glare:   { lid: 0.60, bend: 0,     cut: 0.70,  lidR: 0.60, bendR: 0,     cutR: 0.70,  pitch: -4, yaw: -6 },
  crow_wink:         { lid: 1.02, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.82,  cutR: 0,     roll: 5,   yaw: -6, pitch: -2 },
  dango_bliss:       { lid: 0,    bend: -0.72, cut: 0,     lidR: 0,    bendR: -0.72, cutR: 0,     roll: 5,   pitch: 3 },
  tsukuyomi_calm:    { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 6 },
  silent_sorrow:     { lid: 0.78, bend: 0,     cut: -0.85, lidR: 0.78, bendR: 0,     cutR: -0.85, pitch: 10, roll: -5 },
  anbu_alert:        { lid: 1.22, bend: 0,     cut: 0,     lidR: 1.22, bendR: 0,     cutR: 0,     pitch: -6, sy: 0.03 },
  forehead_poke:     { lid: 0.58, bend: 0,     cut: 0.32,  lidR: 0.74, bendR: 0,     cutR: 0.14,  yaw: 7,   roll: -4 },

  // #12 Monkey D. Luffy
  meat_sparkle:      { lid: 1.26, bend: 0,     cut: 0,     lidR: 1.26, bendR: 0,     cutR: 0,     pitch: -8, sy: 0.04 },
  captain_wink:      { lid: 1.05, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.96,  cutR: 0,     roll: -9, yaw: 8,   pitch: -4 },
  feast_bliss:       { lid: 0,    bend: -0.82, cut: 0,     lidR: 0,    bendR: -0.82, cutR: 0,     roll: 7,   pitch: -2 },
  deck_nap:          { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 9,  roll: 6 },
  gear_glare:        { lid: 0.60, bend: 0,     cut: 0.72,  lidR: 0.60, bendR: 0,     cutR: 0.72,  pitch: -5, yaw: -5 },
  crew_pout:         { lid: 0.76, bend: 0,     cut: -0.82, lidR: 0.76, bendR: 0,     cutR: -0.82, pitch: 9,  roll: -5 },
  gomu_pinch:        { lid: 0,    bend: 0.64,  cut: 0,     lidR: 0.58, bendR: 0,     cutR: 0.65,  pitch: 7,  yaw: 9,  sy: -0.03 },

  // #13 Roronoa Zoro
  santoryu_glare:    { lid: 0.60, bend: 0,     cut: 0.72,  lidR: 0.60, bendR: 0,     cutR: 0.72,  pitch: -5, yaw: -6 },
  scar_wink:         { lid: 1.02, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.80,  cutR: 0,     roll: -5, yaw: 7,   pitch: -2 },
  sake_nap:          { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 9,  roll: 7 },
  booze_bliss:       { lid: 0,    bend: -0.72, cut: 0,     lidR: 0,    bendR: -0.72, cutR: 0,     roll: -6,  pitch: 2 },
  lost_confusion:    { lid: 1.22, bend: 0,     cut: 0,     lidR: 1.22, bendR: 0,     cutR: 0,     pitch: -6, roll: 8 },
  smug_challenge:    { lid: 0.56, bend: 0,     cut: 0.46,  lidR: 0.72, bendR: 0,     cutR: 0.18,  yaw: 9,   roll: -5 },
  honor_solemn:      { lid: 0.78, bend: 0,     cut: -0.80, lidR: 0.78, bendR: 0,     cutR: -0.80, pitch: 8,  roll: -4 },

  // #14 Satoru Gojo
  six_eyes_wink:     { lid: 1.06, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.96,  cutR: 0,     roll: -8, yaw: 8,   pitch: -4 },
  cocky_smirk:       { lid: 0.56, bend: 0,     cut: 0.44,  lidR: 0.76, bendR: 0,     cutR: 0.14,  yaw: -10,  roll: 7 },
  sweet_bliss:       { lid: 0,    bend: -0.78, cut: 0,     lidR: 0,    bendR: -0.78, cutR: 0,     roll: 7,   pitch: -2 },
  limitless_awe:     { lid: 1.26, bend: 0,     cut: 0,     lidR: 1.26, bendR: 0,     cutR: 0,     pitch: -8, sy: 0.04 },
  hollow_glare:      { lid: 0.60, bend: 0,     cut: 0.70,  lidR: 0.60, bendR: 0,     cutR: 0.70,  pitch: -5, yaw: 5 },
  blindfold_nap:     { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 6,  roll: -4 },
  dramatic_whine:    { lid: 0.76, bend: 0,     cut: -0.82, lidR: 0.76, bendR: 0,     cutR: -0.82, pitch: 9,  roll: -6 },

  // #15 Megumi Fushiguro
  shadow_glare:      { lid: 0.60, bend: 0,     cut: 0.70,  lidR: 0.60, bendR: 0,     cutR: 0.70,  pitch: -4, yaw: -5 },
  stoic_wink:        { lid: 1.02, bend: 0,     cut: 0,     lidR: 0,    bendR: 0.82,  cutR: 0,     roll: -5, yaw: 6,   pitch: -2 },
  hound_calm:        { lid: 0,    bend: -0.70, cut: 0,     lidR: 0,    bendR: -0.70, cutR: 0,     roll: 5,   pitch: 3 },
  zen_rest:          { lid: 0,    bend: 0,     cut: 0,     lidR: 0,    bendR: 0,     cutR: 0,     pitch: 7 },
  domain_shock:      { lid: 1.22, bend: 0,     cut: 0,     lidR: 1.22, bendR: 0,     cutR: 0,     pitch: -6, sy: 0.03 },
  burden_sad:        { lid: 0.78, bend: 0,     cut: -0.84, lidR: 0.78, bendR: 0,     cutR: -0.84, pitch: 10, roll: -5 },
  deadpan_sigh:      { lid: 0.50, bend: 0,     cut: 0.16,  lidR: 0.50, bendR: 0,     cutR: 0.16,  pitch: 5,  yaw: -6 },


} as const;

export const V2_CLIPS = {
  // Furina (5 custom + 5 built-in: blink, nod, shake, happy, angry)
  grand_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 1.12, 'outBack'], [1.15, 1.12], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.15, 0], [1.45, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.22, 1.0, 'outBack'], [1.12, 1.0], [1.45, 'base', 'in']],
      roll:  [[0, 0], [0.24, 15, 'outBack'], [1.1, 14], [1.45, 0]],
      yaw:   [[0, 0], [0.24, -12, 'out'], [1.1, -12], [1.45, 0]],
      y:     [[0, 0], [0.22, 0.045, 'out'], [0.55, 0.02], [1.45, 0]],
    },
  },
  curtain_bow: {
    tracks: {
      lid:   [[0.08, 'from'], [0.22, 0, 'in'], [1.15, 0], [1.5, 'base', 'out']],
      lidR:  [[0.08, 'from'], [0.22, 0, 'in'], [1.15, 0], [1.5, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.3, -0.65, 'out'], [1.1, -0.65], [1.5, 'base']],
      bendR: [[0.12, 'from'], [0.3, -0.65, 'out'], [1.1, -0.65], [1.5, 'base']],
      pitch: [[0, 0], [0.42, 16, 'out'], [1.05, 16], [1.5, 0, 'inOut']],
      y:     [[0, 0], [0.42, -0.045, 'out'], [1.05, -0.045], [1.5, 0]],
      roll:  [[0, 0], [0.42, -5, 'out'], [1.05, -5], [1.5, 0]],
    },
  },
  dramatic_gasp: {
    tracks: {
      lid:   [[0, 'from'], [0.1, 1.28, 'outBack'], [1.05, 1.26], [1.35, 'base']],
      lidR:  [[0, 'from'], [0.1, 1.28, 'outBack'], [1.05, 1.26], [1.35, 'base']],
      y:     [[0, 0], [0.12, 0.055, 'outBack'], [0.36, 0.015], [1.35, 0]],
      sy:    [[0, 0], [0.1, 0.065, 'out'], [0.28, -0.02], [0.5, 0]],
      pitch: [[0, 0], [0.14, -11, 'outBack'], [1.0, -9], [1.35, 0]],
      yaw:   [[0, 0], [0.16, 11, 'out'], [0.45, -7], [1.35, 0]],
    },
  },
  opera_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 0, 'in'], [1.55, 0], [1.8, 'base', 'out']],
      lidR:  [[0, 'from'], [0.14, 0, 'in'], [1.55, 0], [1.8, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.24, 1.0, 'outBack'], [1.5, 1.0], [1.8, 'base']],
      bendR: [[0.1, 'from'], [0.24, 1.0, 'outBack'], [1.5, 1.0], [1.8, 'base']],
      x:     [[0, 0], [0.42, 0.05, 'inOut'], [0.95, -0.05, 'inOut'], [1.45, 0.03, 'inOut'], [1.8, 0]],
      roll:  [[0, 0], [0.42, -15, 'inOut'], [0.95, 15, 'inOut'], [1.45, -10, 'inOut'], [1.8, 0]],
      yaw:   [[0, 0], [0.42, 12, 'inOut'], [0.95, -12, 'inOut'], [1.8, 0]],
      y:     [[0, 0], [0.22, 0.03], [0.68, 0.03], [1.2, 0.03], [1.8, 0]],
    },
  },
  court_objection: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 0.55, 'out'], [1.2, 0.55], [1.5, 'base']],
      cut:   [[0, 'from'], [0.14, 0.50, 'out'], [1.2, 0.50], [1.5, 'base']],
      lidR:  [[0, 'from'], [0.14, 0.82, 'out'], [1.2, 0.82], [1.5, 'base']],
      cutR:  [[0, 'from'], [0.14, -0.30, 'out'], [1.2, -0.30], [1.5, 'base']],
      pitch: [[0, 0], [0.16, -8, 'out'], [0.34, 12, 'outBack'], [1.15, 10], [1.5, 0]],
      yaw:   [[0, 0], [0.34, -14, 'outBack'], [1.15, -14], [1.5, 0]],
      sy:    [[0, 0], [0.16, 0.05], [0.34, -0.06, 'out'], [0.55, 0]],
    },
  },

  // Neuvillette (5 custom + 5 built-in: blink, nod, shake, happy, angry)
  gavel_verdict: {
    tracks: {
      lid:   [[0, 'from'], [0.35, 0.50, 'out'], [1.25, 0.50], [1.6, 'base']],
      lidR:  [[0, 'from'], [0.35, 0.50, 'out'], [1.25, 0.50], [1.6, 'base']],
      cut:   [[0, 'from'], [0.35, 1.10, 'out'], [1.25, 1.10], [1.6, 'base']],
      cutR:  [[0, 'from'], [0.35, 1.10, 'out'], [1.25, 1.10], [1.6, 'base']],
      pitch: [[0, 0], [0.3, -9, 'out'], [0.52, 15, 'outBack'], [1.2, 14], [1.6, 0]],
      y:     [[0, 0], [0.3, 0.035, 'out'], [0.52, -0.042, 'out'], [1.2, -0.03], [1.6, 0]],
      sy:    [[0, 0], [0.3, 0.04], [0.52, -0.065, 'out'], [0.75, 0]],
    },
  },
  hydro_charge: {
    tracks: {
      lid:   [[0, 'from'], [0.22, 0.56, 'out'], [1.2, 0.56], [1.55, 'base']],
      lidR:  [[0, 'from'], [0.22, 0.56, 'out'], [1.2, 0.56], [1.55, 'base']],
      cut:   [[0, 'from'], [0.22, 0.95, 'out'], [1.2, 0.95], [1.55, 'base']],
      cutR:  [[0, 'from'], [0.22, 0.95, 'out'], [1.2, 0.95], [1.55, 'base']],
      y:     [[0, 0], [0.38, 0.052, 'out'], [1.15, 0.052], [1.55, 0]],
      sy:    [[0, 0], [0.38, 0.05, 'out'], [1.15, 0.04], [1.55, 0]],
      pitch: [[0, 0], [0.38, -9, 'out'], [1.15, -9], [1.55, 0]],
      yaw:   [[0, 0], [0.3, -11, 'out'], [0.65, 11, 'inOut'], [1.15, 0], [1.55, 0]],
    },
  },
  rain_sigh: {
    tracks: {
      lid:   [[0, 'from'], [0.3, 0.72, 'out'], [1.25, 0.72], [1.65, 'base']],
      lidR:  [[0, 'from'], [0.3, 0.72, 'out'], [1.25, 0.72], [1.65, 'base']],
      cut:   [[0, 'from'], [0.3, -0.92, 'out'], [1.25, -0.92], [1.65, 'base']],
      cutR:  [[0, 'from'], [0.3, -0.92, 'out'], [1.25, -0.92], [1.65, 'base']],
      pitch: [[0, 0], [0.45, 13, 'inOut'], [1.2, 13], [1.65, 0]],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.2, 9], [1.65, 0]],
      y:     [[0, 0], [0.45, -0.035, 'inOut'], [1.2, -0.035], [1.65, 0]],
      sy:    [[0, 0], [0.45, -0.04, 'inOut'], [1.2, -0.04], [1.65, 0]],
    },
  },
  spring_sip: {
    tracks: {
      lid:   [[0, 'from'], [0.22, 0, 'in'], [1.35, 0], [1.7, 'base', 'out']],
      lidR:  [[0, 'from'], [0.22, 0, 'in'], [1.35, 0], [1.7, 'base', 'out']],
      roll:  [[0, 0], [0.45, -11, 'inOut'], [1.0, 7, 'inOut'], [1.7, 0]],
      pitch: [[0, 0], [0.45, -6, 'out'], [0.85, 8, 'inOut'], [1.25, 0], [1.7, 0]],
      yaw:   [[0, 0], [0.45, 8, 'inOut'], [1.2, 8], [1.7, 0]],
    },
  },
  iudex_bow: {
    tracks: {
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.2, 0], [1.55, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.2, 0], [1.55, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.32, -0.55, 'out'], [1.15, -0.55], [1.55, 'base']],
      bendR: [[0.12, 'from'], [0.32, -0.55, 'out'], [1.15, -0.55], [1.55, 'base']],
      pitch: [[0, 0], [0.45, 16, 'out'], [1.1, 16], [1.55, 0, 'inOut']],
      y:     [[0, 0], [0.45, -0.045, 'out'], [1.1, -0.045], [1.55, 0]],
    },
  },
  // Aemeath (5 custom + 5 built-in: blink, nod, shake, happy, angry)
  idol_hop: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.25, 0], [1.45, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.25, 0], [1.45, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 1, 'outBack'], [1.2, 1], [1.45, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 1, 'outBack'], [1.2, 1], [1.45, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.048, 'out'], [0.36, 0], [0.5, 0.048, 'out'], [0.64, 0], [0.78, 0.04, 'out'], [0.92, 0]],
      sy:    [[0.08, -0.05], [0.22, 0.04], [0.36, -0.05], [0.5, 0.04], [0.64, -0.04], [0.78, 0.03], [0.95, 0]],
      roll:  [[0.06, 0], [0.28, 8], [0.64, -8], [1.02, 5], [1.45, 0]],
      pitch: [[0, 0], [0.24, -6], [1.15, -6], [1.45, 0]],
    },
  },
  sync_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.08, 'out'], [1.05, 1.08], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.95, 'outBack'], [1.0, 0.95], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -10, 'outBack'], [1.0, -10], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 9, 'out'], [1.0, 9], [1.3, 0]],
      pitch: [[0, 0], [0.24, -5, 'out'], [1.0, -5], [1.3, 0]],
    },
  },
  ghost_flicker: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0.42], [0.16, 0], [0.24, 0.42], [0.9, 0.42], [1.2, 'base']],
      lidR:  [[0, 'from'], [0.08, 0.42], [0.16, 0], [0.24, 0.42], [0.9, 0.42], [1.2, 'base']],
      yaw:   [[0.06, 0], [0.12, -5], [0.18, 5], [0.24, -4], [0.32, 0]],
      roll:  [[0, 0], [0.24, -6], [0.9, -6], [1.2, 0]],
      sy:    [[0.06, 0], [0.15, -0.04], [0.28, 0.02], [0.42, 0]],
    },
  },
  cosmic_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 1.24, 'outBack'], [1.1, 1.24], [1.4, 'base']],
      lidR:  [[0, 'from'], [0.16, 1.24, 'outBack'], [1.1, 1.24], [1.4, 'base']],
      roll:  [[0, 0], [0.3, 12, 'out'], [1.05, 12], [1.4, 0]],
      pitch: [[0, 0], [0.3, -8, 'out'], [1.05, -8], [1.4, 0]],
      yaw:   [[0, 0], [0.3, 7, 'out'], [1.05, 7], [1.4, 0]],
    },
  },
  // curtain_bow: already defined above (shared with Furina)

  // Shorekeeper (5 custom + 5 built-in: blink, nod, shake, happy, angry)
  butterfly_drift: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.72, 'out'], [1.3, -0.72], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.72, 'out'], [1.3, -0.72], [1.65, 'base', 'in']],
      y:     [[0, 0], [0.42, 0.036, 'out'], [0.92, 0.022, 'inOut'], [1.32, 0.032, 'inOut'], [1.65, 0]],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -8, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.45, -5, 'out'], [1.25, -4], [1.65, 0]],
    },
  },
  piano_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.22, 0, 'in'], [1.45, 0], [1.75, 'base', 'out']],
      lidR:  [[0, 'from'], [0.22, 0, 'in'], [1.45, 0], [1.75, 'base', 'out']],
      bend:  [[0, 'from'], [0.22, 0, 'in'], [1.45, 0], [1.75, 'base']],
      bendR: [[0, 'from'], [0.22, 0, 'in'], [1.45, 0], [1.75, 'base']],
      roll:  [[0, 0], [0.45, -10, 'inOut'], [1.05, 9, 'inOut'], [1.75, 0]],
      yaw:   [[0, 0], [0.45, -5, 'inOut'], [1.05, 5, 'inOut'], [1.75, 0]],
      pitch: [[0, 0], [0.35, 5, 'out'], [1.35, 5], [1.75, 0]],
    },
  },
  stellarealm_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.22, 1.24, 'outBack'], [1.25, 1.24], [1.55, 'base']],
      lidR:  [[0, 'from'], [0.22, 1.24, 'outBack'], [1.25, 1.24], [1.55, 'base']],
      pitch: [[0, 0], [0.4, -10, 'out'], [1.2, -10], [1.55, 0]],
      yaw:   [[0, 0], [0.4, 6, 'out'], [1.2, 6], [1.55, 0]],
      roll:  [[0, 0], [0.4, 7, 'out'], [1.2, 7], [1.55, 0]],
      y:     [[0, 0], [0.4, 0.02, 'out'], [1.2, 0.02], [1.55, 0]],
    },
  },
  tethys_pulse: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.45, 'out'], [0.34, 0, 'in'], [0.48, 0.62, 'out'], [1.2, 0.62], [1.5, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.45, 'out'], [0.34, 0, 'in'], [0.48, 0.62, 'out'], [1.2, 0.62], [1.5, 'base']],
      cut:   [[0, 'from'], [0.48, 0.68, 'out'], [1.2, 0.68], [1.5, 'base']],
      cutR:  [[0, 'from'], [0.48, 0.68, 'out'], [1.2, 0.68], [1.5, 'base']],
      roll:  [[0, 0], [0.32, -5, 'out'], [1.15, -5], [1.5, 0]],
      yaw:   [[0, 0], [0.32, -4, 'out'], [1.15, -4], [1.5, 0]],
      pitch: [[0, 0], [0.32, -3, 'out'], [1.15, -3], [1.5, 0]],
    },
  },
  guardian_bow: {
    tracks: {
      pitch: [[0, 0], [0.42, 15, 'out'], [1.05, 15], [1.5, 0, 'inOut']],
      y:     [[0, 0], [0.42, -0.028, 'out'], [1.05, -0.028], [1.5, 0]],
      lid:   [[0.12, 'from'], [0.28, 0, 'in'], [1.1, 0], [1.45, 'base', 'out']],
      lidR:  [[0.12, 'from'], [0.28, 0, 'in'], [1.1, 0], [1.45, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.32, 0.72, 'out'], [1.1, 0.72], [1.45, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.32, 0.72, 'out'], [1.1, 0.72], [1.45, 'base', 'in']],
    },
  },


  // Kafka
  silk_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  violin_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  boom_glare: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  whisper_lean: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  velvet_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Nanally
  kitty_hop: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  cat_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  purr_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  pounce_focus: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  tail_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },

  // Cinderella
  waltz_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  glass_curtsy: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  crystal_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  mirror_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  radiant_hop: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  // Laevatain
  ember_flare: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  flame_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  cinder_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  hearth_hop: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  ash_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Minato Namikaze
  thunder_flash: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  hokage_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  kunai_lock: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  rasengan_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  leaf_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Itachi Uchiha
  crow_drift: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  sharingan_lock: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  genjutsu_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  anbu_focus: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  uchiha_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Monkey D. Luffy
  gomu_bounce: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  captain_grin: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  gear_stare: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  grandline_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  strawhat_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Roronoa Zoro
  santoryu_stance: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  sake_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  scar_smirk: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  lost_look: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  swordsman_nod: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
  // Satoru Gojo
  limitless_hop: {
    tracks: {
      lid:   [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      lidR:  [[0, 'from'], [0.08, 0, 'in'], [1.15, 0], [1.4, 'base', 'out']],
      bend:  [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      bendR: [[0.06, 'from'], [0.18, 0.96, 'outBack'], [1.1, 0.96], [1.4, 'base', 'in']],
      y:     [[0.08, 0], [0.22, 0.045, 'out'], [0.36, 0], [0.5, 0.045, 'out'], [0.64, 0], [0.85, 0]],
      sy:    [[0.08, -0.04], [0.22, 0.04], [0.36, -0.04], [0.5, 0.04], [0.7, 0]],
      roll:  [[0.06, 0], [0.28, 7], [0.64, -7], [1.0, 4], [1.4, 0]],
      pitch: [[0, 0], [0.24, -5], [1.1, -5], [1.4, 0]],
    },
  },
  infinity_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  hollow_focus: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  six_eyes_scan: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  sensei_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  // Megumi Fushiguro
  shadow_summon: {
    tracks: {
      lid:   [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.16, 0.60, 'out'], [1.15, 0.60], [1.45, 'base']],
      cut:   [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      cutR:  [[0, 'from'], [0.18, 0.70, 'out'], [1.15, 0.70], [1.45, 'base']],
      pitch: [[0, 0], [0.26, -5, 'out'], [1.1, -5], [1.45, 0]],
      yaw:   [[0, 0], [0.26, -7, 'out'], [1.1, -7], [1.45, 0]],
      sy:    [[0, 0], [0.22, -0.03], [1.1, -0.03], [1.45, 0]],
    },
  },
  nue_gaze: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      lidR:  [[0, 'from'], [0.18, 1.22, 'outBack'], [1.15, 1.22], [1.45, 'base']],
      pitch: [[0, 0], [0.35, -8, 'out'], [1.1, -8], [1.45, 0]],
      yaw:   [[0, 0], [0.35, 7, 'out'], [1.1, 7], [1.45, 0]],
      roll:  [[0, 0], [0.35, 6, 'out'], [1.1, 6], [1.45, 0]],
    },
  },
  stoic_sway: {
    tracks: {
      lid:   [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      lidR:  [[0, 'from'], [0.18, 0, 'in'], [1.35, 0], [1.65, 'base', 'out']],
      bend:  [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      bendR: [[0.12, 'from'], [0.28, -0.74, 'out'], [1.3, -0.74], [1.65, 'base', 'in']],
      roll:  [[0, 0], [0.45, 9, 'inOut'], [1.05, -9, 'inOut'], [1.65, 0]],
      yaw:   [[0, 0], [0.45, 6, 'inOut'], [1.05, -6, 'inOut'], [1.65, 0]],
      pitch: [[0, 0], [0.4, 3, 'out'], [1.25, 3], [1.65, 0]],
    },
  },
  hound_wink: {
    tracks: {
      lid:   [[0, 'from'], [0.14, 1.06, 'out'], [1.05, 1.06], [1.3, 'base']],
      lidR:  [[0, 'from'], [0.12, 0, 'in'], [1.05, 0], [1.3, 'base', 'out']],
      bendR: [[0.08, 'from'], [0.2, 0.92, 'outBack'], [1.0, 0.92], [1.3, 'base', 'in']],
      roll:  [[0, 0], [0.24, -9, 'outBack'], [1.0, -9], [1.3, 0]],
      yaw:   [[0, 0], [0.24, 8, 'out'], [1.0, 8], [1.3, 0]],
      pitch: [[0, 0], [0.24, -4, 'out'], [1.0, -4], [1.3, 0]],
    },
  },
  sorcerer_bow: {
    tracks: {
      pitch: [[0, 0], [0.4, 15, 'out'], [1.0, 15], [1.45, 0, 'inOut']],
      y:     [[0, 0], [0.4, -0.026, 'out'], [1.0, -0.026], [1.45, 0]],
      lid:   [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      lidR:  [[0.1, 'from'], [0.26, 0, 'in'], [1.05, 0], [1.4, 'base', 'out']],
      bend:  [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
      bendR: [[0.1, 'from'], [0.3, 0.55, 'out'], [1.05, 0.55], [1.4, 'base', 'in']],
    },
  },
};

export function registerAllV2ExpressionsAndActions() {
  if (typeof window === 'undefined' || !window.BotAvatar) return;
  Object.assign(window.BotAvatar.expressions, V2_EXPRESSIONS);
  Object.assign(window.BotAvatar.clips, V2_CLIPS);
}

registerAllV2ExpressionsAndActions();

export interface ButtonOption<T extends string = string> {
  value: T;
  label: string;
}

export const FURINA_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'archon_wink' as AvatarExpression, label: 'Archon Wink' },
    { value: 'spotlight_shock' as AvatarExpression, label: 'Shock' },
    { value: 'theatrical_smug' as AvatarExpression, label: 'Smug' },
    { value: 'teary_pout' as AvatarExpression, label: 'Teary Pout' },
    { value: 'salon_tea_bliss' as AvatarExpression, label: 'Tea Bliss' },
    { value: 'flustered_pinch' as AvatarExpression, label: 'Flustered' },
    { value: 'courtroom_deadpan' as AvatarExpression, label: 'Deadpan' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'grand_wink' as AvatarAction, label: 'Grand Wink' },
    { value: 'curtain_bow' as AvatarAction, label: 'Curtain Bow' },
    { value: 'dramatic_gasp' as AvatarAction, label: 'Gasp' },
    { value: 'opera_sway' as AvatarAction, label: 'Opera Sway' },
    { value: 'court_objection' as AvatarAction, label: 'Objection!' },
  ],
};

export const NEUVILLETTE_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'iudex_skeptic' as AvatarExpression, label: 'Skeptic' },
    { value: 'sovereign_wrath' as AvatarExpression, label: 'Wrath' },
    { value: 'fontaine_rain' as AvatarExpression, label: 'Rain Sad' },
    { value: 'water_tasting' as AvatarExpression, label: 'Water Calm' },
    { value: 'melusine_fond' as AvatarExpression, label: 'Fond' },
    { value: 'subtle_wink' as AvatarExpression, label: 'Subtle Wink' },
    { value: 'court_surprise' as AvatarExpression, label: 'Surprised' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'gavel_verdict' as AvatarAction, label: 'Verdict' },
    { value: 'hydro_charge' as AvatarAction, label: 'Hydro Charge' },
    { value: 'rain_sigh' as AvatarAction, label: 'Rain Sigh' },
    { value: 'spring_sip' as AvatarAction, label: 'Spring Sip' },
    { value: 'iudex_bow' as AvatarAction, label: 'Iudex Bow' },
  ],
};


export const AEMEATH_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'idol_wink' as AvatarExpression, label: 'Idol Wink' },
    { value: 'starry_eyed' as AvatarExpression, label: 'Starry Eyed' },
    { value: 'digital_sleep' as AvatarExpression, label: 'Digital Sleep' },
    { value: 'bliss_humming' as AvatarExpression, label: 'Bliss Humming' },
    { value: 'teasing_smug' as AvatarExpression, label: 'Teasing Smug' },
    { value: 'poignant_sad' as AvatarExpression, label: 'Poignant Sad' },
    { value: 'glitch_pinch' as AvatarExpression, label: 'Glitch Pinch' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'idol_hop' as AvatarAction, label: 'Idol Hop' },
    { value: 'sync_wink' as AvatarAction, label: 'Sync Wink' },
    { value: 'ghost_flicker' as AvatarAction, label: 'Ghost Flicker' },
    { value: 'cosmic_gaze' as AvatarAction, label: 'Cosmic Gaze' },
    { value: 'curtain_bow' as AvatarAction, label: 'Curtain Bow' },
  ],
};

export const SHOREKEEPER_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'astral_wink' as AvatarExpression, label: 'Astral Wink' },
    { value: 'serene_devotion' as AvatarExpression, label: 'Serene Devotion' },
    { value: 'piano_trance' as AvatarExpression, label: 'Piano Trance' },
    { value: 'starlight_wonder' as AvatarExpression, label: 'Starlight Wonder' },
    { value: 'tethys_calm' as AvatarExpression, label: 'Tethys Calm' },
    { value: 'discernment' as AvatarExpression, label: 'Discernment' },
    { value: 'shore_longing' as AvatarExpression, label: 'Shore Longing' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'butterfly_drift' as AvatarAction, label: 'Butterfly Drift' },
    { value: 'piano_sway' as AvatarAction, label: 'Piano Sway' },
    { value: 'stellarealm_gaze' as AvatarAction, label: 'Stellarealm Gaze' },
    { value: 'tethys_pulse' as AvatarAction, label: 'Tethys Pulse' },
    { value: 'guardian_bow' as AvatarAction, label: 'Guardian Bow' },
  ],
};

export const KAFKA_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'whisper_wink' as AvatarExpression, label: 'Whisper Wink' },
    { value: 'hunter_smirk' as AvatarExpression, label: 'Hunter Smirk' },
    { value: 'velvet_bliss' as AvatarExpression, label: 'Velvet Bliss' },
    { value: 'silk_serene' as AvatarExpression, label: 'Silk Serene' },
    { value: 'web_glare' as AvatarExpression, label: 'Web Glare' },
    { value: 'script_surprise' as AvatarExpression, label: 'Script Surprise' },
    { value: 'lonely_thread' as AvatarExpression, label: 'Lonely Thread' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'silk_wink' as AvatarAction, label: 'Silk Wink' },
    { value: 'violin_sway' as AvatarAction, label: 'Violin Sway' },
    { value: 'boom_glare' as AvatarAction, label: 'Boom Glare' },
    { value: 'whisper_lean' as AvatarAction, label: 'Whisper Lean' },
    { value: 'velvet_bow' as AvatarAction, label: 'Velvet Bow' },
  ],
};

export const NANALLY_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'kitty_wink' as AvatarExpression, label: 'Kitty Wink' },
    { value: 'catnap_bliss' as AvatarExpression, label: 'Catnap Bliss' },
    { value: 'purr_sleep' as AvatarExpression, label: 'Purr Sleep' },
    { value: 'treat_sparkle' as AvatarExpression, label: 'Treat Sparkle' },
    { value: 'cheeky_pounce' as AvatarExpression, label: 'Cheeky Pounce' },
    { value: 'droopy_ears' as AvatarExpression, label: 'Droopy Ears' },
    { value: 'flustered_meow' as AvatarExpression, label: 'Flustered Meow' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'kitty_hop' as AvatarAction, label: 'Kitty Hop' },
    { value: 'cat_wink' as AvatarAction, label: 'Cat Wink' },
    { value: 'purr_sway' as AvatarAction, label: 'Purr Sway' },
    { value: 'pounce_focus' as AvatarAction, label: 'Pounce Focus' },
    { value: 'tail_bow' as AvatarAction, label: 'Tail Bow' },
  ],
};


export const CINDERELLA_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'glass_wink' as AvatarExpression, label: 'Glass Wink' },
    { value: 'crystal_bliss' as AvatarExpression, label: 'Crystal Bliss' },
    { value: 'mirror_trance' as AvatarExpression, label: 'Mirror Trance' },
    { value: 'radiant_awe' as AvatarExpression, label: 'Radiant Awe' },
    { value: 'regal_poise' as AvatarExpression, label: 'Regal Poise' },
    { value: 'shattered_tears' as AvatarExpression, label: 'Shattered Tears' },
    { value: 'slipper_resolve' as AvatarExpression, label: 'Slipper Resolve' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'waltz_sway' as AvatarAction, label: 'Waltz Sway' },
    { value: 'glass_curtsy' as AvatarAction, label: 'Glass Curtsy' },
    { value: 'crystal_wink' as AvatarAction, label: 'Crystal Wink' },
    { value: 'mirror_gaze' as AvatarAction, label: 'Mirror Gaze' },
    { value: 'radiant_hop' as AvatarAction, label: 'Radiant Hop' },
  ],
};

export const LAEVATAIN_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'ember_wink' as AvatarExpression, label: 'Ember Wink' },
    { value: 'flame_smirk' as AvatarExpression, label: 'Flame Smirk' },
    { value: 'cinder_glare' as AvatarExpression, label: 'Cinder Glare' },
    { value: 'hearth_bliss' as AvatarExpression, label: 'Hearth Bliss' },
    { value: 'ash_calm' as AvatarExpression, label: 'Ash Calm' },
    { value: 'blaze_shock' as AvatarExpression, label: 'Blaze Shock' },
    { value: 'smoldering_sad' as AvatarExpression, label: 'Smoldering Sad' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'ember_flare' as AvatarAction, label: 'Ember Flare' },
    { value: 'flame_wink' as AvatarAction, label: 'Flame Wink' },
    { value: 'cinder_sway' as AvatarAction, label: 'Cinder Sway' },
    { value: 'hearth_hop' as AvatarAction, label: 'Hearth Hop' },
    { value: 'ash_bow' as AvatarAction, label: 'Ash Bow' },
  ],
};

export const MINATO_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'flash_wink' as AvatarExpression, label: 'Flash Wink' },
    { value: 'hokage_warmth' as AvatarExpression, label: 'Hokage Warmth' },
    { value: 'kunai_focus' as AvatarExpression, label: 'Kunai Focus' },
    { value: 'sage_calm' as AvatarExpression, label: 'Sage Calm' },
    { value: 'rasengan_awe' as AvatarExpression, label: 'Rasengan Awe' },
    { value: 'gentle_regret' as AvatarExpression, label: 'Gentle Regret' },
    { value: 'sheepish_grin' as AvatarExpression, label: 'Sheepish Grin' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'thunder_flash' as AvatarAction, label: 'Thunder Flash' },
    { value: 'hokage_wink' as AvatarAction, label: 'Hokage Wink' },
    { value: 'kunai_lock' as AvatarAction, label: 'Kunai Lock' },
    { value: 'rasengan_gaze' as AvatarAction, label: 'Rasengan Gaze' },
    { value: 'leaf_bow' as AvatarAction, label: 'Leaf Bow' },
  ],
};

export const ITACHI_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'sharingan_glare' as AvatarExpression, label: 'Sharingan Glare' },
    { value: 'crow_wink' as AvatarExpression, label: 'Crow Wink' },
    { value: 'dango_bliss' as AvatarExpression, label: 'Dango Bliss' },
    { value: 'tsukuyomi_calm' as AvatarExpression, label: 'Tsukuyomi Calm' },
    { value: 'silent_sorrow' as AvatarExpression, label: 'Silent Sorrow' },
    { value: 'anbu_alert' as AvatarExpression, label: 'ANBU Alert' },
    { value: 'forehead_poke' as AvatarExpression, label: 'Forehead Poke' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'crow_drift' as AvatarAction, label: 'Crow Drift' },
    { value: 'sharingan_lock' as AvatarAction, label: 'Sharingan Lock' },
    { value: 'genjutsu_wink' as AvatarAction, label: 'Genjutsu Wink' },
    { value: 'anbu_focus' as AvatarAction, label: 'Anbu Focus' },
    { value: 'uchiha_bow' as AvatarAction, label: 'Uchiha Bow' },
  ],
};

export const LUFFY_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'meat_sparkle' as AvatarExpression, label: 'Meat Sparkle' },
    { value: 'captain_wink' as AvatarExpression, label: 'Captain Wink' },
    { value: 'feast_bliss' as AvatarExpression, label: 'Feast Bliss' },
    { value: 'deck_nap' as AvatarExpression, label: 'Deck Nap' },
    { value: 'gear_glare' as AvatarExpression, label: 'Gear Glare' },
    { value: 'crew_pout' as AvatarExpression, label: 'Crew Pout' },
    { value: 'gomu_pinch' as AvatarExpression, label: 'Gomu Pinch' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'gomu_bounce' as AvatarAction, label: 'Gomu Bounce' },
    { value: 'captain_grin' as AvatarAction, label: 'Captain Grin' },
    { value: 'gear_stare' as AvatarAction, label: 'Gear Stare' },
    { value: 'grandline_gaze' as AvatarAction, label: 'Grandline Gaze' },
    { value: 'strawhat_bow' as AvatarAction, label: 'Strawhat Bow' },
  ],
};

export const ZORO_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'santoryu_glare' as AvatarExpression, label: 'Santoryu Glare' },
    { value: 'scar_wink' as AvatarExpression, label: 'Scar Wink' },
    { value: 'sake_nap' as AvatarExpression, label: 'Sake Nap' },
    { value: 'booze_bliss' as AvatarExpression, label: 'Booze Bliss' },
    { value: 'lost_confusion' as AvatarExpression, label: 'Lost Confusion' },
    { value: 'smug_challenge' as AvatarExpression, label: 'Smug Challenge' },
    { value: 'honor_solemn' as AvatarExpression, label: 'Honor Solemn' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'santoryu_stance' as AvatarAction, label: 'Santoryu Stance' },
    { value: 'sake_sway' as AvatarAction, label: 'Sake Sway' },
    { value: 'scar_smirk' as AvatarAction, label: 'Scar Smirk' },
    { value: 'lost_look' as AvatarAction, label: 'Lost Look' },
    { value: 'swordsman_nod' as AvatarAction, label: 'Swordsman Nod' },
  ],
};

export const GOJO_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'six_eyes_wink' as AvatarExpression, label: 'Six Eyes Wink' },
    { value: 'cocky_smirk' as AvatarExpression, label: 'Cocky Smirk' },
    { value: 'sweet_bliss' as AvatarExpression, label: 'Sweet Bliss' },
    { value: 'limitless_awe' as AvatarExpression, label: 'Limitless Awe' },
    { value: 'hollow_glare' as AvatarExpression, label: 'Hollow Glare' },
    { value: 'blindfold_nap' as AvatarExpression, label: 'Blindfold Nap' },
    { value: 'dramatic_whine' as AvatarExpression, label: 'Dramatic Whine' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'limitless_hop' as AvatarAction, label: 'Limitless Hop' },
    { value: 'infinity_wink' as AvatarAction, label: 'Infinity Wink' },
    { value: 'hollow_focus' as AvatarAction, label: 'Hollow Focus' },
    { value: 'six_eyes_scan' as AvatarAction, label: 'Six Eyes Scan' },
    { value: 'sensei_sway' as AvatarAction, label: 'Sensei Sway' },
  ],
};

export const MEGUMI_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
    { value: 'shadow_glare' as AvatarExpression, label: 'Shadow Glare' },
    { value: 'stoic_wink' as AvatarExpression, label: 'Stoic Wink' },
    { value: 'hound_calm' as AvatarExpression, label: 'Hound Calm' },
    { value: 'zen_rest' as AvatarExpression, label: 'Zen Rest' },
    { value: 'domain_shock' as AvatarExpression, label: 'Domain Shock' },
    { value: 'burden_sad' as AvatarExpression, label: 'Burden Sad' },
    { value: 'deadpan_sigh' as AvatarExpression, label: 'Deadpan Sigh' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
    { value: 'shadow_summon' as AvatarAction, label: 'Shadow Summon' },
    { value: 'nue_gaze' as AvatarAction, label: 'Nue Gaze' },
    { value: 'stoic_sway' as AvatarAction, label: 'Stoic Sway' },
    { value: 'hound_wink' as AvatarAction, label: 'Hound Wink' },
    { value: 'sorcerer_bow' as AvatarAction, label: 'Sorcerer Bow' },
  ],
};

export const DEFAULT_CONTROLS: { expressions: ButtonOption<AvatarExpression>[]; actions: ButtonOption<AvatarAction>[] } = {
  expressions: [
    { value: 'neutral' as AvatarExpression, label: 'Neutral' },
    { value: 'happy' as AvatarExpression, label: 'Happy' },
    { value: 'angry' as AvatarExpression, label: 'Angry' },
  ],
  actions: [
    { value: 'blink' as AvatarAction, label: 'Blink' },
    { value: 'nod' as AvatarAction, label: 'Nod' },
    { value: 'shake' as AvatarAction, label: 'Shake' },
    { value: 'happy' as AvatarAction, label: 'Happy' },
    { value: 'angry' as AvatarAction, label: 'Angry' },
  ],
};

export function getAvatarControls(avatarId: string) {
  if (avatarId === 'furina') return FURINA_CONTROLS;
  if (avatarId === 'neuvillette') return NEUVILLETTE_CONTROLS;
  if (avatarId === 'aemeath') return AEMEATH_CONTROLS;
  if (avatarId === 'shorekeeper') return SHOREKEEPER_CONTROLS;
  if (avatarId === 'kafka') return KAFKA_CONTROLS;
  if (avatarId === 'nanally') return NANALLY_CONTROLS;
  if (avatarId === 'cinderella') return CINDERELLA_CONTROLS;
  if (avatarId === 'laevatain') return LAEVATAIN_CONTROLS;
  if (avatarId === 'minato') return MINATO_CONTROLS;
  if (avatarId === 'itachi') return ITACHI_CONTROLS;
  if (avatarId === 'luffy') return LUFFY_CONTROLS;
  if (avatarId === 'zoro') return ZORO_CONTROLS;
  if (avatarId === 'gojo') return GOJO_CONTROLS;
  if (avatarId === 'megumi') return MEGUMI_CONTROLS;
  return DEFAULT_CONTROLS;
}
