# UDialog Dialog

English | [简体中文](https://github.com/UiloOrg/kit-dialog/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-dialog](https://github.com/UiloOrg/kit-dialog)

## Install

```bash
pnpm add @uilo/kit-dialog
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <UButton variant="primary" @click="open = true">Open dialog</UButton>
  <UDialog v-model:open="open" title="Install app" label="Install app">
    The selected app will be installed from the marketplace and can be launched from the app list.
    <template #footer>
      <UButton size="sm" @click="open = false">Cancel</UButton>
      <UButton variant="primary" size="sm" @click="open = false">Install</UButton>
    </template>
  </UDialog>
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Mask and closing
- `FunctionDemo.en-US.vue`: Function call
- `InnerDemo.en-US.vue`: Inner popup

## API

### Props

| Prop               | Type                                | Default | Description                                              |
| ------------------ | ----------------------------------- | ------- | -------------------------------------------------------- |
| `open`             | `boolean`                           | `—`     | Whether the dialog is open.                              |
| `appendTo?`        | `OverlayTarget`                     | `—`     | Mount target; defaults to the global overlay container.  |
| `title?`           | `string`                            | `—`     | Dialog title.                                            |
| `label?`           | `string`                            | `—`     | Accessible name when no title is provided.               |
| `size?`            | `'sm' \| 'md' \| 'lg'`              | `'md'`  | Panel size; falls back to the global config, then md.    |
| `closeOnBackdrop?` | `boolean`                           | `true`  | Close when the backdrop is clicked.                      |
| `closeOnEscape?`   | `boolean`                           | `true`  | Close on Escape.                                         |
| `closable?`        | `boolean`                           | `true`  | Show the close button in the header.                     |
| `lockScroll?`      | `boolean`                           | `true`  | Lock page scroll while open.                             |
| `trapFocus?`       | `boolean`                           | `true`  | Trap focus inside the dialog.                            |
| `beforeClose?`     | `() => boolean \| Promise<boolean>` | `—`     | Intercept closing; return false to keep it open.         |
| `inline?`          | `boolean`                           | `false` | Render inline in the document flow for docs or previews. |
| `subComponents?`   | `SubComponents`                     | `—`     | Subcomponent configuration.                              |

### Events

| Event         | Payload           | Description                         |
| ------------- | ----------------- | ----------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.        |
| `close`       | `[]`              | Emitted when the dialog closes.     |
| `closed`      | `[]`              | Emitted after the leave transition. |

### Exposed API

| Method          | Type                             | Description |
| --------------- | -------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`            | —           |
| `subComponents` | `{ popup: PopupExpose \| null }` | —           |
| `requestClose`  | `() => void`                     | —           |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `header`  | —       | Custom header.  |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |

### Type definitions

#### `SubComponents`

内部组件配置。

| Field    | Type              | Default | Description |
| -------- | ----------------- | ------- | ----------- |
| `popup?` | `DialogPopupPart` | `—`     | 内部弹层。  |

#### `DialogPopupPart`

内部弹层配置。

| Field     | Type                        | Default | Description  |
| --------- | --------------------------- | ------- | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`     | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`     | 弹层事件。   |
