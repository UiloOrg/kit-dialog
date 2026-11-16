<script setup lang="ts">
import { UDialog } from '@uilo/kit-dialog';
</script>

<template>
  <UDialog inline :open="false" title="安装应用" label="安装应用">
    <p class="gallery-note">将 Uilo Launcher 安装到当前用户目录。</p>
  </UDialog>
</template>

<style scoped>
.gallery-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
