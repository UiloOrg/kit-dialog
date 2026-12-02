import type {
  Props as UDialogProps,
  Emits as UDialogEmits,
  Slots as UDialogSlots,
} from './UDialog.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDialog?: UiloComponentDefault<UDialogProps, UDialogEmits, UDialogSlots>;
  }
}
