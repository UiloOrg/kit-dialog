<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import { UDialog, type DialogExpose, type DialogSubComponents } from '@uilo/kit-dialog';

import DialogEarlyProbe from './DialogEarlyProbe.vue';

interface EarlyProbeState {
  rootEmpty: boolean;
  popupEmpty: boolean;
  called: boolean;
}

const dialogOpen = ref(false);
const dialogRef = ref<DialogExpose | null>(null);
const exposeLog = ref('未读取');
const earlyUpdates = ref(0);
const earlyProbe = ref<EarlyProbeState>({ rootEmpty: false, popupEmpty: false, called: false });
const mainSubComponents: DialogSubComponents = {
  popup: { props: { panelClass: 'coverage-dialog-main-panel' } },
};

const earlyLog = computed(() => {
  const probe = earlyProbe.value;
  return [
    `早关闭=${earlyUpdates.value}`,
    `rootEmpty=${probe.rootEmpty}`,
    `popupEmpty=${probe.popupEmpty}`,
    `called=${probe.called}`,
  ].join('｜');
});

const readExpose = (): void => {
  const current = dialogRef.value;
  if (!current) {
    exposeLog.value = '未挂载';
    return;
  }
  const root = current.root;
  const popup = current.subComponents.popup;
  exposeLog.value = `root=${root ? 'set' : 'none'}｜popup=${popup ? 'set' : 'none'}`;
};

const onEarlyUpdate = (): void => {
  earlyUpdates.value += 1;
};

const onEarlyProbe = (payload: EarlyProbeState): void => {
  earlyProbe.value = payload;
};

onMounted(readExpose);
</script>

<template>
  <section id="coverage-dialog">
    <section id="coverage-dialog-main">
      <button id="coverage-dialog-open" type="button" @click="dialogOpen = true">打开对话框</button>
      <button id="coverage-dialog-read-outside" type="button" @click="readExpose">
        读取暴露对象
      </button>
      <p id="coverage-dialog-expose-log">{{ exposeLog }}</p>
      <UDialog
        ref="dialogRef"
        v-model:open="dialogOpen"
        title="覆盖率对话框"
        size="sm"
        :sub-components="mainSubComponents"
      >
        <p class="coverage-dialog-note">读取根节点与内部弹层。</p>
        <template #footer>
          <button id="coverage-dialog-read-inside" type="button" @click="readExpose">
            读取暴露对象
          </button>
          <button
            id="coverage-dialog-request-close"
            type="button"
            @click="dialogRef?.requestClose()"
          >
            请求关闭
          </button>
        </template>
      </UDialog>
    </section>
    <section id="coverage-dialog-early">
      <UDialog :open="true" inline title="早期关闭" size="sm" @update:open="onEarlyUpdate">
        <DialogEarlyProbe @probe="onEarlyProbe" />
        <p class="coverage-dialog-note">挂载期间调用 requestClose。</p>
      </UDialog>
      <p id="coverage-dialog-early-log">{{ earlyLog }}</p>
    </section>
  </section>
</template>
