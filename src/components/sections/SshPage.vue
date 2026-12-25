<script setup lang="ts">

import { computed, ref, watch } from 'vue';
import { useI18n } from '@/i18n';
import { useSsh } from '@/composables/useSsh';
import { failureMessage } from '@/utils/failureMessage';
import { NasSwitch } from '@valeriogc/nas-base-app';

import CommonModal from '@/components/common/CommonModal.vue';
import DetailGrid, { type Detail } from '@/components/common/DetailGrid.vue';
import StatusBadge from '@/components/common/StatusBadge.vue';
import PasswordConfirm from '@/components/devices/PasswordConfirm.vue';

type Change = 'enable' | 'keys' | 'password';

const { t } = useI18n();
const { status, loading, busy, error, load, enable, disable } = useSsh();

const shown = ref(false);
const keysShown = ref(false);
const change = ref<Change | null>(null);
const refused = ref('');

const address = window.location.hostname.replace(/^\[|\]$/g, '');
const target = computed(() => `${status.value?.admin}@${address}`);
const manageable = computed(() => Boolean(status.value?.available && status.value.admin));

const state = computed(() => {
  if (busy.value) {
    return 'busy';
  }
  if (status.value?.problem) {
    return 'problem';
  }

  return status.value?.enabled ? 'active' : 'off';
});

const details = computed<Detail[]>(() => [
  {
    label: t.value.ssh.user,
    value: status.value?.admin ?? t.value.ssh.userUnknown,
    testid: 'ssh_user',
  },
  { label: t.value.ssh.scope, value: t.value.ssh.scopeValue },
  { label: t.value.ssh.port, value: t.value.ssh.portValue },
]);

const keysLocked = computed(
  () => !status.value?.enabled || (!status.value.keysOnly && status.value.keys === 0),
);

const dialog = computed(() => {
  const ssh = t.value.ssh;
  if (change.value === 'keys') {
    return { title: ssh.keysTitle, note: ssh.keysNote };
  }
  if (change.value === 'password') {
    return { title: ssh.passwordTitle, note: ssh.passwordNote };
  }

  const note = ssh.enableNote.replace('{user}', status.value?.admin ?? '');
  return {
    title: ssh.enableTitle,
    note: status.value?.installed ? note : `${note} ${ssh.installNote}`,
  };
});

const asking = computed({
  get: () => change.value !== null,
  set: (open: boolean) => {
    if (!open) {
      change.value = null;
      follow();
    }
  },
});

/** Puts the switches back to what the NAS says. */
function follow() {
  shown.value = status.value?.enabled ?? false;
  keysShown.value = status.value?.keysOnly ?? false;
}

function ask(wanted: Change) {
  refused.value = '';
  change.value = wanted;
}

async function toggle(enabled: boolean) {
  if (enabled) {
    ask('enable');
    return;
  }

  await disable();
  follow();
}

async function confirm(password: string) {
  const keysOnly =
    change.value === 'enable' ? Boolean(status.value?.keysOnly) : change.value === 'keys';
  refused.value = '';
  try {
    await enable(keysOnly, password);
    asking.value = false;
  } catch (cause) {
    const reason = failureMessage(cause, t.value);
    if (asking.value) {
      refused.value = reason;
    } else {
      error.value = reason;
    }
  }
}

watch(status, () => {
  if (!asking.value) {
    follow();
  }
});

</script>

<template>
  <section :aria-label="t.sections.ssh">
    <header class="page_header">
      <h1>{{ t.sections.ssh }}</h1>
      <p>{{ t.ssh.intro }}</p>
    </header>

    <p v-if="error" class="alert ssh_error" role="alert" data-testid="ssh_error">
      <span class="alert_message">{{ error }}</span>
      <button type="button" class="action_button" :disabled="loading" @click="load">
        {{ t.retry }}
      </button>
    </p>

    <output v-if="loading && !status" class="muted">{{ t.loading }}</output>

    <template v-if="status">
      <div class="surface_card page_panel" data-testid="ssh_panel">
        <div class="ssh_head">
          <NasSwitch
            v-model="shown"
            :label="t.ssh.enable"
            :disabled="busy || (!manageable && !status.enabled)"
            testid="ssh_enabled"
            @update:model-value="toggle"
          />
          <StatusBadge :state="state" :label="t.ssh.states[state]" testid="ssh_state" />
        </div>
        <p class="muted">{{ t.ssh.note }}</p>

        <p v-if="!status.available" class="alert alert_warning" data-testid="ssh_unavailable">
          {{ t.ssh.unavailable }}
        </p>
        <template v-else>
          <DetailGrid :label="t.ssh.details" :details="details" testid="ssh_details" />
          <p v-if="!status.admin" class="alert alert_warning" data-testid="ssh_admin_unknown">
            {{ t.ssh.adminUnknown }}
          </p>
        </template>

        <output v-if="busy" class="muted" data-testid="ssh_applying">{{ t.ssh.applying }}</output>
        <p v-if="status.problem" class="alert alert_warning" role="alert" data-testid="ssh_problem">
          {{ t.ssh.problems[status.problem] }}
        </p>

        <template v-if="status.enabled && status.admin">
          <p class="ssh_label">{{ t.ssh.command }}</p>
          <code class="ssh_command" data-testid="ssh_command">ssh {{ target }}</code>
          <p class="muted" data-testid="ssh_address_note">
            {{ t.ssh.addressNote }} {{ t.ssh.addressRules }}
          </p>
          <p v-if="!status.keysOnly" class="muted">{{ t.ssh.commandNote }}</p>
          <p class="alert alert_warning" role="note" data-testid="ssh_warning">
            {{ status.keysOnly ? t.ssh.warningKeys : t.ssh.warning }}
          </p>
        </template>
      </div>

      <div v-if="manageable" class="surface_card page_panel" data-testid="ssh_keys">
        <NasSwitch
          v-model="keysShown"
          :label="t.ssh.keysOnly"
          :disabled="busy || keysLocked"
          testid="ssh_keys_only"
          @update:model-value="ask($event ? 'keys' : 'password')"
        />
        <p class="muted">{{ t.ssh.keysOnlyNote }}</p>
        <div class="ssh_head">
          <strong data-testid="ssh_keys_count">
            {{ t.ssh.keysCount.replace('{count}', String(status.keys)) }}
          </strong>
          <button
            type="button"
            class="action_button"
            :disabled="loading || busy"
            data-testid="ssh_refresh"
            @click="load"
          >
            {{ t.refresh }}
          </button>
        </div>
        <template v-if="!status.keysOnly">
          <p class="muted">{{ status.enabled ? t.ssh.keysSetup : t.ssh.keysSetupClosed }}</p>
          <template v-if="status.enabled">
            <code class="ssh_command">ssh-keygen -t ed25519</code>
            <code class="ssh_command">ssh-copy-id {{ target }}</code>
          </template>
        </template>
      </div>
    </template>

    <CommonModal v-if="asking" v-model="asking" :title="dialog.title">
      <PasswordConfirm
        :note="dialog.note"
        :action="t.confirm"
        :busy="busy"
        :error="refused"
        @confirm="confirm"
        @cancel="asking = false"
      />
      <output v-if="busy" class="muted">{{ t.ssh.applying }}</output>
    </CommonModal>
  </section>
</template>

<style scoped lang="scss">

.ssh_error {
  @extend %fx_between;
  gap: 12px;
  margin-bottom: 20px;
}

.ssh_head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ssh_label {
  margin: 0;
  font-weight: 600;
}

.ssh_command {
  display: block;
  padding: 12px 14px;
  border: 1px solid var(--nas-border);
  border-radius: 9px;
  background: var(--nas-sunken);
  overflow-wrap: anywhere;
  user-select: all;
}

</style>
