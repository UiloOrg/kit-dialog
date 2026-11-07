<script setup lang="ts">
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
  <button type="button" @click="open">Open dialog</button>
</template>
