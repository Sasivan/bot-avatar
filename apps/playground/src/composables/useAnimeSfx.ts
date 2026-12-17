import { onBeforeUnmount, ref, watch } from 'vue';

export type AnimeSfxId =
  | 'alert'
  | 'confused'
  | 'sweatdrop'
  | 'annoyed'
  | 'affection'
  | 'hype'
  | 'poke'
  | 'headpat'
  | 'idea'
  | 'shutter';

export const ANIME_SFX_LIST: readonly AnimeSfxId[] = [
  'alert',
  'confused',
  'sweatdrop',
  'annoyed',
  'affection',
  'hype',
  'poke',
  'headpat',
  'idea',
  'shutter',
] as const;

const STORAGE_KEY = 'bot-avatar:sfx-v1';

interface StoredSfxPrefs {
  muted?: boolean;
  volume?: number;
  autoPlay?: boolean;
}

function loadPrefs(): Required<StoredSfxPrefs> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { muted: false, volume: 0.65, autoPlay: true };
    const parsed = JSON.parse(raw) as StoredSfxPrefs;
    return {
      muted: Boolean(parsed.muted),
      volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.65,
      autoPlay: typeof parsed.autoPlay === 'boolean' ? parsed.autoPlay : true,
    };
  } catch {
    return { muted: false, volume: 0.65, autoPlay: true };
  }
}

export function useAnimeSfx() {
  const initial = loadPrefs();
  const muted = ref(initial.muted);
  const volume = ref(initial.volume);
  const autoPlay = ref(initial.autoPlay);

  let audioCtx: AudioContext | null = null;

  watch([muted, volume, autoPlay], () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ muted: muted.value, volume: volume.value, autoPlay: autoPlay.value }),
      );
    } catch {
      /* ignore */
    }
  });

  function ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) {
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => undefined);
    }
    return audioCtx;
  }

  function tone(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    freqStart: number,
    freqEnd: number,
    type: OscillatorType,
    peakGain: number,
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.015, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  function playNoiseClick(ctx: AudioContext, startTime: number, duration: number, peakGain: number, highpassHz = 1600) {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(highpassHz, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startTime);
  }

  function playSfx(id: AnimeSfxId, force = false) {
    if (!force && (muted.value || volume.value <= 0.01)) return;
    if (muted.value && !force) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const v = Math.max(0.05, volume.value) * 0.26;

    switch (id) {
      case 'alert':
        tone(ctx, now, 0.09, 880, 1320, 'triangle', v * 1.1);
        tone(ctx, now + 0.06, 0.16, 1320, 1560, 'sine', v);
        break;
      case 'confused':
        tone(ctx, now, 0.14, 390, 620, 'sine', v * 0.95);
        tone(ctx, now + 0.12, 0.15, 540, 790, 'triangle', v * 0.75);
        break;
      case 'sweatdrop':
        tone(ctx, now, 0.24, 760, 260, 'sine', v * 0.9);
        break;
      case 'annoyed':
        tone(ctx, now, 0.07, 290, 180, 'square', v * 0.45);
        tone(ctx, now + 0.085, 0.08, 320, 195, 'square', v * 0.48);
        break;
      case 'affection':
        tone(ctx, now, 0.18, 659.25, 659.25, 'sine', v * 0.8);
        tone(ctx, now + 0.06, 0.2, 830.61, 830.61, 'sine', v * 0.85);
        tone(ctx, now + 0.12, 0.28, 987.77, 1046.5, 'triangle', v * 0.9);
        break;
      case 'hype':
        tone(ctx, now, 0.1, 784, 784, 'triangle', v * 0.75);
        tone(ctx, now + 0.055, 0.11, 987.77, 987.77, 'triangle', v * 0.8);
        tone(ctx, now + 0.11, 0.12, 1174.66, 1174.66, 'sine', v * 0.85);
        tone(ctx, now + 0.165, 0.22, 1567.98, 1661.22, 'sine', v * 0.95);
        break;
      case 'poke':
        tone(ctx, now, 0.11, 440, 740, 'sine', v);
        tone(ctx, now + 0.04, 0.12, 620, 310, 'triangle', v * 0.65);
        break;
      case 'headpat':
        tone(ctx, now, 0.22, 523.25, 587.33, 'sine', v * 0.8);
        tone(ctx, now + 0.07, 0.26, 783.99, 880, 'sine', v * 0.7);
        break;
      case 'idea':
        tone(ctx, now, 0.42, 1396.91, 1396.91, 'sine', v * 0.95);
        tone(ctx, now, 0.28, 2793.83, 2793.83, 'sine', v * 0.45);
        break;
      case 'shutter':
        playNoiseClick(ctx, now, 0.045, v * 1.4, 2400);
        playNoiseClick(ctx, now + 0.055, 0.055, v * 1.1, 1600);
        tone(ctx, now + 0.01, 0.04, 1800, 950, 'triangle', v * 0.35);
        break;
    }
  }

  onBeforeUnmount(() => {
    if (audioCtx && audioCtx.state !== 'closed') {
      void audioCtx.close().catch(() => undefined);
    }
    audioCtx = null;
  });

  return {
    muted,
    volume,
    autoPlay,
    playSfx,
  };
}
