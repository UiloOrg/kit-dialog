# UDialog 对话框

[English](https://github.com/UiloOrg/kit-dialog/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

模态对话框，支持尺寸、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。

- 分类：浮层
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-dialog](https://github.com/UiloOrg/kit-dialog)

## 安装

```bash
pnpm add @uilo/kit-dialog
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <div class="dialog-basic">
    <UButton variant="primary" @click="open = true">安装应用到本机</UButton>
    <UDialog v-model:open="open" title="安装应用" label="安装应用" size="sm">
      <div class="app-card">
        <span class="app-card__mark" aria-hidden="true">UL</span>
        <div class="app-card__info">
          <p class="app-card__name">Uilo Launcher 增强包</p>
          <p class="app-card__meta">v0.2.0 · 24.6 MB · 官方市场</p>
        </div>
      </div>
      <dl class="detail-list">
        <div>
          <dt>安装位置</dt>
          <dd>当前用户目录</dd>
        </div>
        <div>
          <dt>所需权限</dt>
          <dd>读取应用列表</dd>
        </div>
        <div>
          <dt>自动更新</dt>
          <dd>仅稳定版</dd>
        </div>
      </dl>
      <p class="notice">安装期间请保持网络连接，完成后可在应用列表启动。</p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">取消</UButton>
        <UButton variant="primary" @click="open = false">安装</UButton>
      </template>
    </UDialog>
  </div>
</template>

<style scoped>
.dialog-basic {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.app-card {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.app-card__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__info {
  display: grid;
  gap: var(--uilo-space-1);
}

.app-card__name {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__meta {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.detail-list {
  display: grid;
  gap: var(--uilo-space-2);
  margin: 0;
}

.detail-list div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.detail-list dt {
  color: var(--uilo-color-text-muted);
}

.detail-list dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}

.notice {
  margin: 0;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：遮罩与关闭控制
- `FunctionDemo.vue`：函数调用
- `InnerDemo.vue`：内部弹层配置

## API

### 属性

| 属性               | 类型                                | 默认值  | 说明                                            |
| ------------------ | ----------------------------------- | ------- | ----------------------------------------------- |
| `open`             | `boolean`                           | `—`     | 是否打开。                                      |
| `appendTo?`        | `OverlayTarget`                     | `—`     | 挂载位置；默认使用全局 overlay 容器。           |
| `title?`           | `string`                            | `—`     | 标题。                                          |
| `label?`           | `string`                            | `—`     | 无标题时的无障碍名称。                          |
| `size?`            | `'sm' \| 'md' \| 'lg'`              | `'md'`  | 尺寸档位；未传入时跟随全局配置，未配置回退 md。 |
| `closeOnBackdrop?` | `boolean`                           | `true`  | 点击遮罩关闭。                                  |
| `closeOnEscape?`   | `boolean`                           | `true`  | 按 Esc 关闭。                                   |
| `closable?`        | `boolean`                           | `true`  | 是否显示右上角关闭按钮。                        |
| `lockScroll?`      | `boolean`                           | `true`  | 打开时锁定页面滚动。                            |
| `trapFocus?`       | `boolean`                           | `true`  | 焦点限制在对话框内。                            |
| `beforeClose?`     | `() => boolean \| Promise<boolean>` | `—`     | 关闭前拦截；返回 false 阻止关闭。               |
| `inline?`          | `boolean`                           | `false` | 内联渲染在文档流中，用于文档或嵌入式预览。      |
| `subComponents?`   | `SubComponents`                     | `—`     | 内部组件配置。                                  |

### 事件

| 事件          | 参数              | 说明               |
| ------------- | ----------------- | ------------------ |
| `update:open` | `[open: boolean]` | 请求切换打开状态。 |
| `close`       | `[]`              | 请求关闭。         |
| `closed`      | `[]`              | 离场动画结束。     |

### 实例方法

| 方法            | 类型                             | 说明           |
| --------------- | -------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`            | 弹层根元素。   |
| `subComponents` | `{ popup: PopupExpose \| null }` | 内部组件实例。 |
| `requestClose`  | `() => void`                     | 请求关闭。     |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `header`  | —    | 头部自定义内容。 |
| `default` | —    | 主体内容。       |
| `footer`  | —    | 底部操作。       |

### 类型定义

#### `SubComponents`

内部组件配置。

| 字段     | 类型              | 默认值 | 说明       |
| -------- | ----------------- | ------ | ---------- |
| `popup?` | `DialogPopupPart` | `—`    | 内部弹层。 |

#### `DialogPopupPart`

内部弹层配置。

| 字段      | 类型                        | 默认值 | 说明         |
| --------- | --------------------------- | ------ | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`    | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`    | 弹层事件。   |
