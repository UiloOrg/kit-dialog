<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { openDialog } from '@uilo/kit-dialog';

const open = (): void => {
  openDialog({
    message: '这是通过函数打开的弹窗。',
    props: { title: '函数式弹窗' },
    showConfirm: true,
    confirmText: '知道了',
  });
};
</script>

<template>
  <UButton variant="primary" @click="open">打开弹窗</UButton>
</template>
