import { computed, ref } from 'vue';
import { askNasShell } from '@/services/nasShell';
import type {
  AccessRestriction,
  AccessRule,
  AccessSettings,
  DiscoverySettings,
  DiscoveryStatus,
  NewAccessRule,
  SignInPolicy,
} from '@/types';

const ATTEMPTS = { min: 1, max: 20 };
const LOCK_MINUTES = { min: 1, max: 1440 };

function within(value: number, bounds: { min: number; max: number }) {
  return Number.isInteger(value) && value >= bounds.min && value <= bounds.max;
}

function reason(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

/**
 * State of the access section. Settings and lockout policy are saved together, discovery on its own
 * because it toggles a firewall port.
 */
export function useAccess() {
  const settings = ref<AccessSettings | null>(null);
  const policy = ref<SignInPolicy | null>(null);
  const discovery = ref<DiscoverySettings | null>(null);
  const discoveryStatus = ref<DiscoveryStatus | null>(null);
  const rules = ref<AccessRule[]>([]);
  const restriction = ref<AccessRestriction | null>(null);
  const stored = ref('');
  const storedPolicy = ref('');

  const loading = ref(false);
  const error = ref('');
  const policyUnavailable = ref(false);
  const saving = ref(false);
  const ruleBusy = ref(false);
  const ruleError = ref('');
  const discoveryBusy = ref(false);
  const discoveryError = ref('');

  const settingsChanged = computed(
    () => settings.value !== null && JSON.stringify(settings.value) !== stored.value,
  );
  const policyChanged = computed(
    () => policy.value !== null && JSON.stringify(policy.value) !== storedPolicy.value,
  );
  const policyValid = computed(
    () =>
      policy.value === null ||
      (within(policy.value.attempts, ATTEMPTS) && within(policy.value.lockMinutes, LOCK_MINUTES)),
  );
  const changed = computed(
    () => (settingsChanged.value || policyChanged.value) && policyValid.value,
  );

  function keepSettings(value: AccessSettings) {
    settings.value = { ...value };
    stored.value = JSON.stringify(value);
  }

  function keepPolicy(value: SignInPolicy) {
    policy.value = { ...value };
    storedPolicy.value = JSON.stringify(value);
  }

  async function loadPolicy() {
    try {
      keepPolicy(await askNasShell<SignInPolicy>('sign-in-policy'));
      policyUnavailable.value = false;
    } catch {
      policy.value = null;
      policyUnavailable.value = true;
    }
  }

  async function loadDiscoveryStatus() {
    try {
      discoveryStatus.value = await askNasShell<DiscoveryStatus>('discovery-status');
    } catch {
      discoveryStatus.value = null;
    }
  }

  async function loadDiscovery() {
    try {
      const [settings] = await Promise.all([
        askNasShell<DiscoverySettings>('discovery-settings'),
        loadDiscoveryStatus(),
      ]);
      discovery.value = settings;
      discoveryError.value = '';
    } catch (cause) {
      discovery.value = null;
      discoveryError.value = reason(cause);
    }
  }

  /** Never awaited at first, because an older launcher leaves the request without an answer. */
  async function loadRestriction() {
    try {
      restriction.value = await askNasShell<AccessRestriction>('access-restriction');
    } catch {
      restriction.value = null;
    }
  }

  async function load() {
    loading.value = true;
    error.value = '';
    void loadRestriction();
    try {
      const [current, listed] = await Promise.all([
        askNasShell<AccessSettings>('access-settings'),
        askNasShell<AccessRule[]>('access-rules'),
        loadPolicy(),
        loadDiscovery(),
      ]);
      keepSettings(current);
      rules.value = listed;
    } catch (cause) {
      error.value = reason(cause);
    } finally {
      loading.value = false;
    }
  }

  async function saveSettings(input: AccessSettings) {
    const result = await askNasShell<AccessSettings>('save-access-settings', input);
    stored.value = JSON.stringify(result);
    if (JSON.stringify(settings.value) === JSON.stringify(input)) {
      settings.value = { ...result };
    }
  }

  async function savePolicy(input: SignInPolicy) {
    const result = await askNasShell<SignInPolicy>('save-sign-in-policy', input);
    storedPolicy.value = JSON.stringify(result);
    if (JSON.stringify(policy.value) === JSON.stringify(input)) {
      policy.value = { ...result };
    }
    policyUnavailable.value = false;
  }

  /** Saves valid changes in order, keeping edits made while a request is in flight. */
  async function save() {
    if (!changed.value || saving.value) {
      return;
    }
    saving.value = true;
    error.value = '';
    try {
      while (changed.value) {
        if (settingsChanged.value && settings.value) {
          await saveSettings({ ...settings.value });
        }
        if (policyChanged.value && policy.value && policyValid.value) {
          await savePolicy({ ...policy.value });
        }
      }
    } catch (cause) {
      error.value = reason(cause);
    } finally {
      saving.value = false;
    }
  }

  /** Saves the discovery setting and reverts the switch when the launcher refuses it. */
  async function saveDiscovery(enabled: boolean) {
    discoveryBusy.value = true;
    discoveryError.value = '';
    try {
      discovery.value = await askNasShell<DiscoverySettings>('save-discovery-settings', {
        enabled,
      });
    } catch (cause) {
      discovery.value = { enabled: !enabled };
      discoveryError.value = reason(cause);
    } finally {
      await loadDiscoveryStatus();
      discoveryBusy.value = false;
    }
  }

  async function changeRules(run: () => Promise<AccessRule[]>) {
    ruleBusy.value = true;
    ruleError.value = '';
    try {
      rules.value = await run();
      if (restriction.value) {
        await loadRestriction();
      }
      return true;
    } catch (cause) {
      ruleError.value = reason(cause);
      return false;
    } finally {
      ruleBusy.value = false;
    }
  }

  const addRule = (rule: NewAccessRule) =>
    changeRules(() => askNasShell<AccessRule[]>('add-access-rule', rule));

  const removeRule = (rule: AccessRule) =>
    changeRules(() => askNasShell<AccessRule[]>('remove-access-rule', { id: rule.id }));

  /** Turns every rule on or off and reads the state again when the launcher refuses. */
  async function saveRestriction(enabled: boolean) {
    ruleBusy.value = true;
    ruleError.value = '';
    try {
      restriction.value = await askNasShell<AccessRestriction>('save-access-restriction', {
        enabled,
      });
    } catch (cause) {
      ruleError.value = reason(cause);
      await loadRestriction();
    } finally {
      ruleBusy.value = false;
    }
  }

  return {
    settings,
    policy,
    discovery,
    discoveryStatus,
    rules,
    restriction,
    loading,
    error,
    policyUnavailable,
    ruleBusy,
    ruleError,
    discoveryBusy,
    discoveryError,
    changed,
    policyValid,
    load,
    save,
    saveDiscovery,
    addRule,
    removeRule,
    saveRestriction,
  };
}
