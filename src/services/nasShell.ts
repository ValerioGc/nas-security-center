import { toRaw } from 'vue';
import { createNasShell } from '@valeriogc/nas-base-app';

export type ShellRequest =
  | 'cipher-status'
  | 'cipher-install'
  | 'cipher-enable'
  | 'cipher-remove'
  | 'cipher-activate'
  | 'cipher-check-recovery'
  | 'cipher-recovery-key-file'
  | 'cipher-key-file'
  | 'cipher-change-password'
  | 'cipher-rule-keys'
  | 'cipher-remove-rule-key'
  | 'mtls-state'
  | 'save-mtls'
  | 'devices'
  | 'add-device'
  | 'update-device'
  | 'renew-device'
  | 'revoke-device'
  | 'remove-device'
  | 'access-settings'
  | 'save-access-settings'
  | 'discovery-settings'
  | 'discovery-status'
  | 'save-discovery-settings'
  | 'ssh-status'
  | 'enable-ssh'
  | 'disable-ssh'
  | 'access-rules'
  | 'add-access-rule'
  | 'remove-access-rule'
  | 'access-restriction'
  | 'save-access-restriction'
  | 'sign-in-policy'
  | 'save-sign-in-policy'
  | 'refused-sign-ins'
  | 'certificate'
  | 'https-settings'
  | 'save-https-settings'
  | 'save-certificate-names'
  | 'renew-certificate'
  | 'upload-certificate'
  | 'remove-custom-certificate';

const TIMEOUT_MS = 10000;

/** Single bridge to the launcher, including its context. */
export const shell = createNasShell({ timeoutMs: TIMEOUT_MS });

/** Rejects with the reported error, or when no reply arrives within `timeoutMs`. */
export async function askNasShell<T>(
  type: ShellRequest,
  payload?: unknown,
  timeoutMs = TIMEOUT_MS,
): Promise<T> {
  const plain: unknown = payload === undefined ? undefined : structuredClone(toRaw(payload));
  const answer = await shell.request(type, { payload: plain }, { timeoutMs }).catch(() => {
    throw new Error('Launcher unavailable');
  });
  if (!answer.success) {
    throw new Error(answer.error ?? 'Launcher unavailable');
  }
  return answer.data as T;
}
