<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { openDialog } from '@uilo/kit-dialog';

const result = ref('');

const open = (): void => {
  openDialog({
    message: 'Deleting removes build artifacts and history for this project permanently.',
    props: { title: 'Delete project', label: 'Delete project', size: 'sm' },
    showCancel: true,
    showConfirm: true,
    confirmText: 'Delete',
    cancelText: 'Cancel',
    onConfirm: () => (result.value = 'Project deleted'),
    onCancel: () => (result.value = 'Cancelled'),
  });
};
</script>

<template>
  <div class="dialog-function">
    <UButton variant="danger" @click="open">Delete project</UButton>
    <p v-if="result" class="dialog-function__result">{{ result }}</p>
  </div>
</template>

<style scoped>
.dialog-function {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.dialog-function__result {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
