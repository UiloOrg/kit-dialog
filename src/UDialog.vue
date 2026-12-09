<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';

/**
 * 内部弹层配置。
 * @en Internal popup configuration.
 */
export interface DialogPopupPart {
  /**
   * 弹层 props。
   * @en Popup props.
   */
  props?: Partial<PopupProps>;
  /**
   * 弹层事件。
   * @en Popup events.
   */
  events?: EventHandlers<PopupEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部弹层。
   * @en Internal popup.
   */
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
  /** 面板宽度，覆盖尺寸预设；数字按像素处理。
   * @en Panel width overriding the preset; numbers are pixels. */
  width?: number | string;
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
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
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
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, ref, useSlots } from 'vue';

import type { EventHandlers } from '@uilo/kit-sub-components';

const rawProps = withDefaults(defineProps<Props>(), {
  appendTo: undefined,
  size: undefined,
  width: undefined,
  beforeClose: undefined,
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
const props = useComponentProps('UDialog', rawProps);
const { locale } = useUiloLocale();
const slots = useSlots();
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UDialog');
defineSlots<Slots>();

const titleId = useId('u-dialog-title');
const soloHeader = computed(() => props.closable && !props.title && !slots.header);
const popupRef = ref<PopupExpose | null>(null);

const popupProps = computed<PopupProps>(() => {
  const inner = props.subComponents?.popup;
  const { panelClass, ...rest } = inner?.props ?? {};
  const own: PopupProps = {
    open: props.open,
    appendTo: props.appendTo,
    position: 'center',
    size: resolvedSize.value,
    ...(props.width !== undefined ? { width: props.width } : {}),
    closeOnBackdrop: props.closeOnBackdrop ?? true,
    closeOnEscape: props.closeOnEscape ?? true,
    lockScroll: props.lockScroll ?? true,
    trapFocus: props.trapFocus ?? true,
    initialFocus: 'panel',
    beforeClose: props.beforeClose,
    inline: props.inline ?? false,
    label: props.label,
    labelledby: props.title ? titleId : undefined,
  };
  const merged = mergeSubProps(rest, own);
  return {
    ...merged,
    panelClass: [
      'u-dialog u-dialog__panel',
      soloHeader.value ? 'u-dialog__panel--solo' : '',
      panelClass,
    ]
      .filter(Boolean)
      .join(' '),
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
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </header>
    <div class="u-dialog__body"><slot /></div>
    <footer v-if="$slots.footer" class="u-dialog__footer"><slot name="footer" /></footer>
  </UPopup>
</template>

<style scoped>
.u-dialog__panel {
  overflow: hidden;
  padding: 0;
}

.u-dialog__header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4) var(--uilo-space-6);
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-dialog__title {
  margin: 0;
  font-size: var(--uilo-font-size-18);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: var(--uilo-letter-spacing-tight);
  line-height: var(--uilo-line-height-snug);
}

.u-dialog__close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-space-8), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-space-8), var(--uilo-control-height-touch-min));
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  line-height: var(--uilo-line-height-none);
  transition: background var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-dialog__close svg {
  width: var(--uilo-icon-size-16);
  height: var(--uilo-icon-size-16);
}

.u-dialog__close path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-width: 2;
}

.u-dialog__close:hover {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.u-dialog__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-4);
  min-height: 0;
  overflow: auto;
  padding: var(--uilo-space-6);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-body);
}

.u-dialog__footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-4) var(--uilo-space-6);
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  background: var(--uilo-color-bg-subtle);
}

.u-dialog__panel--solo .u-dialog__header {
  position: absolute;
  top: var(--uilo-space-3);
  right: var(--uilo-space-3);
  padding: 0;
  border: 0;
}

.u-dialog__panel--solo .u-dialog__body {
  padding-top: calc(var(--uilo-space-6) + var(--uilo-space-4));
}

/* 手机触屏：底部抽屉形态下收紧内边距，给内容更多宽度 */
@media (pointer: coarse) and (width < 640px) {
  .u-dialog__header,
  .u-dialog__footer {
    padding-right: var(--uilo-space-4);
    padding-left: var(--uilo-space-4);
  }

  .u-dialog__body {
    padding: var(--uilo-space-4);
  }
}
</style>
