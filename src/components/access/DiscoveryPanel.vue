<script setup lang="ts">

import { computed } from 'vue';
import { useI18n } from '@/i18n';
import type { DiscoveryStatus } from '@/types';
import { NasSwitch } from '@valeriogc/nas-base-app';
import DetailGrid, { type Detail } from '@/components/common/DetailGrid.vue';
import StatusBadge from '@/components/common/StatusBadge.vue';

interface Props {
  status: DiscoveryStatus | null;
  busy: boolean;
}

const props = defineProps<Props>();
const enabled = defineModel<boolean>({ required: true });

const { t } = useI18n();

const silent = computed(() => enabled.value && props.status?.listening === false);
const notApplied = computed(() => props.status?.applied === false);

const state = computed(() => {
  if (silent.value || notApplied.value) {
    return 'problem';
  }

  return enabled.value ? 'active' : 'off';
});

const port = computed(() => String(props.status?.port ?? ''));

const responder = computed(() => {
  const listening = props.status?.listening;
  if (listening === null || listening === undefined) {
    return t.value.discoveryUnknown;
  }

  return listening ? t.value.discoveryListening : t.value.discoverySilent;
});

const firewall = computed(() => {
  const applied = props.status?.applied;
  if (applied === false) {
    return t.value.discoveryNotApplied;
  }
  if (applied === null || applied === undefined) {
    return t.value.discoveryUnknown;
  }

  return enabled.value ? t.value.discoveryOpen : t.value.discoveryClosed;
});

const details = computed<Detail[]>(() => [
  {
    label: t.value.discoveryPort,
    value: t.value.discoveryPortValue.replace('{port}', port.value),
    testid: 'access_discovery_port',
  },
  { label: t.value.discoveryScope, value: t.value.discoveryScopeValue },
  {
    label: t.value.discoveryResponder,
    value: responder.value,
    problem: silent.value,
    testid: 'access_discovery_responder',
  },
  {
    label: t.value.discoveryFirewall,
    value: firewall.value,
    problem: notApplied.value,
    testid: 'access_discovery_firewall',
  },
]);

</script>

<template>
  <div class="discovery_head">
    <NasSwitch
      v-model="enabled"
      :label="t.discovery"
      :disabled="busy"
      testid="access_discovery_enabled"
    />
    <StatusBadge :state="state" :label="t.discoveryStates[state]" testid="access_discovery_state" />
  </div>
  <p class="muted">{{ t.discoveryNote }}</p>

  <DetailGrid
    v-if="status"
    :label="t.discoveryDetails"
    :details="details"
    testid="access_discovery_details"
  />

  <p v-if="silent" class="alert alert_warning" role="note" data-testid="access_discovery_silent">
    {{ t.discoverySilentNote.replace('{port}', port) }}
  </p>
  <p
    v-if="notApplied"
    class="alert alert_warning"
    role="note"
    data-testid="access_discovery_not_applied"
  >
    {{ t.discoveryNotAppliedNote }}
  </p>
</template>

<style scoped lang="scss">

.discovery_head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

</style>
