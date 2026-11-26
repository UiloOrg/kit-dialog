<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const locked = ref(false);
const guardOpen = ref(false);
const allowClose = ref(false);
const noCloseOpen = ref(false);
const headerOpen = ref(false);
const dialog = ref<DialogExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">遮罩与 Esc 控制</h3>
      <UButton @click="locked = true">打开对话框</UButton>
      <UDialog
        v-model:open="locked"
        append-to="body"
        title="高级设置"
        size="sm"
        :close-on-backdrop="false"
        :close-on-escape="false"
        :lock-scroll="true"
        :trap-focus="true"
      >
        <p class="demo-note">点击遮罩或按 Esc 不会关闭，只能使用底部按钮。</p>
        <template #footer>
          <UButton variant="secondary" @click="locked = false">关闭</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭拦截</h3>
      <UButton @click="guardOpen = true">打开对话框</UButton>
      <UDialog
        ref="dialog"
        v-model:open="guardOpen"
        title="确认离开"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">未允许时，遮罩、Esc 与关闭按钮都会调用 beforeClose 并保持打开。</p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          允许关闭：{{ allowClose ? '是' : '否' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="dialog?.requestClose()">请求关闭</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">无关闭按钮</h3>
      <UButton @click="noCloseOpen = true">打开对话框</UButton>
      <UDialog v-model:open="noCloseOpen" title="条款更新" size="sm" :closable="false">
        <p class="demo-note">头部不显示右上角关闭按钮，操作集中在底部。</p>
        <template #footer>
          <UButton variant="secondary" @click="noCloseOpen = false">稍后再说</UButton>
          <UButton variant="primary" @click="noCloseOpen = false">同意</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义头部</h3>
      <UButton @click="headerOpen = true">打开对话框</UButton>
      <UDialog v-model:open="headerOpen" label="发布新版本" size="sm">
        <template #header>
          <div class="dialog-head">
            <strong>发布新版本</strong>
            <span>v0.2.0 · 待审核</span>
          </div>
        </template>
        <p class="demo-note">头部完全由插槽决定，关闭按钮仍由组件提供。</p>
        <template #footer>
          <UButton variant="secondary" @click="headerOpen = false">取消</UButton>
          <UButton variant="primary" @click="headerOpen = false">提交审核</UButton>
        </template>
      </UDialog>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.dialog-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.dialog-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
