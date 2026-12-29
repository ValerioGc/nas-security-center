<script setup lang="ts">

import { ref } from 'vue';
import { useI18n } from '@/i18n';
import encryptionIcon from '@/assets/icons/encryption.svg?url';
import EmptyState from '@/components/common/EmptyState.vue';
import PasswordConfirm from '@/components/devices/PasswordConfirm.vue';
import type { CipherRuleKey } from '@/types';

interface Props {
  keys: CipherRuleKey[];
  /** Removes a key and gives back the reason of a refusal, empty once removed */
  remove: (key: string, password: string) => Promise<string>;
}

const props = defineProps<Props>();

const { t } = useI18n();
const removing = ref<string | null>(null);
const pending = ref(false);
const error = ref('');

function ask(key: string) {
  removing.value = key;
  error.value = '';
}

async function confirm(password: string) {
  if (!removing.value) {
    return;
  }
  pending.value = true;
  error.value = await props.remove(removing.value, password);
  pending.value = false;
  if (!error.value) {
    removing.value = null;
  }
}

</script>

<template>
  <div class="surface_card page_panel" data-testid="encryption_rule_keys">
    <h2>{{ t.encryption.ruleKeys }}</h2>
    <p class="muted">{{ t.encryption.ruleKeysNote }}</p>
    <EmptyState
      v-if="keys.length === 0"
      :svg="encryptionIcon"
      :title="t.encryption.noRuleKeys"
      testid="encryption_rule_keys_empty"
    />
    <ul v-else class="rule_keys">
      <li v-for="item in keys" :key="item.key" class="rule_key" data-testid="encryption_rule_key">
        <div class="key_row">
          <span>
            <strong>{{ item.name ?? t.encryption.appRemoved }}</strong>
            <span class="muted nas_selectable"> {{ item.key }}</span>
          </span>
          <button
            v-if="removing !== item.key"
            type="button"
            class="action_button danger"
            :disabled="pending"
            data-testid="encryption_rule_key_remove"
            @click="ask(item.key)"
          >
            {{ t.encryption.removeRuleKey }}
          </button>
        </div>
        <PasswordConfirm
          v-if="removing === item.key"
          :note="t.encryption.removeRuleKeyNote"
          :label="t.encryption.rulePassword"
          :action="t.encryption.removeRuleKey"
          :busy="pending"
          :error="error"
          @confirm="confirm"
          @cancel="removing = null"
        />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">

.rule_keys {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.key_row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

</style>
