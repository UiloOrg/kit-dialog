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
  <div class="dialog-basic">
    <UButton variant="primary" @click="open = true">Install app</UButton>
    <UDialog v-model:open="open" title="Install app" label="Install app" size="sm">
      <div class="app-card">
        <span class="app-card__mark" aria-hidden="true">UL</span>
        <div class="app-card__info">
          <p class="app-card__name">Uilo Launcher add-on</p>
          <p class="app-card__meta">v0.2.0 · 24.6 MB · Official marketplace</p>
        </div>
      </div>
      <dl class="detail-list">
        <div>
          <dt>Location</dt>
          <dd>Current user directory</dd>
        </div>
        <div>
          <dt>Permissions</dt>
          <dd>Read app list</dd>
        </div>
        <div>
          <dt>Auto update</dt>
          <dd>Stable releases only</dd>
        </div>
      </dl>
      <p class="notice">
        Keep the network connected during install, then launch it from the app list.
      </p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">Cancel</UButton>
        <UButton variant="primary" @click="open = false">Install</UButton>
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Backdrop and close control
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
