<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <div class="dialog-basic">
    <UButton variant="primary" @click="open = true">Install app</UButton>
    <UDialog v-model:open="open" title="Install app" label="Install app" size="sm">
      <div class="app-card">
        <span class="app-card__mark" aria-hidden="true">UL</span>
        <div class="app-card__info">
          <p class="app-card__name">Uilo Launcher add-on</p>
          <p class="app-card__meta">v0.2.0 · 24.6 MB · Official marketplace</p>
        </div>
      </div>
      <dl class="detail-list">
        <div>
          <dt>Location</dt>
          <dd>Current user directory</dd>
        </div>
        <div>
          <dt>Permissions</dt>
          <dd>Read app list</dd>
        </div>
        <div>
          <dt>Auto update</dt>
          <dd>Stable releases only</dd>
        </div>
      </dl>
      <p class="notice">
        Keep the network connected during install, then launch it from the app list.
      </p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">Cancel</UButton>
        <UButton variant="primary" @click="open = false">Install</UButton>
      </template>
    </UDialog>
  </div>
</template>

<style scoped>
.dialog-basic {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.app-card {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.app-card__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-40);
  height: var(--uilo-size-40);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__info {
  display: grid;
  gap: var(--uilo-space-1);
}

.app-card__name {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__meta {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.detail-list {
  display: grid;
  gap: var(--uilo-space-2);
  margin: 0;
}

.detail-list div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.detail-list dt {
  color: var(--uilo-color-text-muted);
}

.detail-list dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}

.notice {
  margin: 0;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}
</style>
