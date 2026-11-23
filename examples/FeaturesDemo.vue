<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="dialog-features">
    <UButton variant="primary" @click="open = true">打开对话框</UButton>
    <UDialog
      v-model:open="open"
      append-to="body"
      title="高级配置"
      :closable="true"
      :close-on-backdrop="false"
      :close-on-escape="true"
      :lock-scroll="true"
      :trap-focus="true"
      :before-close="beforeClose"
    >
      <p>该对话框禁用遮罩关闭，其余行为保持默认。</p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">关闭</UButton>
      </template>
    </UDialog>
  </div>
</template>
