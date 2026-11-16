<script setup lang="ts">
import { UDialog } from '@uilo/kit-dialog';
</script>

<template>
  <UDialog inline :open="false" title="Install app" label="Install app">
    <p class="gallery-note">Install Uilo Launcher into your user directory.</p>
  </UDialog>
</template>

<style scoped>
.gallery-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
