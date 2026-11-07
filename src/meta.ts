/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UDialog',
  category: 'overlay',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '对话框',
      description: '模态对话框，支持尺寸、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。',
    },
    'en-US': {
      title: 'Dialog',
      description:
        'Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots.',
    },
  },
} as const;
