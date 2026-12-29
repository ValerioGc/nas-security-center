<script setup lang="ts">

import { computed, ref, watch } from 'vue';
import { useI18n } from '@/i18n';
import { encryptionFailure, useEncryption } from '@/composables/useEncryption';
import type { CipherActivation } from '@/types';
import { saveFile } from '@/utils/saveFile';
import { NasSwitch } from '@valeriogc/nas-base-app';

import encryptionIcon from '@/assets/icons/encryption.svg?url';

import ActivationPanel from '@/components/encryption/ActivationPanel.vue';
import KeysPanel from '@/components/encryption/KeysPanel.vue';
import PasswordModal from '@/components/encryption/PasswordModal.vue';
import RecoveryKeyModal from '@/components/encryption/RecoveryKeyModal.vue';
import RuleKeysPanel from '@/components/encryption/RuleKeysPanel.vue';
import RecoveryWordsModal from '@/components/encryption/RecoveryWordsModal.vue';
import OperationProgress from '@/components/common/OperationProgress.vue';
import CommonModal from '@/components/common/CommonModal.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import PanelRow from '@/components/common/PanelRow.vue';

const KEY_TYPE = 'application/pgp-keys';

const { t } = useI18n();
const {
  status,
  ruleKeys,
  error,
  busy,
  retrying,
  retry,
  loadRuleKeys,
  removeRuleKey,
  install,
  enable,
  remove,
  activate,
  checkRecovery,
  recoveryKeyFile,
  keyFile,
  changePassword,
} = useEncryption();

const activation = ref<CipherActivation | null>(null);
const wordsOpen = ref(false);
const wordsVerified = ref(false);
const recoveryVerified = ref(false);
const passwordChanged = ref(false);
const removeOpen = ref(false);
const passwordOpen = ref(false);
const recoveryOpen = ref(false);

const working = computed(() => retrying.value || Boolean(status.value?.operation.phase));
const failure = computed(() => {
  const reason = status.value?.operation.error;
  return error.value || (reason ? encryptionFailure(reason, t.value) : '');
});
const ready = computed(() => Boolean(status.value?.running && status.value.active));

const enabled = computed({
  get: () => status.value?.enabled ?? false,
  set: (value: boolean) => void enable(value),
});

watch(ready, (isReady) => {
  if (isReady) {
    void loadRuleKeys();
  }
});

// Each window starts without the outcome of the last one, and leaves no failure behind.
watch([passwordOpen, recoveryOpen], () => {
  error.value = '';
  recoveryVerified.value = false;
});

// The words leave the page together with their window.
watch(wordsOpen, (open) => {
  if (!open) {
    activation.value = null;
    wordsVerified.value = false;
  }
});

function phaseLabel(phase: string) {
  return (
    t.value.encryption.phases[phase as keyof typeof t.value.encryption.phases] || t.value.loading
  );
}

async function start(password: string) {
  const created = await activate(password);
  if (created) {
    activation.value = created;
    wordsOpen.value = true;
  }
}

async function downloadRecovery(words: string) {
  const text = await recoveryKeyFile(words);
  if (text !== null) {
    saveFile(text, 'nas-recovery-key.asc', KEY_TYPE);
  }
}

async function downloadWords() {
  if (activation.value) {
    await downloadRecovery(activation.value.words.join(' '));
  }
}

async function downloadDefault() {
  const text = await keyFile();
  if (text !== null) {
    saveFile(text, 'nas-default-key.asc', KEY_TYPE);
  }
}

async function checkWords(words: string) {
  wordsVerified.value = await checkRecovery(words);
}

async function checkTyped(words: string) {
  recoveryVerified.value = false;
  recoveryVerified.value = await checkRecovery(words);
}

async function change(current: string, next: string) {
  passwordChanged.value = false;
  passwordChanged.value = await changePassword(current, next);
  if (passwordChanged.value) {
    passwordOpen.value = false;
  }
}

function editPassword() {
  passwordChanged.value = false;
  passwordOpen.value = true;
}

async function confirmRemove() {
  if (await remove()) {
    removeOpen.value = false;
  }
}

</script>

<template>
  <section :aria-label="t.sections.encryption">
    <header class="page_header">
      <h1>{{ t.sections.encryption }}</h1>
      <p>{{ t.encryption.intro }}</p>
    </header>

    <div v-if="failure && !working" class="alert encryption_alert" role="alert">
      <span class="alert_message" data-testid="encryption_error">
        {{ failure }}
      </span>
      <button type="button" class="action_button" data-testid="encryption_retry" @click="retry">
        {{ t.retry }}
      </button>
    </div>

    <EmptyState
      v-if="!status && !error"
      loading
      :title="t.encryption.loadingStatus"
      testid="encryption_loading"
    />

    <template v-if="status">
      <OperationProgress
        v-if="working"
        class="encryption_alert"
        :label="t.encryption.progress"
        :phase="phaseLabel(status.operation.phase)"
        :progress="null"
      />

      <EmptyState
        v-else-if="!status.installed"
        :svg="encryptionIcon"
        :title="t.encryption.notInstalled"
        :text="status.available ? t.encryption.notInstalledNote : t.encryption.unavailable"
        testid="encryption_not_installed"
      >
        <button
          type="button"
          class="action_button primary"
          :disabled="busy || !status.available"
          data-testid="encryption_install"
          @click="install"
        >
          {{ t.encryption.install }}
        </button>
      </EmptyState>

      <template v-else>
        <div class="surface_card page_panel" data-testid="encryption_engine">
          <PanelRow
            main
            :title="t.encryption.progress"
            :note="status.version ? t.encryption.version.replace('{version}', status.version) : ''"
          >
            <NasSwitch
              v-model="enabled"
              class="engine_switch"
              :label="t.encryption.enabled"
              :title="t.encryption.enabled"
              :disabled="busy"
              testid="encryption_enabled"
            />
          </PanelRow>
          <p v-if="!status.enabled" class="muted">{{ t.encryption.offNote }}</p>
          <p
            v-if="status.enabled && !status.running && !failure"
            class="alert alert_warning"
            data-testid="encryption_not_running"
          >
            {{ t.encryption.notRunning }}
          </p>
        </div>

        <ActivationPanel v-if="status.running && !status.active" :busy="busy" @activate="start" />

        <template v-if="ready">
          <KeysPanel
            :busy="busy"
            :changed="passwordChanged"
            @download-default="downloadDefault"
            @edit-password="editPassword"
            @enter-words="recoveryOpen = true"
          />
          <RuleKeysPanel :keys="ruleKeys" :remove="removeRuleKey" />
        </template>

        <div class="surface_card page_panel" data-testid="encryption_removal">
          <PanelRow main :title="t.encryption.removal" :note="t.encryption.removalNote">
            <button
              type="button"
              class="action_button danger"
              :disabled="busy"
              data-testid="encryption_remove"
              @click="removeOpen = true"
            >
              {{ t.encryption.remove }}
            </button>
          </PanelRow>
        </div>
      </template>
    </template>

    <RecoveryWordsModal
      v-if="activation"
      v-model="wordsOpen"
      :activation="activation"
      :busy="busy"
      :verified="wordsVerified"
      :error="error"
      @download="downloadWords"
      @check="checkWords"
    />

    <PasswordModal
      v-if="passwordOpen"
      v-model="passwordOpen"
      :busy="busy"
      :error="error"
      @change="change"
    />

    <RecoveryKeyModal
      v-if="recoveryOpen"
      v-model="recoveryOpen"
      :busy="busy"
      :verified="recoveryVerified"
      :error="error"
      @check="checkTyped"
      @download="downloadRecovery"
    />

    <CommonModal v-model="removeOpen" :title="t.encryption.remove" compact>
      <p>{{ t.encryption.removalNote }}</p>
      <template #footer>
        <button type="button" class="action_button" @click="removeOpen = false">
          {{ t.cancel }}
        </button>
        <button
          type="button"
          class="action_button danger"
          :disabled="busy"
          data-testid="encryption_remove_confirm"
          @click="confirmRemove"
        >
          {{ t.encryption.removeConfirm }}
        </button>
      </template>
    </CommonModal>
  </section>
</template>

<style scoped lang="scss">

.encryption_alert {
  margin-bottom: 20px;
}

// The tooltip shows the name of the switch, which stays there for screen readers.
.engine_switch :deep(.app_switch_label) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

</style>
