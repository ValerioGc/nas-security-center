<script setup lang="ts">

import { useI18n } from '@/i18n';
import { NasIcon, NasModal } from '@valeriogc/nas-base-app';
import closeIcon from '@/assets/icons/close.svg?url';

interface Props {
  title: string;
  wide?: boolean;
  /** As tall as its content, for a short form or a confirmation */
  compact?: boolean;
}

withDefaults(defineProps<Props>(), { wide: false, compact: false });

const open = defineModel<boolean>({ required: true });

const { t } = useI18n();

</script>

<template>
  <NasModal v-if="open" :label="title" @close="open = false">
    <section class="modal surface_card" :class="{ modal_wide: wide, modal_compact: compact }">
      <div class="card_heading">
        <h2>{{ title }}</h2>
        <button type="button" class="close" :aria-label="t.close" @click="open = false">
          <NasIcon :svg="closeIcon" />
        </button>
      </div>

      <div class="modal_body">
        <slot></slot>
      </div>

      <div v-if="$slots.footer" class="modal_footer app_toolbar">
        <slot name="footer"></slot>
      </div>
    </section>
  </NasModal>
</template>

<style scoped lang="scss">

.modal {
  width: min(560px, 100%);
  padding: 0;
  color: inherit;

  &.modal_wide {
    width: min(820px, 100%);
  }
}

.surface_card.modal.modal_compact {
  height: auto;
}

.close {
  --app-icon-size: 20px;
  display: inline-grid;
  place-items: center;
  min-width: 32px;
  min-height: 32px;
  border: 0;
  background: transparent;
  color: var(--accent);
}

.modal_body {
  padding: 20px 24px;
}

.modal_footer {
  justify-content: flex-end;
  padding: 0 24px 20px;
}

</style>
