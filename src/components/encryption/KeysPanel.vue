<script setup lang="ts">

import { useI18n } from '@/i18n';
import { NasIcon } from '@valeriogc/nas-base-app';
import downloadIcon from '@/assets/icons/download.svg?url';
import PanelRow from '@/components/common/PanelRow.vue';

interface Props {
  busy: boolean;
  /** Raised by the page once the engine took the new password */
  changed: boolean;
}

defineProps<Props>();

const emit = defineEmits<{
  downloadDefault: [];
  editPassword: [];
  enterWords: [];
}>();

const { t } = useI18n();

</script>

<template>
  <div class="surface_card page_panel" data-testid="encryption_keys">
    <h2>{{ t.encryption.keys }}</h2>
    <p class="muted">{{ t.encryption.keysNote }}</p>

    <PanelRow class="key_part" :title="t.encryption.defaultKey" :note="t.encryption.defaultKeyNote">
      <button
        type="button"
        class="action_button"
        :disabled="busy"
        data-testid="encryption_edit_password"
        @click="emit('editPassword')"
      >
        {{ t.encryption.savePassword }}
      </button>
      <button
        type="button"
        class="action_button"
        :disabled="busy"
        data-testid="encryption_download_default"
        @click="emit('downloadDefault')"
      >
        <NasIcon :svg="downloadIcon" />
        {{ t.encryption.downloadDefault }}
      </button>
    </PanelRow>
    <p
      v-if="changed"
      class="alert alert_success"
      role="status"
      data-testid="encryption_password_changed"
    >
      {{ t.encryption.passwordChanged }}
    </p>

    <PanelRow class="key_part" :title="t.encryption.recovery" :note="t.encryption.recoveryNote">
      <button
        type="button"
        class="action_button"
        :disabled="busy"
        data-testid="encryption_enter_words"
        @click="emit('enterWords')"
      >
        {{ t.encryption.enterWords }}
      </button>
    </PanelRow>
  </div>
</template>

<style scoped lang="scss">

.key_part {
  margin-top: 4px;
  padding-top: 16px;
  border-top: 1px solid var(--nas-border);
}

</style>
