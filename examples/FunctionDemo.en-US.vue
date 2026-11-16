<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { openDialog } from '@uilo/kit-dialog';

const open = (): void => {
  openDialog({
    message: 'This dialog is opened by a function call.',
    props: { title: 'Function dialog' },
    showConfirm: true,
    confirmText: 'OK',
  });
};
</script>

<template>
  <UButton variant="primary" @click="open">Open dialog</UButton>
</template>
