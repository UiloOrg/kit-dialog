<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { openDialog } from '@uilo/kit-dialog';

const result = ref('');

const open = (): void => {
  openDialog({
    message: '删除后，项目内的构建产物与历史记录将不可恢复。',
    props: { title: '删除项目', label: '删除项目', size: 'sm' },
    showCancel: true,
    showConfirm: true,
    confirmText: '删除',
    cancelText: '取消',
    onConfirm: () => (result.value = '已删除项目'),
    onCancel: () => (result.value = '已取消'),
  });
};
</script>

<template>
  <div class="dialog-function">
    <UButton variant="danger" @click="open">删除项目</UButton>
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
