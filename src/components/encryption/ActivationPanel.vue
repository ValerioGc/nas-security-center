<script setup lang="ts">

import { ref } from 'vue';
import { useI18n } from '@/i18n';
import NewPassword from '@/components/encryption/NewPassword.vue';

defineProps<{ busy: boolean }>();

const emit = defineEmits<{ activate: [password: string] }>();

const { t } = useI18n();
const password = ref('');

function submit() {
  if (password.value) {
    emit('activate', password.value);
  }
}

</script>

<template>
  <form
    class="surface_card page_panel"
    data-testid="encryption_activation"
    @submit.prevent="submit"
  >
    <h2>{{ t.encryption.activation }}</h2>
    <p class="muted">{{ t.encryption.activationNote }}</p>
    <NewPassword
      v-model="password"
      :label="t.encryption.password"
      :confirm-label="t.encryption.passwordConfirm"
      :disabled="busy"
      testid="encryption_activation"
    />
    <div class="app_toolbar">
      <button
        type="submit"
        class="action_button primary"
        :disabled="busy || !password"
        data-testid="encryption_activate"
      >
        {{ t.encryption.activate }}
      </button>
    </div>
  </form>
</template>
