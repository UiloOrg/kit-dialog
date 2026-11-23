<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const open = ref(false);
const dialog = ref<DialogExpose | null>(null);
const lastEvent = ref('');
</script>

<template>
  <div class="dialog-inner">
    <UButton variant="primary" @click="open = true">Open wide dialog</UButton>
    <UDialog
      ref="dialog"
      v-model:open="open"
      title="Inner popup config"
      :sub-components="{
        popup: {
          props: { width: 640, panelClass: 'dialog-inner__panel' },
          events: {
            opened: () => (lastEvent = 'opened'),
            closed: () => (lastEvent = 'closed'),
          },
        },
      }"
    >
      <p>The inner UPopup uses a 640px width and an extra panel class.</p>
      <template #footer>
        <UButton @click="dialog?.subComponents.popup?.requestClose()">Request close</UButton>
      </template>
    </UDialog>
    <p v-if="lastEvent" class="dialog-inner__hint">Inner event: {{ lastEvent }}</p>
  </div>
</template>

<style scoped>
.dialog-inner {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.dialog-inner__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
