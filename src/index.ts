export { default as UDialog } from './UDialog.vue';
export type {
  Emits as DialogEmits,
  Props as DialogProps,
  Slots as DialogSlots,
} from './dialog.types';

import { h, type VNodeChild } from 'vue';

import { openOverlay, type OverlayHandle, type OverlayTarget } from '@uilo/kit-overlay';

import UDialog from './UDialog.vue';
import type { Props } from './dialog.types';

/** 弹窗内容：字符串或渲染函数。 */
export type DialogMessage = string | (() => VNodeChild);

/** 函数式弹窗选项：保留 props、events、slots 全部能力。 */
export interface DialogOptions extends Partial<Props> {
  /** 主体内容；等价于默认插槽。 */
  message?: DialogMessage;
  /** 组件 props，优先级高于顶层字段。 */
  props?: Partial<Props>;
  /** 组件事件，如 `{ close: fn }`。 */
  events?: Record<string, (...args: unknown[]) => void>;
  /** 组件插槽；传入后覆盖 `message` 与默认按钮。 */
  slots?: Record<string, (...args: unknown[]) => unknown>;
  /** 单次挂载点；默认使用全局挂载点。 */
  appendTo?: OverlayTarget;
  /** 确认按钮文本；为空也渲染按钮，只是没有文字。 */
  confirmText?: string;
  /** 取消按钮文本。 */
  cancelText?: string;
  /** 是否显示确认按钮。 */
  showConfirm?: boolean;
  /** 是否显示取消按钮。 */
  showCancel?: boolean;
  /** 点击确认。 */
  onConfirm?: () => void;
  /** 点击取消。 */
  onCancel?: () => void;
  /** 关闭后回调。 */
  onClose?: () => void;
}

const normalize = (options: DialogOptions | string): DialogOptions =>
  typeof options === 'string' ? { message: options } : options;

const actionStyle = {
  padding: '6px 16px',
  border: '1px solid var(--uilo-color-border-default)',
  borderRadius: 'var(--uilo-radius-md)',
  background: 'var(--uilo-color-bg-surface)',
  color: 'var(--uilo-color-text-primary)',
  cursor: 'pointer',
  fontSize: 'var(--uilo-font-size-13)',
};

const primaryStyle = {
  borderColor: 'var(--uilo-color-action-primary)',
  background: 'var(--uilo-color-action-primary)',
  color: 'var(--uilo-color-action-primary-fg)',
};

/** 函数式打开对话框，返回控制句柄。 */
export const openDialog = (options: DialogOptions | string = {}): OverlayHandle<Record<string, unknown>> => {
  const {
    message,
    props,
    events,
    slots,
    appendTo,
    confirmText = '',
    cancelText = '',
    showConfirm = false,
    showCancel = false,
    onConfirm,
    onCancel,
    onClose,
    ...rest
  } = normalize(options);

  let handle: OverlayHandle<Record<string, unknown>>;

  const footer = (): VNodeChild => {
    if (!showConfirm && !showCancel) return null;
    const actions: VNodeChild[] = [];
    if (showCancel) {
      actions.push(
        h(
          'button',
          {
            type: 'button',
            style: actionStyle,
            onClick: () => {
              onCancel?.();
              handle.close();
            },
          },
          cancelText,
        ),
      );
    }
    if (showConfirm) {
      actions.push(
        h(
          'button',
          {
            type: 'button',
            style: { ...actionStyle, ...primaryStyle },
            onClick: () => {
              onConfirm?.();
              handle.close();
            },
          },
          confirmText,
        ),
      );
    }
    return h('div', { style: { display: 'flex', gap: '8px', justifyContent: 'flex-end' } }, actions);
  };

  const mergedSlots: Record<string, (...args: unknown[]) => unknown> = {
    ...slots,
    ...(message !== undefined && !slots?.default
      ? { default: () => (typeof message === 'function' ? message() : message) }
      : {}),
    ...((showConfirm || showCancel) && !slots?.footer ? { footer } : {}),
  };

  handle = openOverlay({
    component: UDialog,
    kind: 'dialog',
    appendTo,
    props: { ...rest, ...props, open: true },
    events,
    slots: mergedSlots,
    onClose,
  });
  return handle;
};

/** 函数式确认框，关闭后 resolve。 */
export const alert = (options: DialogOptions | string = {}): Promise<void> =>
  new Promise((resolve) => {
    const normalized = normalize(options);
    openDialog({
      ...normalized,
      showConfirm: true,
      showCancel: false,
      onClose: () => {
        normalized.onClose?.();
        resolve();
      },
    });
  });

/** 函数式确认框，确认 resolve(true)，取消或关闭 resolve(false)。 */
export const confirm = (options: DialogOptions | string = {}): Promise<boolean> =>
  new Promise((resolve) => {
    const normalized = normalize(options);
    openDialog({
      ...normalized,
      showConfirm: true,
      showCancel: true,
      onConfirm: () => {
        normalized.onConfirm?.();
        resolve(true);
      },
      onCancel: () => {
        normalized.onCancel?.();
        resolve(false);
      },
      onClose: () => {
        normalized.onClose?.();
        resolve(false);
      },
    });
  });
