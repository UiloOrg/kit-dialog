export { default as UDialog } from './UDialog.vue';
export type {
  Emits as DialogEmits,
  Expose as DialogExpose,
  DialogPopupPart,
  SubComponents as DialogSubComponents,
  Props as DialogProps,
  Slots as DialogSlots,
} from './UDialog.vue';

import {
  openImperative,
  resolveOverlayContainer,
  type ImperativeHandle,
  type OverlayTarget,
} from '@uilo/kit-overlay';
import { h, type VNodeChild } from 'vue';

import UDialog from './UDialog.vue';

import type { Props } from './UDialog.vue';

import './components-default';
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

const normalize = (options?: DialogOptions | string): DialogOptions => {
  if (typeof options === 'string') return { message: options };
  return options ?? {};
};

const actionStyle = {
  padding: 'var(--uilo-space-1) var(--uilo-space-4)',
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

interface FooterOptions {
  showConfirm?: boolean | undefined;
  showCancel?: boolean | undefined;
  confirmText?: string | undefined;
  cancelText?: string | undefined;
  onConfirm?: (() => void) | undefined;
  onCancel?: (() => void) | undefined;
  close: () => void;
}

const createButton = (label: string, style: Record<string, string>, onClick: () => void) =>
  h('button', { type: 'button', style, onClick }, label);

const createAction = (
  label: string,
  style: Record<string, string>,
  onClick: () => void,
): VNodeChild => createButton(label, style, onClick);

const createCancelAction = (options: FooterOptions): VNodeChild =>
  options.showCancel
    ? createAction(options.cancelText ?? '', actionStyle, () => {
        options.onCancel?.();
        options.close();
      })
    : null;

const createConfirmAction = (options: FooterOptions): VNodeChild =>
  options.showConfirm
    ? createAction(options.confirmText ?? '', { ...actionStyle, ...primaryStyle }, () => {
        options.onConfirm?.();
        options.close();
      })
    : null;

const createFooter =
  (options: FooterOptions): (() => VNodeChild) =>
  () => {
    if (!options.showConfirm && !options.showCancel) return null;
    return h(
      'div',
      { style: { display: 'flex', gap: 'var(--uilo-space-2)', justifyContent: 'flex-end' } },
      [createCancelAction(options), createConfirmAction(options)],
    );
  };

/** 函数式打开对话框，返回控制句柄。 */
export const openDialog = (
  options?: DialogOptions | string,
): ImperativeHandle<Record<string, unknown>> => {
  const {
    message,
    props,
    events,
    slots,
    appendTo,
    confirmText,
    cancelText,
    showConfirm,
    showCancel,
    onConfirm,
    onCancel,
    onClose,
    ...rest
  } = normalize(options);

  let close = (): void => undefined;

  const footer = createFooter({
    showConfirm,
    showCancel,
    confirmText,
    cancelText,
    onConfirm,
    onCancel,
    close: () => close(),
  });

  const mergedSlots: Record<string, (...args: unknown[]) => unknown> = {
    ...slots,
    ...(message !== undefined && !slots?.default
      ? { default: () => (typeof message === 'function' ? message() : message) }
      : {}),
    ...((showConfirm || showCancel) && !slots?.footer ? { footer } : {}),
  };

  const handle = openImperative({
    component: UDialog,
    container: resolveOverlayContainer('dialog', appendTo),
    props: { ...rest, appendTo, ...props, open: true },
    events,
    slots: mergedSlots,
    onClose,
  });
  close = () => handle.close();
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
