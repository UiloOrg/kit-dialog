<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UDialog } from '@uilo/kit-dialog';
</script>

<template>
  <div class="gallery-demo">
    <UDialog inline :open="true" label="Dialog preview" size="sm">
      <template #header><span class="gallery-demo__title">Dialog title</span></template>
      <span class="gallery-demo__text">This cannot be undone.</span>
      <template #footer>
        <div class="gallery-demo__actions">
          <UButton size="sm">Cancel</UButton>
          <UButton size="sm" variant="primary">Confirm</UButton>
        </div>
      </template>
    </UDialog>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(200 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  overflow: hidden;
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo::before {
  position: absolute;
  inset: 0;
  content: '';
  background-color: color-mix(in oklch, var(--uilo-color-text-primary) 16%, transparent);
}

.gallery-demo :deep(.u-popup) {
  position: relative;
  z-index: 1;
  width: calc(168 * var(--uilo-unit));
}

.gallery-demo :deep(.u-popup__panel) {
  width: 100%;
  overflow: hidden;
  border-radius: var(--uilo-radius-md);
  box-shadow: var(--uilo-shadow-lg);
}

.gallery-demo :deep(.u-dialog__header) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.gallery-demo :deep(.u-dialog__body) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.gallery-demo :deep(.u-dialog__footer) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.gallery-demo__title {
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.gallery-demo__text {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo__actions {
  display: flex;
  gap: var(--uilo-space-2);
  width: 100%;
  justify-content: flex-end;
}

.gallery-demo__actions :deep(.u-button) {
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}
</style>
