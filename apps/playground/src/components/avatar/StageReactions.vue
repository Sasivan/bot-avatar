<script setup lang="ts">
import type { ActiveSticker } from '../../lib/reactions';

defineProps<{
  stickers: ActiveSticker[];
}>();
</script>

<template>
  <div class="reactions-overlay" aria-live="polite">
    <!-- 3D Glossy Volumetric Reaction Stickers (1–9) anchored onto avatar head landmarks -->
    <div v-for="s in stickers" :key="s.uid" class="sticker" :class="`st-${s.id}`" aria-hidden="true">
      <!-- 1. Alert (!): Glossy ruby 3D exclamation + energy glints -->
      <svg v-if="s.id === 'alert'" viewBox="0 0 48 56" class="st-svg glow-alert">
        <defs>
          <linearGradient id="st3dAlertBody" x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stop-color="#ffb3c1" />
            <stop offset="32%" stop-color="#fb3b5b" />
            <stop offset="78%" stop-color="#e11d48" />
            <stop offset="100%" stop-color="#881337" />
          </linearGradient>
          <radialGradient id="st3dAlertDot" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#ffe4e6" />
            <stop offset="28%" stop-color="#fb7185" />
            <stop offset="70%" stop-color="#e11d48" />
            <stop offset="100%" stop-color="#881337" />
          </radialGradient>
        </defs>
        <path
          d="M24 5.5c3.7 0 6.2 2.7 5.7 6.4l-2.9 19.6c-.4 2.3-2.1 3.8-4.2 3.8s-3.9-1.5-4.1-3.8L17.6 11.9c-.3-3.7 2.6-6.4 6.4-6.4Z"
          fill="url(#st3dAlertBody)"
          stroke="#9f1239"
          stroke-opacity="0.55"
          stroke-width="1.2"
        />
        <!-- Glossy specular highlight on stem -->
        <path d="M21 11.5c.3-2.2 2-3.2 3.5-2.6" fill="none" stroke="#fff1f2" stroke-width="2.1" stroke-linecap="round" opacity="0.9" />
        <path d="M20.4 16.2l.4 11.2" fill="none" stroke="#ffe4e6" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
        <!-- 3D sphere dot -->
        <circle cx="22.4" cy="45" r="5" fill="url(#st3dAlertDot)" stroke="#9f1239" stroke-opacity="0.55" stroke-width="1.1" />
        <ellipse cx="20.7" cy="43.1" rx="1.6" ry="1.1" transform="rotate(-25 20.7 43.1)" fill="#ffffff" opacity="0.92" />
        <!-- Tiny luminous glints -->
        <path class="fx-twinkle" d="M37 12l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z" fill="#fecdd3" />
        <circle class="fx-twinkle d2" cx="11.5" cy="18" r="1.4" fill="#fda4af" />
      </svg>

      <!-- 2. Confused (?): Volumetric amethyst glass ? + glints -->
      <svg v-else-if="s.id === 'confused'" viewBox="0 0 50 56" class="st-svg glow-confused">
        <defs>
          <linearGradient id="st3dConfBody" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stop-color="#f3e8ff" />
            <stop offset="30%" stop-color="#c084fc" />
            <stop offset="72%" stop-color="#9333ea" />
            <stop offset="100%" stop-color="#4c1d95" />
          </linearGradient>
          <radialGradient id="st3dConfDot" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#faf5ff" />
            <stop offset="30%" stop-color="#d8b4fe" />
            <stop offset="72%" stop-color="#9333ea" />
            <stop offset="100%" stop-color="#4c1d95" />
          </radialGradient>
        </defs>
        <!-- Volumetric outer curve -->
        <path
          d="M15.2 18.2c.8-5.9 5.3-9.8 11.4-9.8 6 0 10 3.7 9.2 9-.7 5.2-5.4 7-8.4 10.3-1.4 1.6-1.9 3.1-2 5.1"
          fill="none"
          stroke="#4c1d95"
          stroke-opacity="0.55"
          stroke-width="10.2"
          stroke-linecap="round"
        />
        <path
          d="M15.2 18.2c.8-5.9 5.3-9.8 11.4-9.8 6 0 10 3.7 9.2 9-.7 5.2-5.4 7-8.4 10.3-1.4 1.6-1.9 3.1-2 5.1"
          fill="none"
          stroke="url(#st3dConfBody)"
          stroke-width="7.8"
          stroke-linecap="round"
        />
        <!-- Glossy acrylic top highlight -->
        <path
          d="M17 15.8c1-3.4 4.2-5.4 8.2-5.4 3.4 0 5.9 1.1 7.2 3"
          fill="none"
          stroke="#ffffff"
          stroke-opacity="0.82"
          stroke-width="2"
          stroke-linecap="round"
        />
        <circle cx="25.3" cy="44.6" r="4.9" fill="url(#st3dConfDot)" stroke="#4c1d95" stroke-opacity="0.55" stroke-width="1.1" />
        <ellipse cx="23.6" cy="42.7" rx="1.6" ry="1.1" transform="rotate(-25 23.6 42.7)" fill="#ffffff" opacity="0.92" />
        <path class="fx-twinkle" d="M40 16l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1Z" fill="#e9d5ff" />
        <circle class="fx-twinkle d2" cx="11" cy="28" r="1.4" fill="#d8b4fe" />
      </svg>

      <!-- 3. Sweatdrop: Translucent 3D crystal water droplet with caustics -->
      <svg v-else-if="s.id === 'sweatdrop'" viewBox="0 0 40 54" class="st-svg glow-sweat">
        <defs>
          <radialGradient id="st3dSweatBody" cx="52%" cy="66%" r="65%" fx="36%" fy="34%">
            <stop offset="0%" stop-color="#e0f7ff" />
            <stop offset="38%" stop-color="#67e8f9" />
            <stop offset="76%" stop-color="#0ea5e9" />
            <stop offset="100%" stop-color="#0369a1" />
          </radialGradient>
          <linearGradient id="st3dSweatCaustic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#a5f3fc" stop-opacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M20 4.5C20 4.5 7.5 21 7.5 31.6a12.5 12.5 0 0 0 25 0C32.5 21 20 4.5 20 4.5Z"
          fill="url(#st3dSweatBody)"
          stroke="#0284c7"
          stroke-opacity="0.6"
          stroke-width="1.3"
        />
        <!-- Translucent inner caustic glow near bottom -->
        <ellipse cx="20.5" cy="36.2" rx="7.6" ry="5" fill="#bae6fd" opacity="0.45" />
        <!-- Glossy glass arc & pin highlight -->
        <path d="M13.5 26.2c-1.1 4.2.3 8.1 3.5 10.2" fill="none" stroke="url(#st3dSweatCaustic)" stroke-width="2.8" stroke-linecap="round" />
        <ellipse cx="14.6" cy="21" rx="1.6" ry="2.4" transform="rotate(14 14.6 21)" fill="#ffffff" opacity="0.92" />
        <path d="M25.4 36.2a7.5 7.5 0 0 0 3-4.6" fill="none" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round" opacity="0.7" />
        <circle class="fx-twinkle" cx="34" cy="39" r="1.4" fill="#bae6fd" />
      </svg>

      <!-- 4. Annoyed (💢): 3D beveled coral-ruby tubes + 4 golden electric anger sparks -->
      <svg v-else-if="s.id === 'annoyed'" viewBox="0 0 54 54" class="st-svg glow-annoyed">
        <defs>
          <linearGradient id="st3dVein" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffa6b8" />
            <stop offset="45%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#9f1239" />
          </linearGradient>
        </defs>
        <!-- Dark ruby bevel base -->
        <path
          d="M21.5 8.5c.7 7.8-4.5 13-12.5 12.5M32.5 8.5c-.7 7.8 4.5 13 12.5 12.5M21.5 45.5c.7-7.8-4.5-13-12.5-12.5M32.5 45.5c-.7-7.8 4.5-13 12.5-12.5"
          fill="none"
          stroke="#881337"
          stroke-opacity="0.75"
          stroke-width="8.2"
          stroke-linecap="round"
        />
        <!-- 3D volumetric coral-red tube body -->
        <path
          d="M21.5 8.5c.7 7.8-4.5 13-12.5 12.5M32.5 8.5c-.7 7.8 4.5 13 12.5 12.5M21.5 45.5c.7-7.8-4.5-13-12.5-12.5M32.5 45.5c-.7-7.8 4.5-13 12.5-12.5"
          fill="none"
          stroke="url(#st3dVein)"
          stroke-width="6"
          stroke-linecap="round"
        />
        <!-- Inner glossy specular arc highlights -->
        <path
          d="M20.3 9.5c.4 5.5-2.8 9.2-9 9.5M33.6 9.5c-.4 5.5 2.8 9.2 9 9.5M20.3 43.2c.3-5.2-2.8-8.8-9-9.1M33.6 43.2c-.3-5.2 2.8-8.8 9-9.1"
          fill="none"
          stroke="#ffe4e6"
          stroke-opacity="0.82"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <!-- 4 Golden anger sparks radiating outward (exact GIF motif) -->
        <g class="fx-anger-sparks">
          <path d="M9.5 9.5l5 5M44.5 9.5l-5 5M9.5 44.5l5-5M44.5 44.5l-5-5" stroke="#fbbf24" stroke-width="2.1" stroke-linecap="round" />
          <circle cx="8" cy="14" r="1.1" fill="#fde047" />
          <circle cx="46" cy="14" r="1.1" fill="#fde047" />
          <circle cx="14" cy="46" r="1.1" fill="#fde047" />
          <circle cx="40" cy="46" r="1.1" fill="#fde047" />
        </g>
      </svg>

      <!-- 5. Affection (💖): Plump 3D glossy hearts + twinkling pink sparkles -->
      <div v-else-if="s.id === 'affection'" class="hearts-cluster">
        <svg viewBox="0 0 36 34" class="heart h1 glow-affection">
          <defs>
            <radialGradient id="st3dHeartMain" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#fff1f2" />
              <stop offset="22%" stop-color="#ff85a9" />
              <stop offset="68%" stop-color="#f43f5e" />
              <stop offset="100%" stop-color="#9f1239" />
            </radialGradient>
          </defs>
          <path
            d="M18 29.5S4 20.6 4 11a7.6 7.6 0 0 1 14-4.2A7.6 7.6 0 0 1 32 11c0 9.6-14 18.5-14 18.5Z"
            fill="url(#st3dHeartMain)"
            stroke="#be123c"
            stroke-opacity="0.55"
            stroke-width="1.2"
          />
          <path d="M8.5 11.4c.2-2.2 2-3.7 4-3.3" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" opacity="0.92" />
          <path d="M27.4 13.5c-.3 3.2-2.9 6.6-6.5 9.6" fill="none" stroke="#fecdd3" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
          <path class="fx-twinkle" d="M29 5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#fecdd3" />
        </svg>
        <svg viewBox="0 0 36 34" class="heart h2 glow-affection">
          <path
            d="M18 29.5S4 20.6 4 11a7.6 7.6 0 0 1 14-4.2A7.6 7.6 0 0 1 32 11c0 9.6-14 18.5-14 18.5Z"
            fill="url(#st3dHeartMain)"
            stroke="#be123c"
            stroke-opacity="0.55"
            stroke-width="1.3"
          />
          <path d="M8.8 11.2c.3-2 2-3.4 3.8-3" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.9" />
        </svg>
        <svg viewBox="0 0 36 34" class="heart h3 glow-affection">
          <path
            d="M18 29.5S4 20.6 4 11a7.6 7.6 0 0 1 14-4.2A7.6 7.6 0 0 1 32 11c0 9.6-14 18.5-14 18.5Z"
            fill="url(#st3dHeartMain)"
            stroke="#be123c"
            stroke-opacity="0.5"
            stroke-width="1.4"
          />
          <circle cx="11" cy="10.2" r="1.7" fill="#ffffff" opacity="0.88" />
        </svg>
      </div>

      <!-- 6. Hype (✨): Faceted 3D gold & lavender 4-point manga stars -->
      <div v-else-if="s.id === 'hype'" class="hype-cluster">
        <!-- Main faceted golden star (top-right) -->
        <svg viewBox="0 0 40 40" class="spark sp1 glow-hype">
          <polygon points="20,2 24.4,15.6 20,20" fill="#fffbeb" />
          <polygon points="20,2 20,20 15.6,15.6" fill="#fef08a" />
          <polygon points="2,20 15.6,15.6 20,20" fill="#fde047" />
          <polygon points="2,20 20,20 15.6,24.4" fill="#f59e0b" />
          <polygon points="38,20 24.4,15.6 20,20" fill="#fde047" />
          <polygon points="38,20 20,20 24.4,24.4" fill="#d97706" />
          <polygon points="20,38 15.6,24.4 20,20" fill="#f59e0b" />
          <polygon points="20,38 20,20 24.4,24.4" fill="#b45309" />
          <path d="M20 5v30M5 20h30" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.9" />
          <circle class="fx-twinkle" cx="8" cy="10" r="1.4" fill="#fef08a" />
          <circle class="fx-twinkle d2" cx="31" cy="9" r="1.2" fill="#fef9c3" />
        </svg>
        <!-- Faceted violet companion star (top-left) -->
        <svg viewBox="0 0 40 40" class="spark sp2 glow-confused">
          <polygon points="20,2 24.4,15.6 20,20" fill="#faf5ff" />
          <polygon points="20,2 20,20 15.6,15.6" fill="#e9d5ff" />
          <polygon points="2,20 15.6,15.6 20,20" fill="#c4b5fd" />
          <polygon points="2,20 20,20 15.6,24.4" fill="#8b5cf6" />
          <polygon points="38,20 24.4,15.6 20,20" fill="#c4b5fd" />
          <polygon points="38,20 20,20 24.4,24.4" fill="#6d28d9" />
          <polygon points="20,38 15.6,24.4 20,20" fill="#8b5cf6" />
          <polygon points="20,38 20,20 24.4,24.4" fill="#5b21b6" />
        </svg>
        <!-- Lower-right & lower-left faceted gold stars -->
        <svg viewBox="0 0 40 40" class="spark sp3 glow-hype">
          <polygon points="20,2 24.4,15.6 20,20" fill="#fffbeb" />
          <polygon points="20,2 20,20 15.6,15.6" fill="#fde047" />
          <polygon points="2,20 15.6,15.6 20,20" fill="#facc15" />
          <polygon points="2,20 20,20 15.6,24.4" fill="#d97706" />
          <polygon points="38,20 24.4,15.6 20,20" fill="#facc15" />
          <polygon points="38,20 20,20 24.4,24.4" fill="#b45309" />
          <polygon points="20,38 15.6,24.4 20,20" fill="#d97706" />
          <polygon points="20,38 20,20 24.4,24.4" fill="#92400e" />
        </svg>
        <svg viewBox="0 0 40 40" class="spark sp4 glow-hype">
          <polygon points="20,2 24.4,15.6 20,20" fill="#fffbeb" />
          <polygon points="20,2 20,20 15.6,15.6" fill="#fef08a" />
          <polygon points="2,20 15.6,15.6 20,20" fill="#fde047" />
          <polygon points="2,20 20,20 15.6,24.4" fill="#f59e0b" />
          <polygon points="38,20 24.4,15.6 20,20" fill="#fde047" />
          <polygon points="38,20 20,20 24.4,24.4" fill="#d97706" />
          <polygon points="20,38 15.6,24.4 20,20" fill="#f59e0b" />
          <polygon points="20,38 20,20 24.4,24.4" fill="#b45309" />
        </svg>
      </div>

      <!-- 7. Sleepy (Zzz): Glossy icy-periwinkle 3D beveled Zzz + dream glints -->
      <div v-else-if="s.id === 'sleepy'" class="zzz-cluster">
        <svg viewBox="0 0 32 32" class="z-glyph z1 glow-sleepy">
          <defs>
            <linearGradient id="st3dZzz" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stop-color="#e0e7ff" />
              <stop offset="45%" stop-color="#818cf8" />
              <stop offset="100%" stop-color="#3730a3" />
            </linearGradient>
          </defs>
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="#312e81" stroke-opacity="0.6" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="url(#st3dZzz)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M7.5 6.8h14" fill="none" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <svg viewBox="0 0 32 32" class="z-glyph z2 glow-sleepy">
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="#312e81" stroke-opacity="0.55" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="url(#st3dZzz)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M7.5 6.8h14" fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <svg viewBox="0 0 32 32" class="z-glyph z3 glow-sleepy">
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="#312e81" stroke-opacity="0.5" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M6.5 7.5h18L6.5 24.5h18" fill="none" stroke="url(#st3dZzz)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M7.5 6.8h14" fill="none" stroke="#ffffff" stroke-opacity="0.9" stroke-width="1.5" stroke-linecap="round" />
          <circle class="fx-twinkle" cx="4" cy="14" r="1.4" fill="#c7d2fe" />
        </svg>
      </div>

      <!-- 8. Vibing (🎵): Luminous indigo-to-cyan/pink neon-glass 3D music notes -->
      <div v-else-if="s.id === 'vibing'" class="notes-cluster">
        <svg viewBox="0 0 40 40" class="note n1 glow-vibing">
          <defs>
            <linearGradient id="st3dNoteA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e0e7ff" />
              <stop offset="38%" stop-color="#818cf8" />
              <stop offset="78%" stop-color="#6366f1" />
              <stop offset="100%" stop-color="#38bdf8" />
            </linearGradient>
            <linearGradient id="st3dNoteB" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fce7f3" />
              <stop offset="45%" stop-color="#f472b6" />
              <stop offset="100%" stop-color="#a855f7" />
            </linearGradient>
          </defs>
          <!-- Deep rim shadow -->
          <path d="M14 27.5V9l16-3.8V23M14 14l16-3.8" fill="none" stroke="#312e81" stroke-opacity="0.55" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Luminous glass stems & beam -->
          <path d="M14 27.5V9l16-3.8V23M14 14l16-3.8" fill="none" stroke="url(#st3dNoteA)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M14.5 9l14.5-3.4" fill="none" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.2" stroke-linecap="round" />
          <!-- 3D glossy note heads -->
          <ellipse cx="10.4" cy="27.8" rx="4.9" ry="3.6" transform="rotate(-16 10.4 27.8)" fill="url(#st3dNoteA)" stroke="#312e81" stroke-opacity="0.5" stroke-width="1" />
          <ellipse cx="8.8" cy="26.6" rx="1.7" ry="1" transform="rotate(-16 8.8 26.6)" fill="#ffffff" opacity="0.88" />
          <ellipse cx="26.2" cy="23.8" rx="4.9" ry="3.6" transform="rotate(-16 26.2 23.8)" fill="url(#st3dNoteA)" stroke="#0e7490" stroke-opacity="0.5" stroke-width="1" />
          <ellipse cx="24.6" cy="22.6" rx="1.7" ry="1" transform="rotate(-16 24.6 22.6)" fill="#ffffff" opacity="0.88" />
        </svg>
        <svg viewBox="0 0 32 32" class="note n2 glow-vibing">
          <path d="M14 22.5V6.5l8.2 2.8" fill="none" stroke="#701a75" stroke-opacity="0.5" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M14 22.5V6.5l8.2 2.8" fill="none" stroke="url(#st3dNoteB)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
          <ellipse cx="10.8" cy="22.8" rx="4.3" ry="3.1" transform="rotate(-16 10.8 22.8)" fill="url(#st3dNoteB)" stroke="#701a75" stroke-opacity="0.5" stroke-width="1" />
          <ellipse cx="9.4" cy="21.7" rx="1.5" ry="0.9" transform="rotate(-16 9.4 21.7)" fill="#ffffff" opacity="0.9" />
        </svg>
      </div>

      <!-- 9. Idea (💡): Radiant 3D amber-gold lightbulb + glowing aura & rays -->
      <div v-else class="idea-wrap">
        <div class="idea-glow" />
        <svg viewBox="0 0 52 56" class="st-svg glow-idea">
          <defs>
            <radialGradient id="st3dBulb" cx="46%" cy="40%" r="58%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="28%" stop-color="#fef08a" />
              <stop offset="68%" stop-color="#fbbf24" />
              <stop offset="100%" stop-color="#d97706" />
            </radialGradient>
            <linearGradient id="st3dBase" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#cbd5e1" />
              <stop offset="50%" stop-color="#64748b" />
              <stop offset="100%" stop-color="#334155" />
            </linearGradient>
          </defs>
          <!-- Golden rays -->
          <g class="fx-idea-rays">
            <path d="M26 3.5v4.6M11 10l3.3 3.3M41 10l-3.3 3.3M5 24h4.8M42.2 24H47" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" />
          </g>
          <!-- 3D glowing bulb -->
          <path
            d="M26 13a10.6 10.6 0 0 0-6.2 19.2c1.1.9 1.8 2.1 1.8 3.6v1.4h8.8v-1.4c0-1.5.7-2.7 1.8-3.6A10.6 10.6 0 0 0 26 13Z"
            fill="url(#st3dBulb)"
            stroke="#b45309"
            stroke-opacity="0.55"
            stroke-width="1.2"
          />
          <!-- Bright inner filament & glossy reflection -->
          <path d="M23 27.5c.6-2.5 1.8-3.8 3-3.8s2.4 1.3 3 3.8" fill="none" stroke="#fffbeb" stroke-width="1.6" stroke-linecap="round" opacity="0.9" />
          <path d="M21.4 17.5c-2.2 1.6-3 4.2-2.2 6.8" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" opacity="0.9" />
          <!-- Metallic 3D screw base -->
          <rect x="21" y="38.2" width="10" height="3" rx="1.5" fill="url(#st3dBase)" />
          <rect x="22.4" y="42.2" width="7.2" height="2.8" rx="1.4" fill="url(#st3dBase)" />
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reactions-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

/* --- 3D Luminous Stickers (1–9): proportional & anchored on head landmarks --- */
.sticker {
  position: absolute;
  pointer-events: none;
}

.st-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

/* Colored ambient outer glows matching each 3D icon */
.glow-alert { filter: drop-shadow(0 0 8px rgba(244, 63, 94, 0.45)) drop-shadow(0 3px 5px rgba(15, 14, 28, 0.26)); }
.glow-confused { filter: drop-shadow(0 0 8px rgba(168, 85, 247, 0.45)) drop-shadow(0 3px 5px rgba(15, 14, 28, 0.26)); }
.glow-sweat { filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.45)) drop-shadow(0 3px 5px rgba(15, 14, 28, 0.22)); }
.glow-annoyed { filter: drop-shadow(0 0 8px rgba(244, 63, 94, 0.48)) drop-shadow(0 2px 5px rgba(15, 14, 28, 0.3)); }
.glow-affection { filter: drop-shadow(0 0 7px rgba(244, 63, 94, 0.42)) drop-shadow(0 2px 5px rgba(15, 14, 28, 0.22)); }
.glow-hype { filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.48)) drop-shadow(0 2px 5px rgba(15, 14, 28, 0.22)); }
.glow-sleepy { filter: drop-shadow(0 0 8px rgba(129, 140, 248, 0.45)) drop-shadow(0 2px 5px rgba(15, 14, 28, 0.24)); }
.glow-vibing { filter: drop-shadow(0 0 8px rgba(129, 140, 248, 0.45)) drop-shadow(0 2px 5px rgba(15, 14, 28, 0.22)); }
.glow-idea { filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.55)) drop-shadow(0 3px 6px rgba(15, 14, 28, 0.22)); }

/* Internal GIF-like micro animations */
.fx-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: fxTwinkle 0.85s ease-in-out infinite alternate;
}
.fx-twinkle.d2 {
  animation-delay: 0.35s;
}
.fx-anger-sparks {
  transform-box: fill-box;
  transform-origin: center;
  animation: fxSparkPulse 0.42s ease-in-out infinite alternate;
}
.fx-idea-rays {
  transform-box: fill-box;
  transform-origin: 50% 62%;
  animation: fxRayPulse 0.7s ease-in-out infinite alternate;
}

@keyframes fxTwinkle {
  0% { opacity: 0.35; transform: scale(0.75); }
  100% { opacity: 1; transform: scale(1.22); }
}
@keyframes fxSparkPulse {
  0% { opacity: 0.65; transform: scale(0.92); }
  100% { opacity: 1; transform: scale(1.08); }
}
@keyframes fxRayPulse {
  0% { opacity: 0.7; transform: scale(0.94); }
  100% { opacity: 1; transform: scale(1.07); }
}

/* 1. Alert (!) */
.st-alert {
  top: 5%;
  right: 7%;
  width: clamp(16px, 17%, 46px);
  aspect-ratio: 48 / 56;
  transform-origin: 35% 85%;
  animation: stickerAlert 2.05s cubic-bezier(0.2, 1.3, 0.3, 1) forwards;
}

@keyframes stickerAlert {
  0% { opacity: 0; transform: scale(0.2) rotate(-12deg) translate(-12%, 14%); }
  12% { opacity: 1; transform: scale(1.22) rotate(11deg) translate(0, 0); }
  22% { transform: scale(0.94) rotate(4deg); }
  32% { transform: scale(1.06) rotate(8deg); }
  42% { transform: scale(1) rotate(7deg); }
  80% { opacity: 1; transform: scale(1) rotate(7deg); }
  100% { opacity: 0; transform: scale(0.84) rotate(10deg) translateY(-10%); }
}

/* 2. Confused (?) */
.st-confused {
  top: 3%;
  right: 8%;
  width: clamp(16px, 17%, 46px);
  aspect-ratio: 50 / 56;
  transform-origin: 30% 90%;
  animation: stickerConfused 2.25s ease-out forwards;
}

@keyframes stickerConfused {
  0% { opacity: 0; transform: scale(0.25) rotate(-18deg) translateY(14%); }
  18% { opacity: 1; transform: scale(1.16) rotate(14deg) translateY(-4%); }
  36% { transform: scale(0.96) rotate(6deg); }
  58% { transform: scale(1.03) rotate(14deg) translateY(-4%); }
  80% { opacity: 1; transform: scale(1) rotate(9deg); }
  100% { opacity: 0; transform: scale(0.86) rotate(14deg) translateY(-12%); }
}

/* 3. Sweatdrop */
.st-sweatdrop {
  top: 26%;
  right: 15%;
  width: clamp(13px, 13.5%, 36px);
  aspect-ratio: 40 / 54;
  animation: stickerSweat 2.25s ease-in-out forwards;
}

@keyframes stickerSweat {
  0% { opacity: 0; transform: scale(0.35) translateY(-14%); }
  15% { opacity: 1; transform: scale(1.05) translateY(0); }
  80% { opacity: 0.96; transform: scale(1) translateY(42%); }
  100% { opacity: 0; transform: scale(0.9) translateY(58%); }
}

/* 4. Annoyed (💢) */
.st-annoyed {
  top: 17%;
  left: 17%;
  width: clamp(16px, 17%, 46px);
  aspect-ratio: 1;
  animation: stickerAnnoyed 2.0s ease-out forwards;
}

@keyframes stickerAnnoyed {
  0% { opacity: 0; transform: scale(0.2) rotate(-10deg); }
  12% { opacity: 1; transform: scale(1.24) rotate(-6deg); }
  22% { transform: scale(0.92) rotate(-4deg); }
  34% { transform: scale(1.26) rotate(-8deg); }
  46% { transform: scale(1) rotate(-6deg); }
  80% { opacity: 1; transform: scale(1) rotate(-6deg); }
  100% { opacity: 0; transform: scale(0.76) rotate(-6deg); }
}

/* 5. Affection (💖) */
.st-affection {
  top: 8%;
  right: 2%;
  width: clamp(28px, 30%, 82px);
  aspect-ratio: 1;
}
.hearts-cluster { position: relative; width: 100%; height: 100%; }
.heart { position: absolute; overflow: visible; }
.heart.h1 { left: 10%; bottom: 10%; width: 44%; animation: floatHeart 2.15s ease-out forwards; }
.heart.h2 { right: 6%; bottom: 26%; width: 32%; animation: floatHeart 2.15s 0.14s ease-out both; }
.heart.h3 { left: 40%; bottom: 2%; width: 25%; animation: floatHeart 2.15s 0.26s ease-out both; }

@keyframes floatHeart {
  0% { opacity: 0; transform: scale(0.3) translateY(25%); }
  20% { opacity: 1; transform: scale(1.12) translateY(-10%); }
  80% { opacity: 0.94; transform: scale(1) translateY(-58%) rotate(-6deg); }
  100% { opacity: 0; transform: scale(0.8) translateY(-82%) rotate(6deg); }
}

/* 6. Hype (✨) */
.st-hype {
  inset: -4%;
}
.hype-cluster { position: relative; width: 100%; height: 100%; }
.spark { position: absolute; overflow: visible; }
.spark.sp1 { top: 6%; right: 8%; width: clamp(15px, 15%, 38px); animation: hypePop 2.05s ease-out forwards; }
.spark.sp2 { top: 14%; left: 6%; width: clamp(12px, 12.5%, 32px); animation: hypePop 2.05s 0.1s ease-out both; }
.spark.sp3 { bottom: 24%; right: 3%; width: clamp(11px, 11%, 28px); animation: hypePop 2.05s 0.2s ease-out both; }
.spark.sp4 { bottom: 30%; left: 4%; width: clamp(10px, 9.5%, 24px); animation: hypePop 2.05s 0.28s ease-out both; }

@keyframes hypePop {
  0% { opacity: 0; transform: scale(0) rotate(-45deg); }
  22% { opacity: 1; transform: scale(1.18) rotate(20deg); }
  46% { transform: scale(0.92) rotate(40deg); }
  72% { opacity: 1; transform: scale(1.08) rotate(68deg); }
  100% { opacity: 0; transform: scale(0.25) rotate(110deg); }
}

/* 7. Sleepy (Zzz) */
.st-sleepy {
  top: 4%;
  right: 4%;
  width: clamp(26px, 28%, 74px);
  aspect-ratio: 1;
}
.zzz-cluster { position: relative; width: 100%; height: 100%; }
.z-glyph { position: absolute; overflow: visible; }
.z-glyph.z1 { left: 8%; bottom: 12%; width: 28%; animation: zzzDrift 2.5s ease-out forwards; }
.z-glyph.z2 { left: 34%; bottom: 34%; width: 34%; animation: zzzDrift 2.5s 0.18s ease-out both; }
.z-glyph.z3 { left: 62%; bottom: 56%; width: 40%; animation: zzzDrift 2.5s 0.36s ease-out both; }

@keyframes zzzDrift {
  0% { opacity: 0; transform: translate(0, 18%) scale(0.55) rotate(-8deg); }
  22% { opacity: 1; transform: translate(8%, 0) scale(1) rotate(-4deg); }
  80% { opacity: 0.92; transform: translate(28%, -42%) scale(1.08) rotate(6deg); }
  100% { opacity: 0; transform: translate(40%, -64%) scale(0.94) rotate(10deg); }
}

/* 8. Vibing (🎵) */
.st-vibing {
  top: 12%;
  left: -4%;
  right: -4%;
  height: clamp(26px, 28%, 76px);
}
.notes-cluster { position: relative; width: 100%; height: 100%; }
.note { position: absolute; overflow: visible; }
.note.n1 { right: 2%; top: 0; width: clamp(16px, 16.5%, 42px); animation: vibeBob 2.4s ease-in-out forwards; }
.note.n2 { left: 3%; top: 18%; width: clamp(13px, 13.5%, 34px); animation: vibeBob 2.4s 0.2s ease-in-out both; }

@keyframes vibeBob {
  0% { opacity: 0; transform: scale(0.4) translateY(20%); }
  16% { opacity: 1; transform: scale(1) translateY(0) rotate(-8deg); }
  34% { transform: translate(8%, -14%) rotate(8deg); }
  52% { transform: translate(-8%, -4%) rotate(-8deg); }
  70% { opacity: 1; transform: translate(8%, -18%) rotate(6deg); }
  100% { opacity: 0; transform: translate(0, -34%) scale(0.84); }
}

/* 9. Idea (💡) */
.st-idea {
  top: -7%;
  left: 50%;
  width: clamp(20px, 21%, 54px);
  aspect-ratio: 52 / 56;
  translate: -50% 0;
  transform-origin: 50% 90%;
  animation: ideaPop 2.15s ease-out forwards;
}
.idea-wrap { position: relative; width: 100%; height: 100%; }
.idea-glow {
  position: absolute;
  inset: -30%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(253, 224, 71, 0.72), rgba(251, 191, 36, 0.22) 45%, transparent 72%);
  animation: ideaFlash 0.65s ease-out;
}

@keyframes ideaPop {
  0% { opacity: 0; transform: scale(0.2) translateY(20%); }
  18% { opacity: 1; transform: scale(1.22) translateY(-6%); }
  30% { transform: scale(1) translateY(0); }
  80% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.88) translateY(-10%); }
}

@keyframes ideaFlash {
  0% { opacity: 0; transform: scale(0.4); }
  35% { opacity: 1; transform: scale(1.3); }
  100% { opacity: 0.45; transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .sticker,
  .heart,
  .spark,
  .z-glyph,
  .note,
  .idea-glow,
  .style-shout,
  .fx-twinkle,
  .fx-anger-sparks,
  .fx-idea-rays {
    animation-duration: 0.01ms !important;
  }
}
</style>
