import { flushPromises, mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { encryptionFailure, useEncryption } from '@/composables/useEncryption';
import { messages, setLocale } from '@/i18n';
import { askNasShell } from '@/services/nasShell';
import { cipherStatus } from '@/tests/fixtures/encryption';

vi.mock('@/services/nasShell', () => ({ askNasShell: vi.fn() }));

let client: ReturnType<typeof useEncryption>;
const host = defineComponent({
  setup() {
    client = useEncryption();
    return () => null;
  },
});
const wrappers: ReturnType<typeof mount>[] = [];

beforeEach(() => {
  vi.useFakeTimers();
  setLocale('it');
  vi.mocked(askNasShell).mockReset().mockResolvedValue(cipherStatus());
});

afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  vi.useRealTimers();
});

async function mounted() {
  wrappers.push(mount(host));
  await flushPromises();
  return client;
}

it('translates the codes of the engine and passes the other reasons through', () => {
  const t = messages.it;
  expect(encryptionFailure(new Error('weak_password'), t)).toBe(t.encryption.errors.weakPassword);
  expect(encryptionFailure(new Error('phrase_mismatch'), t)).toBe(
    t.encryption.errors.phraseMismatch,
  );
  expect(
    encryptionFailure(new Error('the encryption engine is not answering: it is not running'), t),
  ).toBe(t.encryption.errors.notAnswering);
  expect(encryptionFailure(new Error('Launcher unavailable'), t)).toBe(t.launcherUnavailable);
  expect(encryptionFailure(new Error('disk full'), t)).toBe('disk full');
  expect(encryptionFailure('wrong_password', t)).toBe(t.encryption.errors.wrongPassword);
});

it('reads the state on mount and again every two seconds until it is gone', async () => {
  const encryption = await mounted();
  expect(encryption.status.value?.active).toBe(true);
  expect(askNasShell).toHaveBeenCalledTimes(1);

  await vi.advanceTimersByTimeAsync(2000);
  expect(askNasShell).toHaveBeenCalledTimes(2);
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  await vi.advanceTimersByTimeAsync(4000);
  expect(askNasShell).toHaveBeenCalledTimes(2);
});

it('gives back what the engine answered, or null with the reason when it refuses', async () => {
  const encryption = await mounted();
  const created = { words: ['one'], recovery: 'AB' };
  vi.mocked(askNasShell).mockResolvedValueOnce(created);
  expect(await encryption.activate('a password long enough')).toEqual(created);
  expect(askNasShell).toHaveBeenCalledWith(
    'cipher-activate',
    { password: 'a password long enough' },
    130000,
  );

  vi.mocked(askNasShell).mockRejectedValueOnce(new Error('wrong_password'));
  expect(await encryption.changePassword('old one', 'new one')).toBe(false);
  expect(encryption.error.value).toBe(messages.it.encryption.errors.wrongPassword);

  vi.mocked(askNasShell).mockRejectedValueOnce(new Error('not_active'));
  expect(await encryption.keyFile()).toBeNull();
  expect(encryption.error.value).toBe(messages.it.encryption.errors.notActive);
});

it('runs one request at a time and none while the machine is being changed', async () => {
  const encryption = await mounted();
  let finish: (value: unknown) => void = () => undefined;
  vi.mocked(askNasShell).mockImplementationOnce(() => new Promise((resolve) => (finish = resolve)));
  const first = encryption.enable(false);
  expect(encryption.busy.value).toBe(true);
  expect(await encryption.remove()).toBe(false);
  finish(undefined);
  expect(await first).toBe(true);

  vi.mocked(askNasShell).mockResolvedValue(
    cipherStatus({ operation: { phase: 'installing', error: null } }),
  );
  await encryption.load();
  expect(encryption.busy.value).toBe(true);
  expect(await encryption.install()).toBe(false);
});

it('keeps the reason when the state cannot be read', async () => {
  vi.mocked(askNasShell).mockRejectedValue(new Error('Launcher unavailable'));
  const encryption = await mounted();
  expect(encryption.status.value).toBeNull();
  expect(encryption.error.value).toBe(messages.it.launcherUnavailable);
});

it('drops an answer that arrives once the page is gone', async () => {
  let answer: (value: unknown) => void = () => undefined;
  let refuse: (reason: Error) => void = () => undefined;
  vi.mocked(askNasShell).mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));
  const encryption = await mounted();
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  answer(cipherStatus());
  await flushPromises();
  expect(encryption.status.value).toBeNull();

  vi.mocked(askNasShell).mockImplementationOnce(
    () => new Promise((_, reject) => (refuse = reject)),
  );
  const reading = encryption.load();
  refuse(new Error('Launcher unavailable'));
  await reading;
  expect(encryption.error.value).toBe('');
});

it('reads the keys of the rules, and none when the launcher cannot tell', async () => {
  const keys = [{ key: 'nas-backup-manager-b1', app: 'nas-backup-manager', name: 'Backup' }];
  const encryption = await mounted();
  vi.mocked(askNasShell).mockResolvedValueOnce(keys);
  await encryption.loadRuleKeys();
  expect(encryption.ruleKeys.value).toEqual(keys);

  vi.mocked(askNasShell).mockRejectedValueOnce(new Error('Launcher unavailable'));
  await encryption.loadRuleKeys();
  expect(encryption.ruleKeys.value).toEqual([]);

  vi.mocked(askNasShell).mockRejectedValueOnce(new Error('wrong_password'));
  await expect(encryption.removeRuleKey('nas-backup-manager-b1', 'x')).resolves.toBe(
    messages.it.encryption.errors.wrongPassword,
  );
});
