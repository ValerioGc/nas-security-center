<script setup lang="ts">

import { ref, useId } from 'vue';
import { useI18n } from '@/i18n';
import CommonModal from '@/components/common/CommonModal.vue';
import NewPassword from '@/components/encryption/NewPassword.vue';

defineProps<{ busy: boolean; error: string }>();

const open = defineModel<boolean>({ required: true });

const emit = defineEmits<{ change: [current: string, next: string] }>();

const { t } = useI18n();
const form = useId();
const current = ref('');
const next = ref('');

function submit() {
  if (current.value && next.value) {
    emit('change', current.value, next.value);
  }
}

</script>

<template>
  <CommonModal v-model="open" :title="t.encryption.passwordSection" compact>
    <form
      :id="form"
      class="password_form"
      data-testid="encryption_password"
      @submit.prevent="submit"
    >
      <label class="field">
        {{ t.encryption.currentPassword }}
        <input
          v-model="current"
          type="password"
          maxlength="1024"
          autocomplete="current-password"
          :disabled="busy"
          data-testid="encryption_current_password"
        />
      </label>
      <NewPassword
        v-model="next"
        :label="t.encryption.newPassword"
        :confirm-label="t.encryption.newPasswordConfirm"
        :disabled="busy"
        testid="encryption_new"
      />
      <p v-if="error" class="alert" role="alert" data-testid="encryption_password_error">
        {{ error }}
      </p>
    </form>
    <template #footer>
      <button type="button" class="action_button" @click="open = false">{{ t.cancel }}</button>
      <button
        type="submit"
        class="action_button primary"
        :form="form"
        :disabled="busy || !current || !next"
        data-testid="encryption_change_password"
      >
        {{ t.encryption.savePassword }}
      </button>
    </template>
  </CommonModal>
</template>

<style scoped lang="scss">

.password_form {
  display: grid;
  gap: 16px;
}

</style>
