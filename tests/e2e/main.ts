import { createApp, h } from 'vue';

import { UDialog } from '../../src';

import CoverageDemo from './CoverageDemo.vue';

if (new URLSearchParams(window.location.search).has('coverage')) {
  createApp(CoverageDemo).mount('#app');
} else {
  createApp({
    render: () =>
      h(
        UDialog,
        { open: true, title: '测试对话框', label: '测试对话框' },
        { default: () => '内容' },
      ),
  }).mount('#app');
}
