import type { SshStatus } from '@/types';

export function sshStatus(changes: Partial<SshStatus> = {}): SshStatus {
  return {
    available: true,
    enabled: false,
    keysOnly: false,
    busy: false,
    installed: true,
    admin: 'valerio',
    keys: 0,
    problem: null,
    ...changes,
  };
}
