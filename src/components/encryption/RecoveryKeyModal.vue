<script setup lang="ts">

import { ref, useId } from 'vue';
import { useI18n } from '@/i18n';
import { NasIcon } from '@valeriogc/nas-base-app';
import downloadIcon from '@/assets/icons/download.svg?url';
import CommonModal from '@/components/common/CommonModal.vue';

interface Props {
  busy: boolean;
  /** Raised by the page once the engine recognised the words */
  verified: boolean;
  error: string;
}

defineProps<Props>();

const open = defineModel<boolean>({ required: true });

const emit = defineEmits<{ check: [words: string]; download: [words: string] }>();

const { t } = useI18n();
const form = useId();
const words = ref('');

function check() {
  if (words.value.trim()) {
    emit('check', words.value);
  }
}

</script>

<template>
  <CommonModal v-model="open" :title="t.encryption.recovery" compact>
    <form :id="form" class="words_form" @submit.prevent="check">
      <label class="field">
        {{ t.encryption.wordsField }}
        <textarea
          v-model="words"
          rows="4"
          autocomplete="off"
          spellcheck="false"
          :disabled="busy"
          data-testid="encryption_recovery_words"
        ></textarea>
      </label>
      <p v-if="error" class="alert" role="alert" data-testid="encryption_recovery_error">
        {{ error }}
      </p>
      <p
        v-else-if="verified"
        class="alert alert_success"
        role="status"
        data-testid="encryption_recovery_ok"
      >
        {{ t.encryption.verified }}
      </p>
    </form>
    <template #footer>
      <button
        type="submit"
        class="action_button"
        :form="form"
        :disabled="busy || !words.trim()"
        data-testid="encryption_check_recovery"
      >
        {{ t.encryption.check }}
      </button>
      <button
        type="button"
        class="action_button primary"
        :disabled="busy || !words.trim()"
        data-testid="encryption_download_recovery"
        @click="emit('download', words)"
      >
        <NasIcon :svg="downloadIcon" />
        {{ t.encryption.downloadRecovery }}
      </button>
    </template>
  </CommonModal>
</template>

<style scoped lang="scss">

.words_form {
  display: grid;
  gap: 16px;
}

</style>
