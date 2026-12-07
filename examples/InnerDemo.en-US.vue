<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const open = ref(false);
const dialog = ref<DialogExpose | null>(null);
const lastEvent = ref('');
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Wide dialog and inner events</h3>
      <UButton variant="primary" @click="open = true">Open wide dialog</UButton>
      <UDialog
        ref="dialog"
        v-model:open="open"
        title="Project settings"
        label="Project settings"
        :sub-components="{
          popup: {
            props: { width: 640 },
            events: {
              opened: () => (lastEvent = 'opened'),
              closed: () => (lastEvent = 'closed'),
            },
          },
        }"
      >
        <dl class="settings-grid">
          <div>
            <dt>Project</dt>
            <dd>uilo-stack</dd>
          </div>
          <div>
            <dt>Visibility</dt>
            <dd>Private</dd>
          </div>
          <div>
            <dt>Default branch</dt>
            <dd>main</dd>
          </div>
          <div>
            <dt>Build cache</dt>
            <dd>Enabled</dd>
          </div>
        </dl>
        <p class="demo-note">
          The inner popup is 640px wide and its open/close events run through subComponents.
        </p>
        <template #footer>
          <UButton variant="secondary" @click="dialog?.requestClose()">Cancel</UButton>
          <UButton variant="primary" @click="dialog?.requestClose()">Save</UButton>
        </template>
      </UDialog>
      <p v-if="lastEvent" class="demo-hint">Inner event: {{ lastEvent }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline preview</h3>
      <div class="inline-frame">
        <UDialog inline title="Inline dialog" size="sm">
          <p class="demo-note">Rendered in the document flow without mask or stacking.</p>
        </UDialog>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-3) var(--uilo-space-6);
  margin: 0;
}

.settings-grid dt {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.settings-grid dd {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.inline-frame {
  width: min(100%, var(--uilo-size-320));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
