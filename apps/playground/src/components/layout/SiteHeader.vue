<script setup lang="ts">
import SiteLogo from './SiteLogo.vue';
import ThemeToggle from './ThemeToggle.vue';
import LangSwitch from './LangSwitch.vue';
</script>

<template>
  <header class="header">
    <div class="inner">
      <SiteLogo />
      <div class="tools">
        <LangSwitch />
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky; top: 0; z-index: 50; height: var(--header-h);
  background: var(--header-bg); backdrop-filter: saturate(1.6) blur(14px); -webkit-backdrop-filter: saturate(1.6) blur(14px);
  border-bottom: 1px solid var(--border);
}
.inner { height: 100%; max-width: var(--page-w); margin: 0 auto; padding: 0 var(--gutter); display: flex; align-items: center; gap: 28px; }
.tools { margin-left: auto; display: flex; align-items: center; gap: 4px; }
@media (max-width: 440px) {
  .tools :deep(.lang span) { display: none; }
  .tools :deep(.lang) { width: 36px; padding: 0; justify-content: center; }
}
</style>
