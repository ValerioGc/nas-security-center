<script setup lang="ts">

import { ref, watch } from 'vue';
import { useI18n } from '@/i18n';
import NewPassword from '@/components/encryption/NewPassword.vue';

interface Props {
  busy: boolean;
  /** Raised by the page once the engine took the new password */
  changed: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{ change: [current: string, next: string] }>();

const { t } = useI18n();
const current = ref('');
const next = ref('');

watch(
  () => props.changed,
  (changed) => {
    if (changed) {
      current.value = '';
      next.value = '';
    }
  },
);

function submit() {
  if (current.value && next.value) {
    emit('change', current.value, next.value);
  }
}

</script>

<template>
  <form class="surface_card page_panel" data-testid="encryption_password" @submit.prevent="submit">
    <h2>{{ t.encryption.passwordSection }}</h2>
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
    <p
      v-if="changed"
      class="alert alert_success"
      role="status"
      data-testid="encryption_password_changed"
    >
      {{ t.encryption.passwordChanged }}
    </p>
    <div class="app_toolbar">
      <button
        type="submit"
        class="action_button primary"
        :disabled="busy || !current || !next"
        data-testid="encryption_change_password"
      >
        {{ t.encryption.savePassword }}
      </button>
    </div>
  </form>
</template>
