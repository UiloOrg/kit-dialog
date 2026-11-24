import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';
import type { EventHandlers } from '@uilo/kit-sub-components';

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
