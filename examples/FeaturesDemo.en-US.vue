<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="dialog-features">
    <UButton variant="primary" @click="open = true">Open dialog</UButton>
    <UDialog
      v-model:open="open"
      append-to="body"
      title="Advanced settings"
      :closable="true"
      :close-on-backdrop="false"
      :close-on-escape="true"
      :lock-scroll="true"
      :trap-focus="true"
      :before-close="beforeClose"
    >
      <p>Backdrop close is disabled; other behaviors stay default.</p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">Close</UButton>
      </template>
    </UDialog>
  </div>
</template>
