# UDialog Dialog

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
- `FunctionDemo.en-US.vue`: Function call

## API

### Props

| Prop               | Type            | Default | Description                                                       |
| ------------------ | --------------- | ------- | ----------------------------------------------------------------- |
| `appendTo?`        | `OverlayTarget` | `—`     | Mount target; defaults to the global overlay container.           |
| `inline?`          | `boolean`       | `false` | Render inline in the document flow for docs or embedded previews. |
| `open`             | `boolean`       | `—`     | Whether the dialog is open.                                       |
| `title?`           | `string`        | `—`     | Dialog title.                                                     |
| `label?`           | `string`        | `—`     | Accessible name when no title is provided.                        |
| `size?`            | `'sm'           | 'md'    | 'lg'`                                                             | `'md'` | Panel width. |
| `closeOnBackdrop?` | `boolean`       | `true`  | Close when the backdrop is clicked.                               |
| `closeOnEscape?`   | `boolean`       | `true`  | Close on Escape.                                                  |

### Events

| Event         | Payload           | Description                     |
| ------------- | ----------------- | ------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.    |
| `close`       | `[]`              | Emitted when the dialog closes. |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `header`  | Custom header.  |
| `default` | Body content.   |
| `footer`  | Footer actions. |
