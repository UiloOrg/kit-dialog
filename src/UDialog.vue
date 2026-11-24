<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UPopup, type PopupExpose, type PopupProps } from '@uilo/kit-popup';
import { useId } from '@uilo/kit-use-id';
import { computed, ref } from 'vue';

import { mergeSubEvents, mergeSubProps } from './sub-components';

import type { Emits, Props, Slots } from './dialog.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  label: '',
  closeOnBackdrop: true,
  closeOnEscape: true,
  closable: true,
  lockScroll: true,
  trapFocus: true,
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
const size = useComponentSize(props, ['sm', 'md', 'lg']);
defineSlots<Slots>();

const titleId = useId('u-dialog-title');
const popupRef = ref<PopupExpose | null>(null);

const popupProps = computed<PopupProps>(() => {
  const inner = props.subComponents?.popup;
  const { panelClass, ...rest } = inner?.props ?? {};
  const own: PopupProps = {
    open: props.open,
    appendTo: props.appendTo,
    position: 'center',
    size: size.value,
    closeOnBackdrop: props.closeOnBackdrop ?? true,
    closeOnEscape: props.closeOnEscape ?? true,
    lockScroll: props.lockScroll ?? true,
    trapFocus: props.trapFocus ?? true,
    beforeClose: props.beforeClose,
    inline: props.inline ?? false,
    label: props.label,
    labelledby: props.title ? titleId : undefined,
  };
  const merged = mergeSubProps(rest, own, [
    'open',
    'appendTo',
    'position',
    'size',
    'inline',
    'label',
    'labelledby',
    'beforeClose',
  ]);
  return {
    ...merged,
    panelClass: ['u-dialog u-dialog__panel', panelClass].filter(Boolean).join(' '),
  };
});

const popupEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popup?.events, {
    'update:open': (open: boolean) => emit('update:open', open),
    close: () => emit('close'),
    closed: () => emit('closed'),
  }),
);

const requestClose = (): void => {
  if (popupRef.value) popupRef.value.requestClose();
  else emit('update:open', false);
};

defineExpose({
  get root(): HTMLElement | null {
    return popupRef.value?.root ?? null;
  },
  get subComponents() {
    return { popup: popupRef.value };
  },
  requestClose,
});
</script>

<template>
  <UPopup ref="popupRef" v-bind="popupProps" v-on="popupEvents">
    <header v-if="title || $slots.header || closable" class="u-dialog__header">
      <slot name="header">
        <h2 :id="titleId" class="u-dialog__title">{{ title }}</h2>
      </slot>
      <button
        v-if="closable"
        type="button"
        class="u-dialog__close"
        :aria-label="locale.common.close"
        @click="requestClose"
      >
        ×
      </button>
    </header>
    <div class="u-dialog__body"><slot /></div>
    <footer v-if="$slots.footer" class="u-dialog__footer"><slot name="footer" /></footer>
  </UPopup>
</template>

<style scoped>
.u-dialog__panel {
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-6);
}

.u-dialog__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-3);
}

.u-dialog__title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-snug);
}

.u-dialog__close {
  flex: none;
  width: 24px;
  height: 24px;
  margin: calc(-1 * var(--uilo-space-1)) calc(-1 * var(--uilo-space-1)) 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-18);
  line-height: var(--uilo-line-height-none);
}

.u-dialog__close:hover {
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
}

.u-dialog__close:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-dialog__body {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-normal);
}

.u-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
}
</style>
