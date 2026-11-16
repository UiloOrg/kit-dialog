<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <UButton variant="primary" @click="open = true">Open dialog</UButton>
  <UDialog v-model:open="open" title="Install app" label="Install app">
    The selected app will be installed from the marketplace and can be launched from the app list.
    <template #footer>
      <UButton size="sm" @click="open = false">Cancel</UButton>
      <UButton variant="primary" size="sm" @click="open = false">Install</UButton>
    </template>
  </UDialog>
</template>
