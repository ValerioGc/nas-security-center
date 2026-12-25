import type { Translations } from '@/i18n';

export function failureMessage(cause: unknown, t: Translations) {
  const reason = cause instanceof Error ? cause.message : String(cause);
  const known: Record<string, string> = {
    'the HTTPS port is already in use or unavailable': t.httpsPortUnavailable,
    'HTTPS settings could not be applied': t.httpsSaveFailed,
    'Launcher unavailable': t.launcherUnavailable,
    'wrong password': t.wrongPassword,
    'too many refused attempts': t.tooManyAttempts,
    'devices are unavailable': t.devicesUnavailable,
    'this is the device in use: act on it from another one': t.ownDevice,
    'this device has no certificate of the NAS: install one first': t.mtlsNeedsCertificate,
    ssh_admin: t.ssh.errors.admin,
    ssh_keys: t.ssh.errors.keys,
    ssh_install: t.ssh.errors.install,
    ssh_config: t.ssh.errors.config,
    ssh_override: t.ssh.errors.override,
    ssh_server: t.ssh.errors.server,
    ssh_filter: t.ssh.errors.filter,
  };
  return known[reason] ?? reason;
}
