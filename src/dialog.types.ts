import type { OverlayTarget } from '@uilo/kit-overlay';

/** 对话框属性。
 * @en Dialog props. */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 是否打开。
   * @en Whether the dialog is open. */
  open: boolean;
  /** 标题。
   * @en Dialog title. */
  title?: string;
  /** 无标题时的无障碍名称。
   * @en Accessible name when no title is provided. */
  label?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Panel width.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 点击遮罩关闭。
   * @default true
   * @en Close when the backdrop is clicked.
   */
  closeOnBackdrop?: boolean;
  /**
   * 按 Esc 关闭。
   * @default true
   * @en Close on Escape.
   */
  closeOnEscape?: boolean;
}

/** 对话框事件。
 * @en Dialog events. */
export interface Emits {
  /** 请求切换打开状态。
   * @en Requested open state change. */
  'update:open': [open: boolean];
  /** 关闭。
   * @en Emitted when the dialog closes. */
  close: [];
}

/** 对话框插槽。
 * @en Dialog slots. */
export interface Slots {
  /** 头部自定义内容。
   * @en Custom header. */
  header: () => unknown;
  /** 主体内容。
   * @en Body content. */
  default: () => unknown;
  /** 底部操作。
   * @en Footer actions. */
  footer: () => unknown;
}
