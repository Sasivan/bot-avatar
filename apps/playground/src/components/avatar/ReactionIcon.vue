<script setup lang="ts">
import type { ReactionStickerId } from '../../lib/reactions';

withDefaults(
  defineProps<{
    id: ReactionStickerId;
    size?: number;
  }>(),
  { size: 22 },
);
</script>

<template>
  <svg
    class="rx-icon"
    :class="`rx-${id}`"
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    aria-hidden="true"
    fill="none"
  >
    <!-- 1. Alert (!): 3D ruby capsule + sphere -->
    <template v-if="id === 'alert'">
      <defs>
        <linearGradient id="rx3dAlertBody" x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#ffb3c1" />
          <stop offset="35%" stop-color="#fb3b5b" />
          <stop offset="80%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#881337" />
        </linearGradient>
        <radialGradient id="rx3dAlertDot" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#ffe4e6" />
          <stop offset="35%" stop-color="#fb7185" />
          <stop offset="80%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#881337" />
        </radialGradient>
      </defs>
      <path
        d="M16 4c2.4 0 4 1.7 3.7 4.2l-1.9 12c-.2 1.5-1.3 2.5-2.7 2.5s-2.5-1-2.6-2.5l-.6-12C11.7 5.7 13.6 4 16 4Z"
        fill="url(#rx3dAlertBody)"
      />
      <path d="M14.1 7.6c.2-1.2 1.2-1.8 2.1-1.4" stroke="#fff1f2" stroke-width="1.4" stroke-linecap="round" opacity="0.9" />
      <circle cx="15" cy="26.5" r="3.1" fill="url(#rx3dAlertDot)" />
      <ellipse cx="14" cy="25.4" rx="1" ry="0.7" transform="rotate(-25 14 25.4)" fill="#ffffff" opacity="0.92" />
    </template>

    <!-- 2. Confused (?): 3D amethyst glass ? -->
    <template v-else-if="id === 'confused'">
      <defs>
        <linearGradient id="rx3dConfBody" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#f3e8ff" />
          <stop offset="32%" stop-color="#c084fc" />
          <stop offset="76%" stop-color="#9333ea" />
          <stop offset="100%" stop-color="#4c1d95" />
        </linearGradient>
        <radialGradient id="rx3dConfDot" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#faf5ff" />
          <stop offset="35%" stop-color="#d8b4fe" />
          <stop offset="80%" stop-color="#9333ea" />
          <stop offset="100%" stop-color="#4c1d95" />
        </radialGradient>
      </defs>
      <path
        d="M10.2 11.2c.5-3.8 3.4-6.2 7.3-6.2 3.8 0 6.4 2.3 5.9 5.7-.4 3.3-3.4 4.5-5.3 6.5-.9 1-1.2 2-1.3 3.3"
        stroke="#4c1d95"
        stroke-opacity="0.5"
        stroke-width="6.2"
        stroke-linecap="round"
      />
      <path
        d="M10.2 11.2c.5-3.8 3.4-6.2 7.3-6.2 3.8 0 6.4 2.3 5.9 5.7-.4 3.3-3.4 4.5-5.3 6.5-.9 1-1.2 2-1.3 3.3"
        stroke="url(#rx3dConfBody)"
        stroke-width="4.6"
        stroke-linecap="round"
      />
      <path d="M11.6 9.5c.7-2 2.7-3.2 5.2-3.2 2 0 3.5.6 4.3 1.7" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.3" stroke-linecap="round" />
      <circle cx="16.6" cy="26.2" r="3" fill="url(#rx3dConfDot)" />
      <ellipse cx="15.6" cy="25.1" rx="1" ry="0.7" transform="rotate(-25 15.6 25.1)" fill="#ffffff" opacity="0.92" />
    </template>

    <!-- 3. Sweatdrop: 3D crystal water droplet -->
    <template v-else-if="id === 'sweatdrop'">
      <defs>
        <radialGradient id="rx3dSweatBody" cx="52%" cy="66%" r="65%" fx="36%" fy="34%">
          <stop offset="0%" stop-color="#e0f7ff" />
          <stop offset="40%" stop-color="#67e8f9" />
          <stop offset="78%" stop-color="#0ea5e9" />
          <stop offset="100%" stop-color="#0369a1" />
        </radialGradient>
      </defs>
      <path
        d="M16 3.8C16 3.8 8.2 14 8.2 20.5a7.8 7.8 0 0 0 15.6 0C23.8 14 16 3.8 16 3.8Z"
        fill="url(#rx3dSweatBody)"
        stroke="#0284c7"
        stroke-opacity="0.5"
        stroke-width="1"
      />
      <ellipse cx="16.3" cy="23.2" rx="4.6" ry="3" fill="#bae6fd" opacity="0.45" />
      <path d="M11.8 17.2c-.7 2.6.2 5 2.2 6.2" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.92" />
      <ellipse cx="12.6" cy="14" rx="1" ry="1.5" transform="rotate(14 12.6 14)" fill="#ffffff" opacity="0.9" />
    </template>

    <!-- 4. Annoyed (💢): 3D beveled coral-ruby vein + 4 gold sparks -->
    <template v-else-if="id === 'annoyed'">
      <defs>
        <linearGradient id="rx3dVein" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffa6b8" />
          <stop offset="45%" stop-color="#f43f5e" />
          <stop offset="100%" stop-color="#9f1239" />
        </linearGradient>
      </defs>
      <path
        d="M13 5.2c.4 4.7-2.8 7.8-7.6 7.5M19 5.2c-.4 4.7 2.8 7.8 7.6 7.5M13 26.8c.4-4.7-2.8-7.8-7.6-7.5M19 26.8c-.4-4.7 2.8-7.8 7.6-7.5"
        stroke="#881337"
        stroke-opacity="0.7"
        stroke-width="4.9"
        stroke-linecap="round"
      />
      <path
        d="M13 5.2c.4 4.7-2.8 7.8-7.6 7.5M19 5.2c-.4 4.7 2.8 7.8 7.6 7.5M13 26.8c.4-4.7-2.8-7.8-7.6-7.5M19 26.8c-.4-4.7 2.8-7.8 7.6-7.5"
        stroke="url(#rx3dVein)"
        stroke-width="3.6"
        stroke-linecap="round"
      />
      <path
        d="M12.3 5.8c.2 3.3-1.7 5.5-5.4 5.7M19.7 5.8c-.2 3.3 1.7 5.5 5.4 5.7M12.3 25.4c.2-3.1-1.7-5.3-5.4-5.5M19.7 25.4c-.2-3.1 1.7-5.3 5.4-5.5"
        stroke="#ffe4e6"
        stroke-opacity="0.82"
        stroke-width="1"
        stroke-linecap="round"
      />
      <path d="M5.6 5.6l3 3M26.4 5.6l-3 3M5.6 26.4l3-3M26.4 26.4l-3-3" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round" />
    </template>

    <!-- 5. Affection (💖): Plump 3D glossy hearts + pink sparkles -->
    <template v-else-if="id === 'affection'">
      <defs>
        <radialGradient id="rx3dHeart" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#fff1f2" />
          <stop offset="22%" stop-color="#ff85a9" />
          <stop offset="68%" stop-color="#f43f5e" />
          <stop offset="100%" stop-color="#9f1239" />
        </radialGradient>
      </defs>
      <path
        d="M13.6 26.2S4.8 20.6 4.8 14.3a4.9 4.9 0 0 1 8.8-3 4.9 4.9 0 0 1 8.8 3c0 6.3-8.8 11.9-8.8 11.9Z"
        fill="url(#rx3dHeart)"
      />
      <path d="M7.6 14.4c.2-1.4 1.3-2.3 2.5-2" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.92" />
      <path
        d="M23.5 14.8s-4.2-2.6-4.2-5.6a2.4 2.4 0 0 1 4.2-1.5 2.4 2.4 0 0 1 4.2 1.5c0 3-4.2 5.6-4.2 5.6Z"
        fill="url(#rx3dHeart)"
      />
      <circle cx="21.4" cy="9" r="0.8" fill="#ffffff" opacity="0.88" />
      <path d="M18.6 5.2l.6 1.3 1.3.6-1.3.6-.6 1.3-.6-1.3-1.3-.6 1.3-.6Z" fill="#fecdd3" />
    </template>

    <!-- 6. Hype (✨): Faceted 3D gold & lavender 4-point stars -->
    <template v-else-if="id === 'hype'">
      <polygon points="13.5,3.5 16.4,11.6 13.5,14.5" fill="#fffbeb" />
      <polygon points="13.5,3.5 13.5,14.5 10.6,11.6" fill="#fef08a" />
      <polygon points="2.5,14.5 10.6,11.6 13.5,14.5" fill="#fde047" />
      <polygon points="2.5,14.5 13.5,14.5 10.6,17.4" fill="#f59e0b" />
      <polygon points="24.5,14.5 16.4,11.6 13.5,14.5" fill="#fde047" />
      <polygon points="24.5,14.5 13.5,14.5 16.4,17.4" fill="#d97706" />
      <polygon points="13.5,25.5 10.6,17.4 13.5,14.5" fill="#f59e0b" />
      <polygon points="13.5,25.5 13.5,14.5 16.4,17.4" fill="#b45309" />
      <path d="M13.5 5.5v18M4.5 14.5h18" stroke="#ffffff" stroke-opacity="0.6" stroke-width="0.7" />
      <!-- Faceted lavender companion star -->
      <polygon points="24.5,18.2 25.9,22.2 24.5,23.6" fill="#faf5ff" />
      <polygon points="24.5,18.2 24.5,23.6 23.1,22.2" fill="#e9d5ff" />
      <polygon points="19.1,23.6 23.1,22.2 24.5,23.6" fill="#c4b5fd" />
      <polygon points="19.1,23.6 24.5,23.6 23.1,25" fill="#8b5cf6" />
      <polygon points="29.9,23.6 25.9,22.2 24.5,23.6" fill="#c4b5fd" />
      <polygon points="29.9,23.6 24.5,23.6 25.9,25" fill="#6d28d9" />
      <polygon points="24.5,29 23.1,25 24.5,23.6" fill="#8b5cf6" />
      <polygon points="24.5,29 24.5,23.6 25.9,25" fill="#5b21b6" />
    </template>

    <!-- 7. Sleepy (Zzz): 3D glossy icy-periwinkle glyphs -->
    <template v-else-if="id === 'sleepy'">
      <defs>
        <linearGradient id="rx3dZzz" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stop-color="#e0e7ff" />
          <stop offset="45%" stop-color="#818cf8" />
          <stop offset="100%" stop-color="#3730a3" />
        </linearGradient>
      </defs>
      <path d="M5 18h7l-7 8h7" stroke="#312e81" stroke-opacity="0.55" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M5 18h7l-7 8h7" stroke="url(#rx3dZzz)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M13 11.8h6l-6 6.8h6" stroke="#312e81" stroke-opacity="0.55" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M13 11.8h6l-6 6.8h6" stroke="url(#rx3dZzz)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M20.5 6h5l-5 5.4h5" stroke="#312e81" stroke-opacity="0.5" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M20.5 6h5l-5 5.4h5" stroke="url(#rx3dZzz)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="8" cy="10" r="0.9" fill="#c7d2fe" />
    </template>

    <!-- 8. Vibing (🎵): 3D neon-glass indigo/cyan music note -->
    <template v-else-if="id === 'vibing'">
      <defs>
        <linearGradient id="rx3dNote" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0e7ff" />
          <stop offset="38%" stop-color="#818cf8" />
          <stop offset="78%" stop-color="#6366f1" />
          <stop offset="100%" stop-color="#38bdf8" />
        </linearGradient>
      </defs>
      <path d="M12.2 22.8V8.2l12.6-2.8v14.2M12.2 12.2l12.6-2.8" stroke="#312e81" stroke-opacity="0.5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12.2 22.8V8.2l12.6-2.8v14.2M12.2 12.2l12.6-2.8" stroke="url(#rx3dNote)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12.8 8.2l11.2-2.5" stroke="#ffffff" stroke-opacity="0.8" stroke-width="0.9" stroke-linecap="round" />
      <ellipse cx="9.4" cy="23.2" rx="3.7" ry="2.7" transform="rotate(-16 9.4 23.2)" fill="url(#rx3dNote)" />
      <ellipse cx="8.3" cy="22.3" rx="1.2" ry="0.7" transform="rotate(-16 8.3 22.3)" fill="#ffffff" opacity="0.88" />
      <ellipse cx="22" cy="20.2" rx="3.7" ry="2.7" transform="rotate(-16 22 20.2)" fill="url(#rx3dNote)" />
      <ellipse cx="20.9" cy="19.3" rx="1.2" ry="0.7" transform="rotate(-16 20.9 19.3)" fill="#ffffff" opacity="0.88" />
    </template>

    <!-- 9. Idea (💡): Radiant 3D amber-gold lightbulb -->
    <template v-else>
      <defs>
        <radialGradient id="rx3dBulb" cx="46%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="30%" stop-color="#fef08a" />
          <stop offset="70%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#d97706" />
        </radialGradient>
      </defs>
      <path d="M16 2.5v2.4M6.8 6.8l1.8 1.8M25.2 6.8l-1.8 1.8M3.8 14.5h2.5M25.7 14.5h2.5" stroke="#fde047" stroke-width="1.9" stroke-linecap="round" />
      <path
        d="M16 7.5a6.6 6.6 0 0 0-3.9 12c.7.5 1.2 1.3 1.2 2.2v.9h5.4v-.9c0-.9.5-1.7 1.2-2.2A6.6 6.6 0 0 0 16 7.5Z"
        fill="url(#rx3dBulb)"
      />
      <path d="M13.2 10.6c-1.3 1-1.8 2.6-1.3 4.2" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.9" />
      <rect x="13" y="23.8" width="6" height="2" rx="1" fill="#64748b" />
      <rect x="14" y="26.5" width="4" height="1.8" rx="0.9" fill="#475569" />
    </template>
  </svg>
</template>

<style scoped>
.rx-icon {
  display: block;
  flex: none;
  overflow: visible;
}
.rx-alert { filter: drop-shadow(0 0 4px rgba(244, 63, 94, 0.4)); }
.rx-confused { filter: drop-shadow(0 0 4px rgba(168, 85, 247, 0.4)); }
.rx-sweatdrop { filter: drop-shadow(0 0 4px rgba(56, 189, 248, 0.4)); }
.rx-annoyed { filter: drop-shadow(0 0 4px rgba(244, 63, 94, 0.42)); }
.rx-affection { filter: drop-shadow(0 0 4px rgba(244, 63, 94, 0.4)); }
.rx-hype { filter: drop-shadow(0 0 4px rgba(251, 191, 36, 0.45)); }
.rx-sleepy { filter: drop-shadow(0 0 4px rgba(129, 140, 248, 0.4)); }
.rx-vibing { filter: drop-shadow(0 0 4px rgba(129, 140, 248, 0.42)); }
.rx-idea { filter: drop-shadow(0 0 5px rgba(251, 191, 36, 0.5)); }
</style>
