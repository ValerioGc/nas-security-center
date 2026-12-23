import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n, type Translations } from '@/i18n';
import { askNasShell, type ShellRequest } from '@/services/nasShell';
import type { CipherActivation, CipherRuleKey, CipherStatus } from '@/types';
import { failureMessage } from '@/utils/failureMessage';

/** The shortest password the engine accepts. */
export const MIN_PASSWORD = 14;

/** Key derivation and changes to the machine take longer than an ordinary request. */
const SLOW_MS = 130000;
const POLL_MS = 2000;

const ENGINE_ERRORS = {
  weak_password: 'weakPassword',
  wrong_password: 'wrongPassword',
  already_active: 'alreadyActive',
  not_active: 'notActive',
  invalid_phrase: 'invalidPhrase',
  phrase_mismatch: 'phraseMismatch',
  key_not_found: 'keyNotFound',
} as const;

/** The text for a failure, the codes of the engine included. */
export function encryptionFailure(cause: unknown, t: Translations) {
  const reason = cause instanceof Error ? cause.message : String(cause);
  if (Object.hasOwn(ENGINE_ERRORS, reason)) {
    return t.encryption.errors[ENGINE_ERRORS[reason as keyof typeof ENGINE_ERRORS]];
  }
  if (reason.startsWith('the encryption engine is not answering')) {
    return t.encryption.errors.notAnswering;
  }
  return failureMessage(cause, t);
}

/**
 * State of the encryption section. The launcher installs, turns on and removes the engine, and
 * passes the rest on to it.
 */
export function useEncryption() {
  const { t } = useI18n();
  const status = ref<CipherStatus | null>(null);
  const ruleKeys = ref<CipherRuleKey[]>([]);
  const error = ref('');
  const pending = ref(false);
  const busy = computed(() => pending.value || Boolean(status.value?.operation.phase));
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;

  async function load() {
    try {
      const result = await askNasShell<CipherStatus>('cipher-status');
      if (!disposed) {
        status.value = result;
      }
    } catch (error_) {
      if (!disposed) {
        error.value = encryptionFailure(error_, t.value);
      }
    }
  }

  async function poll() {
    await load();
    if (!disposed) {
      timer = setTimeout(() => void poll(), POLL_MS);
    }
  }

  /** Runs one request at a time. Gives back what the launcher answered, or null on failure. */
  async function ask<T>(type: ShellRequest, payload?: unknown): Promise<{ value: T } | null> {
    if (busy.value) {
      return null;
    }
    pending.value = true;
    error.value = '';
    try {
      const value = await askNasShell<T>(type, payload, SLOW_MS);
      await load();
      return { value };
    } catch (error_) {
      error.value = encryptionFailure(error_, t.value);
      return null;
    } finally {
      pending.value = false;
    }
  }

  async function done(type: ShellRequest, payload?: unknown) {
    return (await ask(type, payload)) !== null;
  }

  async function value<T>(type: ShellRequest, payload?: unknown) {
    return (await ask<T>(type, payload))?.value ?? null;
  }

  async function loadRuleKeys() {
    try {
      const keys = await askNasShell<CipherRuleKey[] | null>('cipher-rule-keys');
      if (!disposed) {
        ruleKeys.value = Array.isArray(keys) ? keys : [];
      }
    } catch {
      ruleKeys.value = [];
    }
  }

  /** Removes the key of a rule. Gives back the reason of a refusal, empty once removed. */
  async function removeRuleKey(key: string, password: string) {
    try {
      await askNasShell('cipher-remove-rule-key', { key, password }, SLOW_MS);
      await loadRuleKeys();
      return '';
    } catch (error_) {
      return encryptionFailure(error_, t.value);
    }
  }

  onMounted(() => void poll());

  onUnmounted(() => {
    disposed = true;
    clearTimeout(timer);
  });

  return {
    status,
    ruleKeys,
    error,
    busy,
    load,
    loadRuleKeys,
    removeRuleKey,
    install: () => done('cipher-install'),
    enable: (enabled: boolean) => done('cipher-enable', { enabled }),
    remove: () => done('cipher-remove'),
    activate: (password: string) => value<CipherActivation>('cipher-activate', { password }),
    checkRecovery: (words: string) => done('cipher-check-recovery', { words }),
    recoveryKeyFile: (words: string) => value<string>('cipher-recovery-key-file', { words }),
    keyFile: () => value<string>('cipher-key-file'),
    changePassword: (current: string, next: string) =>
      done('cipher-change-password', { current, new: next }),
  };
}

export type Encryption = ReturnType<typeof useEncryption>;
