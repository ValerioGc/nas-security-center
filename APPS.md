# Contract of nas-security-center with the NAS launcher

The contract every application shares with the launcher (package, manifest, permissions, frame
protocol, launcher socket and providers) is `docs/development/external_apps/APPS.md` in the
nas-launcher repository, and the bridge is the one of `@valeriogc/nas-base-app`. This file keeps
only what is specific to nas-security-center, which builds and releases on its own.

## Identity

- id `nas-security-center`, category `system`, system application
- permissions none beyond the template

## Specific to this application

Only nas-security-center may ask about the access of the NAS: `{ nas: 1, type, requestId, payload? }` with `type` one of `access-settings`, `save-access-settings`, `access-rules`, `add-access-rule`, `remove-access-rule`, `sign-in-policy`, `save-sign-in-policy`, `refused-sign-ins`, `discovery-settings`, `save-discovery-settings`, `discovery-status`, for the HTTPS certificate `certificate`, `save-certificate-names`, `renew-certificate`, `upload-certificate`, `remove-custom-certificate`, `https-settings`, `save-https-settings`, and for the devices allowed in with mTLS `mtls-state`, `save-mtls`, `devices`, `add-device`, `update-device`, `renew-device`, `revoke-device` and `remove-device`. Where the payload carries the account password, as in every change of the certificate, of mTLS and in the issue of a device certificate, the shell checks it with the gateway and never passes it on. The shell answers `{ nas: 1, type: '<type>-result', requestId, success, data?, error? }` with the console's session, after checking the payload again; a malformed request gets no answer. The payload is plain data: a reactive object does not cross `postMessage`.

Only the registered `nas-security-center` frame can request `antivirus-status`,
`antivirus-enable` (`{ enabled }`), `antivirus-settings` (the settings document),
`antivirus-scan` (`{ kind: 'full' | 'quick' | 'file' | 'custom', paths: string[], skipUnchanged?:
boolean }`), `antivirus-quarantine`, `antivirus-restore`, `antivirus-delete` (`{ id }`),
`antivirus-forget` and `antivirus-update`. Requests use the
existing `{ nas: 1, type, requestId, payload }` envelope and `<type>-result` reply.
The shell validates them and uses its authenticated launcher client. Paths are absolute NAS
paths; the existing Explorer picker remains limited to NAS storage.

ClamAV is optional, disabled by default and absent from this app's manifest packages. Enabling
requests `clamav` and `clamav-freshclam` through the same package helper as Email. The launcher
persists settings, schedules jobs using the NAS timezone, reports operation status and records
notifications even when the app is closed. Machine operations require `NAS_APPS_MODE=real`.

The encryption section talks to the encryption engine `nas-cipher` through the same envelope. Only
the registered `nas-security-center` frame can request `cipher-status`, `cipher-install`,
`cipher-enable` (`{ enabled }`), `cipher-remove`, `cipher-activate` (`{ password }`),
`cipher-check-recovery` and `cipher-recovery-key-file` (`{ words }`), `cipher-key-file`,
`cipher-change-password` (`{ current, new }`), `cipher-rule-keys` and `cipher-remove-rule-key`. The
launcher installs, turns on, turns off and removes the engine through its own root unit, and passes
the rest on to the engine, which checks the passwords (14 characters at least) and the 24 words. The
words come back from `cipher-activate` once and are never stored by the launcher or by this
application. The key files are plain text in the OpenPGP armor, saved as `nas-default-key.asc` and
`nas-recovery-key.asc`. Errors of the engine arrive as codes (`weak_password`, `wrong_password`,
`invalid_phrase`, `phrase_mismatch` and the others), which the section translates. The removal keeps
the keys on the NAS.

The scheduler settings also read the existing `power-schedule`/`power-schedule-result` bridge,
shared by all apps. Enabled jobs during scheduled off intervals cannot be saved; a shutdown
or restart within 30 minutes is shown as a warning. Unreadable rules are reported explicitly.
`bootScan` and `shutdownScan` are independent `{ enabled, kind, paths }` settings, off by
default and validated again by the launcher and native helper. Their results are queued for
launcher notifications across OS restarts. See DEVELOPMENT.md for coverage commands.

The commands that check the repository are in [DEVELOPMENT.md](DEVELOPMENT.md).
