import { UiloConfigProvider } from '@uilo/kit-config';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { alert, confirm, openDialog } from '../src';
import UDialog from '../src/UDialog.vue';

const options = { global: { stubs: { teleport: true } } };

describe('UDialog', () => {
  it('打开时渲染标题与插槽内容', () => {
    const wrapper = mount(UDialog, {
      ...options,
      props: { open: true, title: '安装应用' },
      slots: { default: '确认安装', footer: '操作' },
    });
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true);
    expect(wrapper.find('.u-dialog__title').text()).toBe('安装应用');
    expect(wrapper.find('.u-dialog__body').text()).toBe('确认安装');
    expect(wrapper.find('.u-dialog__footer').text()).toBe('操作');
  });

  it('关闭时不渲染', () => {
    const wrapper = mount(UDialog, { ...options, props: { open: false, title: '标题' } });
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);
  });

  it('支持宽度覆盖', () => {
    const wrapper = mount(UDialog, {
      ...options,
      props: { open: true, title: '标题', width: 640 },
    });
    const panel = wrapper.find('.u-popup__panel');
    expect(panel.attributes('style')).toContain('calc(640 * var(--uilo-unit))');
  });

  it('点击遮罩、按 Esc 都会请求关闭', async () => {
    const wrapper = mount(UDialog, { ...options, props: { open: true, title: '标题' } });
    await wrapper.find('.u-mask').trigger('click');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await wrapper.vm.$nextTick();
    const events = wrapper.emitted('update:open') ?? [];
    expect(events).toEqual([[false], [false]]);
    expect(wrapper.emitted('close')).toHaveLength(2);
  });

  it('可关闭遮罩与 Esc 行为', async () => {
    const wrapper = mount(UDialog, {
      ...options,
      props: {
        open: true,
        title: '标题',
        closeOnBackdrop: false,
        closeOnEscape: false,
      },
    });
    await wrapper.find('.u-mask').trigger('click');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:open')).toBeUndefined();
  });

  it('关闭按钮请求关闭并暴露根元素', async () => {
    const wrapper = mount(UDialog, { ...options, props: { open: true, title: '标题' } });
    const exposed = wrapper.vm as unknown as { root: HTMLElement | null };
    expect(exposed.root).toBe(wrapper.find('.u-popup').element);
    await wrapper.find('.u-dialog__close').trigger('click');
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
  });

  it('closable=false 且无标题时不渲染头部', () => {
    const wrapper = mount(UDialog, {
      ...options,
      props: { open: true, closable: false },
    });
    expect(wrapper.find('.u-dialog__header').exists()).toBe(false);
  });

  it('移除后根元素为空且请求关闭回退为外部事件', () => {
    const wrapper = mount(UDialog, { ...options, props: { open: true, title: '标题' } });
    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      requestClose: () => void;
    };
    wrapper.unmount();
    expect(exposed.root).toBeNull();
    expect(() => exposed.requestClose()).not.toThrow();
  });

  it('支持自定义头部插槽并转发离场事件', async () => {
    const wrapper = mount(UDialog, {
      ...options,
      props: { open: true },
      slots: { header: '自定义标题' },
    });
    expect(wrapper.find('.u-dialog__header').text()).toBe('自定义标题');
    await wrapper.setProps({ open: false });
    await vi.waitFor(() => expect(wrapper.emitted('closed')).toHaveLength(1), {
      timeout: 3000,
    });
  });
});

describe('openDialog', () => {
  it('函数式打开并关闭', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const handle = openDialog({ title: '标题', appendTo: target });
    await nextTick();
    expect(target.querySelector('.u-dialog')).not.toBeNull();
    handle.close();
    await vi.waitFor(() => expect(target.querySelector('.u-dialog')).toBeNull(), {
      timeout: 3000,
    });
  });
});

describe('openDialog options', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('字符串作为 message', async () => {
    const handle = openDialog('内容');
    await nextTick();
    expect(document.body.textContent).toContain('内容');
    handle.close();
  });

  it('支持 props、events、slots', async () => {
    const handle = openDialog({
      message: '主体',
      props: { title: '标题' },
      events: { close: () => undefined },
      slots: { footer: () => '自定义底部' },
      appendTo: document.body,
    });
    await nextTick();
    expect(document.body.textContent).toContain('标题');
    expect(document.body.textContent).toContain('主体');
    expect(document.body.textContent).toContain('自定义底部');
    handle.close();
  });

  it('alert 点击确认后 resolve', async () => {
    const promise = alert({ message: '提示', confirmText: '确定' });
    await nextTick();
    const button = Array.from(document.body.querySelectorAll('button')).find(
      (item) => item.textContent === '确定',
    );
    expect(button).toBeDefined();
    button!.click();
    await expect(promise).resolves.toBeUndefined();
  });

  it('confirm 确认 resolve(true)', async () => {
    const promise = confirm({ message: '确认?', confirmText: '是', cancelText: '否' });
    await nextTick();
    const button = Array.from(document.body.querySelectorAll('button')).find(
      (item) => item.textContent === '是',
    );
    button!.click();
    await expect(promise).resolves.toBe(true);
  });

  it('confirm 取消 resolve(false)', async () => {
    const promise = confirm({ message: '确认?', confirmText: '是', cancelText: '否' });
    await nextTick();
    const button = Array.from(document.body.querySelectorAll('button')).find(
      (item) => item.textContent === '否',
    );
    button!.click();
    await expect(promise).resolves.toBe(false);
  });

  it('openDialog 仅显示取消按钮时仍渲染底部操作', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const handle = openDialog({
      message: '内容',
      showCancel: true,
      showConfirm: false,
      cancelText: '取消',
      appendTo: target,
    });
    await nextTick();
    const labels = Array.from(target.querySelectorAll('button'))
      .map((item) => item.textContent?.trim())
      .filter(Boolean);
    expect(labels).toEqual(['取消']);
    handle.close();
    await vi.waitFor(() => expect(target.querySelector('.u-dialog')).toBeNull(), {
      timeout: 3000,
    });
    target.remove();
  });
});

describe('inline 预览', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('内联渲染在文档流中而非 body', () => {
    const wrapper = mount(UDialog, { props: { inline: true, open: false, title: '标题' } });
    expect(wrapper.find('.u-popup.is-inline').exists()).toBe(true);
    expect(document.body.querySelector('.u-dialog')).toBeNull();
    wrapper.unmount();
  });
});

describe('UDialog subComponents API', () => {
  it('subComponents 配置内部弹层与事件，ref 暴露 popup', async () => {
    const onClose = vi.fn();
    const wrapper = mount(UDialog, {
      ...options,
      props: {
        open: true,
        title: '标题',
        subComponents: {
          popup: {
            props: { width: 640, panelClass: 'custom-dialog-panel' },
            events: { close: onClose },
          },
        },
      },
    });
    const panel = wrapper.find('.u-popup__panel').element as HTMLElement;
    expect(panel.style.width).toBe('calc(640 * var(--uilo-unit))');
    expect(panel.classList.contains('custom-dialog-panel')).toBe(true);

    await wrapper.find('.u-mask').trigger('click');
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));

    const exposed = wrapper.vm as unknown as {
      subComponents: { popup: { requestClose: () => void } | null };
    };
    expect(exposed.subComponents.popup).toBeTruthy();
    exposed.subComponents.popup?.requestClose();
    expect(wrapper.emitted('update:open')).toBeTruthy();
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UDialog, { open: true, title: '标题' }) },
    });
    expect(wrapper.find('.u-popup__panel--lg').exists()).toBe(true);
  });
});
