<script setup lang="ts">

import { ref } from 'vue';
import { useI18n } from '@/i18n';
import { NasIcon } from '@valeriogc/nas-base-app';
import downloadIcon from '@/assets/icons/download.svg?url';

interface Props {
  busy: boolean;
  /** Raised by the page once the engine recognised the words */
  verified: boolean;
}

defineProps<Props>();

const emit = defineEmits<{
  downloadDefault: [];
  downloadRecovery: [words: string];
  checkRecovery: [words: string];
}>();

const { t } = useI18n();
const words = ref('');

</script>

<template>
  <div class="surface_card page_panel" data-testid="encryption_keys">
    <h2>{{ t.encryption.keys }}</h2>
    <p class="muted">{{ t.encryption.keysNote }}</p>
    <div class="key_row">
      <p class="muted">{{ t.encryption.defaultKeyNote }}</p>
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
    </div>

    <h3>{{ t.encryption.recovery }}</h3>
    <p class="muted">{{ t.encryption.recoveryNote }}</p>
    <label class="field">
      {{ t.encryption.wordsField }}
      <textarea
        v-model="words"
        rows="3"
        autocomplete="off"
        spellcheck="false"
        :disabled="busy"
        data-testid="encryption_recovery_words"
      ></textarea>
    </label>
    <p
      v-if="verified"
      class="alert alert_success"
      role="status"
      data-testid="encryption_recovery_ok"
    >
      {{ t.encryption.verified }}
    </p>
    <div class="app_toolbar">
      <button
        type="button"
        class="action_button"
        :disabled="busy || !words.trim()"
        data-testid="encryption_check_recovery"
        @click="emit('checkRecovery', words)"
      >
        {{ t.encryption.check }}
      </button>
      <button
        type="button"
        class="action_button"
        :disabled="busy || !words.trim()"
        data-testid="encryption_download_recovery"
        @click="emit('downloadRecovery', words)"
      >
        <NasIcon :svg="downloadIcon" />
        {{ t.encryption.downloadRecovery }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">

.key_row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

</style>
