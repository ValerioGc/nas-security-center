<script setup lang="ts">

import { computed, ref, watch } from 'vue';
import { useI18n } from '@/i18n';
import { MIN_PASSWORD } from '@/composables/useEncryption';

interface Props {
  label: string;
  confirmLabel: string;
  disabled?: boolean;
  testid: string;
}

withDefaults(defineProps<Props>(), { disabled: false });

/** The password, empty until both fields agree and the first is long enough. */
const password = defineModel<string>({ required: true });

const { t } = useI18n();
const first = ref('');
const second = ref('');
const mismatch = computed(() => second.value.length > 0 && first.value !== second.value);

watch([first, second], () => {
  password.value =
    first.value.length >= MIN_PASSWORD && first.value === second.value ? first.value : '';
});

watch(password, (value) => {
  if (!value && first.value && first.value === second.value && first.value.length >= MIN_PASSWORD) {
    first.value = '';
    second.value = '';
  }
});

</script>

<template>
  <div class="new_password">
    <label class="field">
      {{ label }}
      <input
        v-model="first"
        type="password"
        maxlength="1024"
        autocomplete="new-password"
        :disabled="disabled"
        :data-testid="`${testid}_password`"
      />
    </label>
    <label class="field">
      {{ confirmLabel }}
      <input
        v-model="second"
        type="password"
        maxlength="1024"
        autocomplete="new-password"
        :disabled="disabled"
        :data-testid="`${testid}_confirm`"
      />
    </label>
    <p class="muted">{{ t.encryption.passwordRules.replace('{min}', String(MIN_PASSWORD)) }}</p>
    <p v-if="mismatch" class="alert" role="alert" :data-testid="`${testid}_mismatch`">
      {{ t.encryption.passwordMismatch }}
    </p>
  </div>
</template>

<style scoped lang="scss">

.new_password {
  display: grid;
  gap: 12px;
}

</style>
