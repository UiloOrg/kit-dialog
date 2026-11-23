/** 内部组件透传清单。 */
export const internals = {
  popup: {
    component: 'UPopup',
    events: ['update:open', 'close', 'opened', 'closed'],
    slots: [],
    protectedProps: [
      'open',
      'appendTo',
      'position',
      'size',
      'inline',
      'label',
      'labelledby',
      'beforeClose',
    ],
    protectedSlots: ['default'],
  },
} as const;
