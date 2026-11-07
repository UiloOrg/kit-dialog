<script setup lang="ts">
import { useId } from '@uilo/kit-use-id';
import { useComponentSize } from '@uilo/kit-config';
import { resolveOverlayContainer } from '@uilo/kit-overlay';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './dialog.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  label: '',
  closeOnBackdrop: true,
  closeOnEscape: true,
});
const emit = defineEmits<Emits>();
const to = computed(() => resolveOverlayContainer('dialog', props.appendTo));
const size = useComponentSize(props, ['sm', 'md', 'lg']);
defineSlots<Slots>();

const titleId = useId('u-dialog-title');
const panel = ref<HTMLElement | null>(null);
let restoreTarget: HTMLElement | null = null;

const close = (): void => {
  emit('update:open', false);
  emit('close');
};

const onBackdrop = (): void => {
  if (props.closeOnBackdrop) close();
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'Escape' || !props.closeOnEscape) return;
  event.stopPropagation();
  close();
};

watch(
  () => props.open,
  async (open) => {
    if (typeof document === 'undefined') return;
    if (open) {
      restoreTarget = document.activeElement as HTMLElement | null;
      document.addEventListener('keydown', onKeydown);
      await nextTick();
      panel.value?.focus();
    } else {
      document.removeEventListener('keydown', onKeydown);
      restoreTarget?.focus?.();
      restoreTarget = null;
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport :to="to">
    <Transition name="u-dialog">
      <div v-if="open" class="u-dialog" @mousedown.self="onBackdrop">
        <section
          ref="panel"
          class="u-dialog__panel"
          :class="`u-dialog__panel--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          :aria-label="title ? undefined : label || undefined"
          tabindex="-1"
        >
          <header v-if="title || $slots.header" class="u-dialog__header">
            <slot name="header">
              <h2 :id="titleId" class="u-dialog__title">{{ title }}</h2>
            </slot>
          </header>
          <div class="u-dialog__body"><slot /></div>
          <footer v-if="$slots.footer" class="u-dialog__footer"><slot name="footer" /></footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.u-dialog {
  position: fixed;
  z-index: var(--uilo-z-modal, 1000);
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-overlay);
}

.u-dialog__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  max-height: calc(100vh - var(--uilo-space-8));
  padding: var(--uilo-space-6);
  overflow-y: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-lg);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  outline: none;
}

.u-dialog__panel--sm {
  width: min(360px, 100%);
}

.u-dialog__panel--md {
  width: min(480px, 100%);
}

.u-dialog__panel--lg {
  width: min(640px, 100%);
}

.u-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
}

.u-dialog__title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-dialog__body {
  min-width: 0;
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
}

.u-dialog-enter-active,
.u-dialog-leave-active {
  transition: opacity 0.16s ease;
}

.u-dialog-enter-from,
.u-dialog-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .u-dialog-enter-active,
  .u-dialog-leave-active {
    transition: none;
  }
}

@media (max-width: 480px) {
  .u-dialog {
    padding: var(--uilo-space-2);
  }

  .u-dialog__panel {
    width: 100%;
    padding: var(--uilo-space-4);
  }
}
</style>
