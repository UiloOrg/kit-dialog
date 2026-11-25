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
  <UButton variant="primary" @click="open = true">打开对话框</UButton>
  <UDialog v-model:open="open" title="安装应用" label="安装应用">
    将从市场安装所选应用，安装完成后可在应用列表启动。
    <template #footer>
      <UButton size="sm" @click="open = false">取消</UButton>
      <UButton variant="primary" size="sm" @click="open = false">确认安装</UButton>
    </template>
  </UDialog>
</template>
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：遮罩与关闭行为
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
