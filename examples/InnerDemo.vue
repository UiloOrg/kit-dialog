<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const open = ref(false);
const dialog = ref<DialogExpose | null>(null);
const lastEvent = ref('');
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">宽对话框与内部事件</h3>
      <UButton variant="primary" @click="open = true">打开宽对话框</UButton>
      <UDialog
        ref="dialog"
        v-model:open="open"
        title="项目设置"
        label="项目设置"
        :sub-components="{
          popup: {
            props: { width: 640 },
            events: {
              opened: () => (lastEvent = 'opened'),
              closed: () => (lastEvent = 'closed'),
            },
          },
        }"
      >
        <dl class="settings-grid">
          <div>
            <dt>项目名称</dt>
            <dd>uilo-stack</dd>
          </div>
          <div>
            <dt>可见范围</dt>
            <dd>私有</dd>
          </div>
          <div>
            <dt>默认分支</dt>
            <dd>main</dd>
          </div>
          <div>
            <dt>构建缓存</dt>
            <dd>已启用</dd>
          </div>
        </dl>
        <p class="demo-note">内部弹层宽度为 640px，并通过 subComponents 监听开合事件。</p>
        <template #footer>
          <UButton variant="secondary" @click="dialog?.requestClose()">取消</UButton>
          <UButton variant="primary" @click="dialog?.requestClose()">保存</UButton>
        </template>
      </UDialog>
      <p v-if="lastEvent" class="demo-hint">内部事件：{{ lastEvent }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">内联预览</h3>
      <div class="inline-frame">
        <UDialog inline title="内联对话框" size="sm">
          <p class="demo-note">内联渲染在文档流中，不产生遮罩与层级。</p>
        </UDialog>
      </div>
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

.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-3) var(--uilo-space-6);
  margin: 0;
}

.settings-grid dt {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.settings-grid dd {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.inline-frame {
  width: min(100%, var(--uilo-size-320));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
