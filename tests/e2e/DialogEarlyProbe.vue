<script setup lang="ts">
import { getCurrentInstance } from 'vue';

interface DialogExposeShape {
  readonly root: HTMLElement | null;
  readonly subComponents: { popup: unknown };
  requestClose: () => void;
}

interface ProbePayload {
  rootEmpty: boolean;
  popupEmpty: boolean;
  called: boolean;
}

const emit = defineEmits<{
  probe: [payload: ProbePayload];
}>();

let payload: ProbePayload = { rootEmpty: true, popupEmpty: true, called: false };
let current = getCurrentInstance()?.parent ?? null;
while (current) {
  const exposed = current.exposed as unknown as DialogExposeShape | null;
  if (exposed && typeof exposed.requestClose === 'function' && 'subComponents' in exposed) {
    const root = exposed.root;
    const subComponents = exposed.subComponents;
    exposed.requestClose();
    payload = {
      rootEmpty: !root,
      popupEmpty: !subComponents.popup,
      called: true,
    };
    break;
  }
  current = current.parent;
}
emit('probe', payload);
</script>

<template>
  <span class="coverage-dialog-early-probe" aria-hidden="true" />
</template>
