<script setup lang="ts">

import { ref } from 'vue';
import { useI18n } from '@/i18n';
import type { CipherActivation } from '@/types';
import CommonModal from '@/components/common/CommonModal.vue';

interface Props {
  activation: CipherActivation;
  busy: boolean;
  /** Raised by the page once the engine recognised the words typed again */
  verified: boolean;
  error: string;
}

defineProps<Props>();

const open = defineModel<boolean>({ required: true });

const emit = defineEmits<{ download: []; check: [words: string] }>();

const { t } = useI18n();
const step = ref<'words' | 'verify' | 'skip'>('words');
const typed = ref('');

</script>

<template>
  <CommonModal v-model="open" :title="t.encryption.words" wide>
    <template v-if="step === 'words'">
      <p class="alert alert_warning">{{ t.encryption.wordsNote }}</p>
      <ol class="recovery_words nas_selectable" data-testid="encryption_words">
        <li v-for="(word, index) in activation.words" :key="index">{{ word }}</li>
      </ol>
      <p class="muted">
        {{ t.encryption.recoveryFingerprint }}
        <code class="nas_selectable">{{ activation.recovery }}</code>
      </p>
    </template>

    <form v-else-if="step === 'verify'" class="verify_form" @submit.prevent="emit('check', typed)">
      <p class="muted">{{ t.encryption.verifyNote }}</p>
      <label class="field">
        {{ t.encryption.wordsField }}
        <textarea
          v-model="typed"
          rows="4"
          autocomplete="off"
          spellcheck="false"
          :disabled="busy || verified"
          data-testid="encryption_verify_words"
        ></textarea>
      </label>
      <p v-if="error" class="alert" role="alert" data-testid="encryption_verify_error">
        {{ error }}
      </p>
      <p
        v-if="verified"
        class="alert alert_success"
        role="status"
        data-testid="encryption_verified"
      >
        {{ t.encryption.verified }}
      </p>
    </form>

    <p v-else class="alert alert_warning" data-testid="encryption_skip_warning">
      {{ t.encryption.skipWarning }}
    </p>

    <template #footer>
      <template v-if="step === 'words'">
        <button type="button" class="action_button" :disabled="busy" @click="emit('download')">
          {{ t.encryption.downloadRecovery }}
        </button>
        <button
          type="button"
          class="action_button"
          data-testid="encryption_skip"
          @click="step = 'skip'"
        >
          {{ t.encryption.skip }}
        </button>
        <button
          type="button"
          class="action_button primary"
          data-testid="encryption_to_verify"
          @click="step = 'verify'"
        >
          {{ t.encryption.verifyWords }}
        </button>
      </template>
      <template v-else-if="step === 'verify'">
        <button type="button" class="action_button" :disabled="busy" @click="step = 'words'">
          {{ t.encryption.words }}
        </button>
        <button
          v-if="!verified"
          type="button"
          class="action_button primary"
          :disabled="busy || !typed.trim()"
          data-testid="encryption_check_words"
          @click="emit('check', typed)"
        >
          {{ t.encryption.check }}
        </button>
        <button
          v-else
          type="button"
          class="action_button primary"
          data-testid="encryption_words_done"
          @click="open = false"
        >
          {{ t.encryption.done }}
        </button>
      </template>
      <template v-else>
        <button type="button" class="action_button" @click="step = 'words'">
          {{ t.encryption.words }}
        </button>
        <button
          type="button"
          class="action_button danger"
          data-testid="encryption_skip_confirm"
          @click="open = false"
        >
          {{ t.encryption.skipConfirm }}
        </button>
      </template>
    </template>
  </CommonModal>
</template>

<style scoped lang="scss">

.recovery_words {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px 16px;
  margin: 16px 0;
  padding-left: 32px;
  font-family: ui-monospace, monospace;
  font-size: 15px;
}

.verify_form {
  display: grid;
  gap: 12px;
}

</style>
