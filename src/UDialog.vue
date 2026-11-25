<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';

/** 内部弹层配置。 */
export interface DialogPopupPart {
  /** 弹层 props。 */
  props?: Partial<PopupProps>;
  /** 弹层事件。 */
  events?: EventHandlers<PopupEmits>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部弹层。 */
  popup?: DialogPopupPart;
}

/** 对话框属性。 */
export interface Props {
  /** 是否打开。 */
  open: boolean;
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 标题。 */
  title?: string;
  /** 无标题时的无障碍名称。 */
  label?: string;
  /**
   * 尺寸档位；未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 点击遮罩关闭。
   * @default true
   */
  closeOnBackdrop?: boolean;
  /**
   * 按 Esc 关闭。
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * 是否显示右上角关闭按钮。
   * @default true
   */
  closable?: boolean;
  /**
   * 打开时锁定页面滚动。
   * @default true
   */
  lockScroll?: boolean;
  /**
   * 焦点限制在对话框内。
   * @default true
   */
  trapFocus?: boolean;
  /**
   * 关闭前拦截；返回 false 阻止关闭。
   */
  beforeClose?: () => boolean | Promise<boolean>;
  /**
   * 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   */
  inline?: boolean;
  /** 内部组件配置。 */
  subComponents?: SubComponents;
}

/** 对话框事件。 */
export interface Emits {
  /** 请求切换打开状态。 */
  'update:open': [open: boolean];
  /** 请求关闭。 */
  close: [];
  /** 离场动画结束。 */
  closed: [];
}

/** 对话框插槽。 */
export interface Slots {
  /** 头部自定义内容。 */
  header: () => unknown;
  /** 主体内容。 */
  default: () => unknown;
  /** 底部操作。 */
  footer: () => unknown;
}

/** 对话框暴露。 */
export interface Expose {
  /** 弹层根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: { popup: PopupExpose | null };
  /** 请求关闭。 */
  requestClose: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, ref } from 'vue';

import type { EventHandlers } from '@uilo/kit-sub-components';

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
  const merged = mergeSubProps(rest, own);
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
