import { createApp, h } from 'vue';

import { UDialog } from '../../src';

createApp({
  render: () =>
    h(
      UDialog,
      { open: true, title: '测试对话框', label: '测试对话框' },
      { default: () => '内容' },
    ),
}).mount('#app');
