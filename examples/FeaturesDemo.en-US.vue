<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const locked = ref(false);
const guardOpen = ref(false);
const allowClose = ref(false);
const noCloseOpen = ref(false);
const headerOpen = ref(false);
const dialog = ref<DialogExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Backdrop and Escape</h3>
      <UButton @click="locked = true">Open dialog</UButton>
      <UDialog
        v-model:open="locked"
        append-to="body"
        title="Advanced settings"
        size="sm"
        :close-on-backdrop="false"
        :close-on-escape="false"
        :lock-scroll="true"
        :trap-focus="true"
      >
        <p class="demo-note">Clicking the backdrop or pressing Escape keeps it open.</p>
        <template #footer>
          <UButton variant="secondary" @click="locked = false">Close</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Guarded close</h3>
      <UButton @click="guardOpen = true">Open dialog</UButton>
      <UDialog
        ref="dialog"
        v-model:open="guardOpen"
        title="Confirm leaving"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">
          While blocked, the backdrop, Escape and close button all keep it open.
        </p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          Allow closing: {{ allowClose ? 'yes' : 'no' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="dialog?.requestClose()">Request close</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">No close button</h3>
      <UButton @click="noCloseOpen = true">Open dialog</UButton>
      <UDialog v-model:open="noCloseOpen" title="Terms update" size="sm" :closable="false">
        <p class="demo-note">The header hides the close button; actions live in the footer.</p>
        <template #footer>
          <UButton variant="secondary" @click="noCloseOpen = false">Later</UButton>
          <UButton variant="primary" @click="noCloseOpen = false">Agree</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom header</h3>
      <UButton @click="headerOpen = true">Open dialog</UButton>
      <UDialog v-model:open="headerOpen" label="Publish a new release" size="sm">
        <template #header>
          <div class="dialog-head">
            <strong>Publish a new release</strong>
            <span>v0.2.0 · pending review</span>
          </div>
        </template>
        <p class="demo-note">The header comes from the slot; the close button stays built in.</p>
        <template #footer>
          <UButton variant="secondary" @click="headerOpen = false">Cancel</UButton>
          <UButton variant="primary" @click="headerOpen = false">Submit</UButton>
        </template>
      </UDialog>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.dialog-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.dialog-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
