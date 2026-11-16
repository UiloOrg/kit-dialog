<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <UButton variant="primary" @click="open = true">打开对话框</UButton>
  <UDialog v-model:open="open" title="安装应用" label="安装应用">
    将从市场安装所选应用，安装完成后可在应用列表启动。
    <template #footer>
      <UButton size="sm" @click="open = false">取消</UButton>
      <UButton variant="primary" size="sm" @click="open = false">确认安装</UButton>
    </template>
  </UDialog>
</template>
