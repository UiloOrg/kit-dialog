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
    <UButton variant="primary" @click="open = true">打开宽对话框</UButton>
    <UDialog
      ref="dialog"
      v-model:open="open"
      title="内部弹层配置"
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
      <p>内部 UPopup 使用 640px 宽度，并追加自定义面板类。</p>
      <template #footer>
        <UButton @click="dialog?.subComponents.popup?.requestClose()">请求关闭</UButton>
      </template>
    </UDialog>
    <p v-if="lastEvent" class="dialog-inner__hint">内部事件：{{ lastEvent }}</p>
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
