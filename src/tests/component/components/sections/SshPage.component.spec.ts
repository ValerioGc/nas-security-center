import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SshPage from '@/components/sections/SshPage.vue';
import { setLocale } from '@/i18n';
import { askNasShell } from '@/services/nasShell';
import { sshStatus } from '@/tests/fixtures/ssh';
import type { SshStatus } from '@/types';

vi.mock('@/services/nasShell', () => ({ askNasShell: vi.fn() }));

let answers: Record<string, unknown>;

async function opened(changes: Partial<SshStatus> = {}) {
  answers['ssh-status'] = sshStatus(changes);
  const wrapper = mount(SshPage, { attachTo: document.body });
  await flushPromises();
  return wrapper;
}

const byTestId = (id: string) => document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const checked = (id: string) => (byTestId(id) as HTMLInputElement).checked;
const locked = (id: string) => (byTestId(id) as HTMLInputElement).disabled;

async function confirmWith(password: string) {
  const input = byTestId('password_confirm_input') as HTMLInputElement;
  input.value = password;
  input.dispatchEvent(new Event('input'));
  await flushPromises();
  byTestId('password_confirm')?.dispatchEvent(new Event('submit'));
  await flushPromises();
}

beforeEach(() => {
  setLocale('it');
  answers = {};
  vi.mocked(askNasShell)
    .mockReset()
    .mockImplementation(async (type: string) => {
      const found = await answers[type];
      if (found instanceof Error) {
        throw found;
      }
      return found as never;
    });
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('the SSH section', () => {
  it('is off at first, and turns on only with the password of the account', async () => {
    const wrapper = await opened({ installed: false });
    expect(byTestId('ssh_state')?.textContent).toContain('Disattivato');
    expect(byTestId('ssh_command')).toBeNull();
    expect(locked('ssh_keys_only')).toBe(true);

    await wrapper.get('[data-testid="ssh_enabled"]').setValue(true);
    const dialog = document.querySelector('dialog');
    expect(dialog?.getAttribute('aria-label')).toBe('Attiva accesso SSH');
    expect(dialog?.textContent).toContain('valerio');
    expect(dialog?.textContent).toContain('installa il server SSH');

    answers['enable-ssh'] = sshStatus({ enabled: true });
    await confirmWith('secret');
    expect(askNasShell).toHaveBeenCalledWith(
      'enable-ssh',
      { keysOnly: false, password: 'secret' },
      expect.any(Number),
    );
    expect(document.querySelector('dialog')).toBeNull();
    expect(byTestId('ssh_state')?.textContent).toContain('Attivo');
    expect(byTestId('ssh_command')?.textContent).toBe(`ssh valerio@${window.location.hostname}`);
    expect(byTestId('ssh_address_note')?.textContent).toContain('indirizzo IP interno');
    expect(byTestId('ssh_address_note')?.textContent).toContain('indirizzi ammessi');
    expect(byTestId('ssh_warning')?.textContent).toContain('gestione completa del sistema');
    wrapper.unmount();
  });

  it('explains a refusal and puts the switch back when the person steps back', async () => {
    const wrapper = await opened();
    await wrapper.get('[data-testid="ssh_enabled"]').setValue(true);
    for (const [reason, text] of [
      ['wrong password', 'Password errata'],
      ['ssh_install', 'Server SSH non installato'],
      ['ssh_override', '/etc/ssh'],
    ] as const) {
      answers['enable-ssh'] = new Error(reason);
      await confirmWith('secret');
      expect(byTestId('password_confirm_error')?.textContent).toContain(text);
    }

    document.querySelector<HTMLElement>('[aria-label="Chiudi"]')?.click();
    await flushPromises();
    expect(checked('ssh_enabled')).toBe(false);
    wrapper.unmount();
  });

  it('turns off without a password, and says when it could not', async () => {
    const wrapper = await opened({ enabled: true });
    answers['disable-ssh'] = new Error('ssh_filter');
    answers['ssh-status'] = sshStatus({ problem: 'notClosed' });
    await wrapper.get('[data-testid="ssh_enabled"]').setValue(false);
    await flushPromises();
    expect(byTestId('ssh_error')?.textContent).toContain('firewall');
    expect(byTestId('ssh_state')?.textContent).toContain('Da verificare');
    expect(byTestId('ssh_problem')?.textContent).toContain('porta 22 accetta ancora');

    answers['disable-ssh'] = sshStatus();
    await wrapper.get('[data-testid="ssh_enabled"]').setValue(true);
    document.querySelector<HTMLElement>('[aria-label="Chiudi"]')?.click();
    await flushPromises();
    expect(document.querySelector('dialog')).toBeNull();
    wrapper.unmount();
  });

  it('accepts the keys alone only once the user has one, and goes back with the password', async () => {
    const wrapper = await opened({ enabled: true });
    expect(locked('ssh_keys_only')).toBe(true);
    expect(byTestId('ssh_keys')?.textContent).toContain('ssh-copy-id valerio@');

    answers['ssh-status'] = sshStatus({ enabled: true, keys: 1 });
    await wrapper.get('[data-testid="ssh_refresh"]').trigger('click');
    await flushPromises();
    expect(byTestId('ssh_keys_count')?.textContent).toContain('1');
    expect(locked('ssh_keys_only')).toBe(false);

    answers['enable-ssh'] = sshStatus({ enabled: true, keys: 1, keysOnly: true });
    await wrapper.get('[data-testid="ssh_keys_only"]').setValue(true);
    expect(document.querySelector('dialog')?.getAttribute('aria-label')).toBe(
      'Accetta solo chiavi SSH',
    );
    await confirmWith('secret');
    expect(vi.mocked(askNasShell).mock.lastCall?.[1]).toEqual({
      keysOnly: true,
      password: 'secret',
    });
    expect(byTestId('ssh_warning')?.textContent).toContain('chiavi autorizzate');
    expect(byTestId('ssh_keys')?.textContent).not.toContain('ssh-copy-id');

    await wrapper.get('[data-testid="ssh_keys_only"]').setValue(false);
    expect(document.querySelector('dialog')?.getAttribute('aria-label')).toBe(
      'Riattiva accesso con password',
    );
    await confirmWith('secret');
    expect(vi.mocked(askNasShell).mock.lastCall?.[1]).toMatchObject({ keysOnly: false });
    wrapper.unmount();
  });

  it('cannot be turned on without a known user or outside a NAS', async () => {
    const unknown = await opened({ admin: null });
    expect(locked('ssh_enabled')).toBe(true);
    expect(byTestId('ssh_user')?.textContent).toBe('Non riconosciuto');
    expect(byTestId('ssh_admin_unknown')).not.toBeNull();
    expect(byTestId('ssh_keys')).toBeNull();
    unknown.unmount();

    const elsewhere = await opened({ available: false, admin: null });
    expect(locked('ssh_enabled')).toBe(true);
    expect(byTestId('ssh_unavailable')).not.toBeNull();
    elsewhere.unmount();
  });

  it('says when the launcher does not answer, and reads again on request', async () => {
    answers['ssh-status'] = new Error('Launcher unavailable');
    const wrapper = mount(SshPage, { attachTo: document.body });
    await flushPromises();
    expect(byTestId('ssh_error')?.textContent).toContain('Il launcher non risponde.');
    expect(byTestId('ssh_panel')).toBeNull();

    answers['ssh-status'] = sshStatus();
    await wrapper.get('[data-testid="ssh_error"] button').trigger('click');
    await flushPromises();
    expect(byTestId('ssh_error')).toBeNull();
    expect(byTestId('ssh_panel')).not.toBeNull();
    wrapper.unmount();
  });

  it('shows a failure on the page when its dialog was closed meanwhile', async () => {
    const wrapper = await opened();
    let refuse: (reason: Error) => void = () => undefined;
    answers['enable-ssh'] = new Promise((resolve) => (refuse = resolve));
    await wrapper.get('[data-testid="ssh_enabled"]').setValue(true);
    await confirmWith('secret');
    expect(byTestId('ssh_state')?.textContent).toContain('Applicazione in corso');
    document.querySelector<HTMLElement>('[aria-label="Chiudi"]')?.click();
    await flushPromises();

    refuse(new Error('ssh_server'));
    await flushPromises();
    expect(byTestId('ssh_error')?.textContent).toContain('non si è avviato');
    expect(checked('ssh_enabled')).toBe(false);
    wrapper.unmount();
  });
});
