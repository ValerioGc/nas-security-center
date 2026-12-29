import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import EncryptionPage from '@/components/sections/EncryptionPage.vue';
import { askNasShell } from '@/services/nasShell';
import { setLocale } from '@/i18n';
import { saveFile } from '@/utils/saveFile';
import { cipherStatus, WORDS } from '@/tests/fixtures/encryption';

vi.mock('@/services/nasShell', () => ({ askNasShell: vi.fn() }));
vi.mock('@/utils/saveFile', () => ({ saveFile: vi.fn() }));

const PASSWORD = 'a password long enough';
let state = cipherStatus();
let answers: Record<string, unknown> = {};
const wrappers: ReturnType<typeof mount>[] = [];

async function page() {
  const wrapper = mount(EncryptionPage, { attachTo: document.body });
  wrappers.push(wrapper);
  await flushPromises();
  return wrapper;
}

const byTestId = (id: string) => document.querySelector<HTMLElement>(`[data-testid="${id}"]`);

async function type(id: string, value: string) {
  const field = byTestId(id) as HTMLInputElement | HTMLTextAreaElement;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  await flushPromises();
}

async function click(id: string) {
  byTestId(id)?.click();
  await flushPromises();
}

beforeEach(() => {
  vi.useFakeTimers();
  setLocale('it');
  state = cipherStatus();
  answers = {};
  vi.mocked(saveFile).mockReset();
  vi.mocked(askNasShell)
    .mockReset()
    .mockImplementation(async (type, payload) => {
      if (type === 'cipher-status') {
        return structuredClone(state) as never;
      }
      if (type === 'cipher-enable') {
        state.enabled = (payload as { enabled: boolean }).enabled;
        state.running = state.enabled;
      }
      if (type in answers) {
        const answer = answers[type];
        if (answer instanceof Error) {
          throw answer;
        }
        return answer as never;
      }
      return undefined as never;
    });
});

afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  document.body.innerHTML = '';
  vi.useRealTimers();
});

it('shows a placeholder while it reads the state of the engine', async () => {
  vi.mocked(askNasShell).mockImplementation(() => new Promise<never>(() => undefined));
  await page();
  expect(byTestId('encryption_loading')?.getAttribute('role')).toBe('status');
});

it('offers the installation, and explains when this installation cannot make it', async () => {
  state = cipherStatus({ installed: false, enabled: false, running: false, active: false });
  await page();
  expect(byTestId('encryption_not_installed')?.textContent).toContain('non installato');
  await click('encryption_install');
  expect(askNasShell).toHaveBeenCalledWith('cipher-install', undefined, 130000);

  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  state = cipherStatus({ installed: false, available: false });
  await page();
  expect(byTestId('encryption_not_installed')?.textContent).toContain(
    'non è disponibile in questa installazione',
  );
  expect((byTestId('encryption_install') as HTMLButtonElement).disabled).toBe(true);
});

it('follows the installation and shows why it failed', async () => {
  state = cipherStatus({ installed: false, operation: { phase: 'installing', error: null } });
  await page();
  expect(byTestId('operation_progress')?.textContent).toContain('Download e installazione');

  state = cipherStatus({
    installed: false,
    operation: { phase: '', error: 'the encryption engine did not start' },
  });
  await vi.advanceTimersByTimeAsync(2000);
  await flushPromises();
  expect(byTestId('encryption_error')?.textContent).toContain('non si è avviato');

  await click('encryption_retry');
  expect(askNasShell).toHaveBeenCalledWith('cipher-install', undefined, 130000);
});

it('starts an engine that did not start again, and shows the progress meanwhile', async () => {
  const failed = {
    running: false,
    operation: { phase: '', error: 'the installer of the encryption engine stopped' },
  };
  state = cipherStatus(failed);
  let finish: (value: unknown) => void = () => undefined;
  answers['cipher-enable'] = new Promise((resolve) => (finish = resolve));
  await page();
  expect(byTestId('encryption_error')?.textContent).toContain('si è interrotta');
  expect(byTestId('encryption_not_running')).toBeNull();

  await click('encryption_retry');
  expect(askNasShell).toHaveBeenCalledWith('cipher-enable', { enabled: true }, 130000);
  expect(byTestId('operation_progress')).not.toBeNull();
  expect(byTestId('encryption_error')).toBeNull();

  state = cipherStatus();
  finish(undefined);
  await flushPromises();
  expect(byTestId('operation_progress')).toBeNull();
  expect(byTestId('encryption_error')).toBeNull();
  expect(byTestId('encryption_keys')).not.toBeNull();
});

it('reads the state again after a request that failed', async () => {
  await page();
  answers['cipher-enable'] = new Error('no answer');
  await click('encryption_enabled');
  expect(byTestId('encryption_error')?.textContent).toContain('no answer');
  state = cipherStatus();
  await click('encryption_retry');
  expect(byTestId('encryption_error')).toBeNull();
});

it('turns the engine off and on, and says when it does not answer', async () => {
  await page();
  expect(byTestId('encryption_enabled_switch')?.title).toBe('Motore acceso');
  await click('encryption_enabled');
  expect(askNasShell).toHaveBeenCalledWith('cipher-enable', { enabled: false }, 130000);
  expect(byTestId('encryption_keys')).toBeNull();

  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  state = cipherStatus({ running: false });
  await page();
  expect(byTestId('encryption_not_running')).not.toBeNull();
});

it('activates with a password typed twice and shows the words once', async () => {
  state = cipherStatus({ active: false, recovery: null });
  answers['cipher-activate'] = { words: WORDS, recovery: 'AB12CD34' };
  await page();

  await type('encryption_activation_password', PASSWORD);
  await type('encryption_activation_confirm', 'something else entirely');
  expect(byTestId('encryption_activation_mismatch')).not.toBeNull();
  expect((byTestId('encryption_activate') as HTMLButtonElement).disabled).toBe(true);
  await type('encryption_activation_confirm', PASSWORD);
  await click('encryption_activate');
  expect(askNasShell).toHaveBeenCalledWith('cipher-activate', { password: PASSWORD }, 130000);

  const words = byTestId('encryption_words');
  expect(words?.querySelectorAll('li')).toHaveLength(24);
  expect(words?.textContent).toContain('word24');

  answers['cipher-recovery-key-file'] = 'RECOVERY KEY';
  document.querySelector<HTMLElement>('.modal_footer .action_button')?.click();
  await flushPromises();
  expect(saveFile).toHaveBeenCalledWith(
    'RECOVERY KEY',
    'nas-recovery-key.asc',
    'application/pgp-keys',
  );

  await click('encryption_to_verify');
  answers['cipher-check-recovery'] = new Error('phrase_mismatch');
  await type('encryption_verify_words', 'wrong words');
  await click('encryption_check_words');
  expect(byTestId('encryption_verify_error')?.textContent).toContain('non corrispondono');

  delete answers['cipher-check-recovery'];
  await type('encryption_verify_words', WORDS.join(' '));
  await click('encryption_check_words');
  expect(byTestId('encryption_verified')).not.toBeNull();
  await click('encryption_words_done');
  expect(byTestId('encryption_words')).toBeNull();
});

it('warns before closing the words without verifying them', async () => {
  state = cipherStatus({ active: false });
  answers['cipher-activate'] = { words: WORDS, recovery: 'AB12CD34' };
  await page();
  await type('encryption_activation_password', PASSWORD);
  await type('encryption_activation_confirm', PASSWORD);
  await click('encryption_activate');

  await click('encryption_skip');
  expect(byTestId('encryption_skip_warning')?.textContent).toContain('non vengono più mostrate');
  await click('encryption_skip_confirm');
  expect(byTestId('encryption_skip_warning')).toBeNull();
});

it('downloads the key files and checks the words of the recovery key', async () => {
  answers['cipher-key-file'] = 'DEFAULT KEY';
  answers['cipher-recovery-key-file'] = 'RECOVERY KEY';
  await page();

  await click('encryption_download_default');
  expect(saveFile).toHaveBeenCalledWith(
    'DEFAULT KEY',
    'nas-default-key.asc',
    'application/pgp-keys',
  );

  expect(byTestId('encryption_recovery_words')).toBeNull();
  await click('encryption_enter_words');
  answers['cipher-check-recovery'] = new Error('phrase_mismatch');
  await type('encryption_recovery_words', 'wrong words');
  await click('encryption_check_recovery');
  expect(byTestId('encryption_recovery_error')?.textContent).toContain('non corrispondono');

  delete answers['cipher-check-recovery'];
  await type('encryption_recovery_words', WORDS.join(' '));
  await click('encryption_check_recovery');
  expect(askNasShell).toHaveBeenCalledWith(
    'cipher-check-recovery',
    { words: WORDS.join(' ') },
    130000,
  );
  expect(byTestId('encryption_recovery_ok')).not.toBeNull();
  await click('encryption_download_recovery');
  expect(saveFile).toHaveBeenCalledWith(
    'RECOVERY KEY',
    'nas-recovery-key.asc',
    'application/pgp-keys',
  );
});

it('changes the password of the default key and says so', async () => {
  await page();
  expect(byTestId('encryption_password')).toBeNull();
  await click('encryption_edit_password');
  await type('encryption_current_password', 'the old password');
  await type('encryption_new_password', PASSWORD);
  await type('encryption_new_confirm', PASSWORD);
  answers['cipher-change-password'] = new Error('wrong_password');
  await click('encryption_change_password');
  expect(byTestId('encryption_password_error')?.textContent).toContain('Password errata.');
  delete answers['cipher-change-password'];
  await click('encryption_change_password');

  expect(askNasShell).toHaveBeenCalledWith(
    'cipher-change-password',
    { current: 'the old password', new: PASSWORD },
    130000,
  );
  expect(byTestId('encryption_password_changed')).not.toBeNull();
  expect(byTestId('encryption_password')).toBeNull();
  expect(byTestId('encryption_error')).toBeNull();

  await click('encryption_edit_password');
  expect((byTestId('encryption_current_password') as HTMLInputElement).value).toBe('');
  expect(byTestId('encryption_password_changed')).toBeNull();
});

it('removes the engine only after a confirmation', async () => {
  await page();
  await click('encryption_remove');
  expect(askNasShell).not.toHaveBeenCalledWith('cipher-remove', undefined, 130000);
  expect(document.body.textContent).toContain('le chiavi restano sul NAS');
  await click('encryption_remove_confirm');
  expect(askNasShell).toHaveBeenCalledWith('cipher-remove', undefined, 130000);
  expect(byTestId('encryption_remove_confirm')).toBeNull();
});

it('lists the keys of the backup rules and removes one with its password', async () => {
  let keys = [
    { key: 'nas-backup-manager-b1', app: 'nas-backup-manager', name: 'Backup Manager' },
    { key: 'gone-app-x', app: null, name: null },
  ];
  vi.mocked(askNasShell).mockImplementation(async (type, payload) => {
    if (type === 'cipher-status') {
      return structuredClone(state) as never;
    }
    if (type === 'cipher-rule-keys') {
      return structuredClone(keys) as never;
    }
    if (type === 'cipher-remove-rule-key') {
      const { key, password } = payload as { key: string; password: string };
      if (password !== PASSWORD) {
        throw new Error('wrong_password');
      }
      keys = keys.filter((item) => item.key !== key);
    }
    return undefined as never;
  });
  await page();

  const rows = document.querySelectorAll('[data-testid="encryption_rule_key"]');
  expect(rows).toHaveLength(2);
  expect(rows[0]?.textContent).toContain('Backup Manager');
  expect(rows[1]?.textContent).toContain('Applicazione non più installata');

  rows[1]?.querySelector<HTMLButtonElement>('[data-testid="encryption_rule_key_remove"]')?.click();
  await flushPromises();
  expect(document.body.textContent).toContain('Password della regola');
  await type('password_confirm_input', 'not the password');
  await click('password_confirm_submit');
  expect(byTestId('password_confirm_error')?.textContent).toBe('Password errata.');

  await type('password_confirm_input', PASSWORD);
  await click('password_confirm_submit');
  expect(askNasShell).toHaveBeenCalledWith(
    'cipher-remove-rule-key',
    { key: 'gone-app-x', password: PASSWORD },
    130000,
  );
  expect(document.querySelectorAll('[data-testid="encryption_rule_key"]')).toHaveLength(1);
  expect(byTestId('password_confirm')).toBeNull();

  keys = [];
  await click('encryption_rule_key_remove');
  await click('password_confirm_submit');
  await type('password_confirm_input', PASSWORD);
  await click('password_confirm_submit');
  expect(byTestId('encryption_rule_keys_empty')).not.toBeNull();
});
