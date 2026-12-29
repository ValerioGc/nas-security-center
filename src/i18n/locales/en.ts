import type { it } from './it';

export const en: typeof it = {
  sectionsLabel: 'Sections',
  sections: {
    access: 'Access',
    ssh: 'SSH access',
    devices: 'Devices',
    certificates: 'Certificates',
    logs: 'Security log',
    encryption: 'Encryption',
  },
  loading: 'Loading',
  retry: 'Try again',
  save: 'Save',
  cancel: 'Cancel',
  add: 'Add',
  remove: 'Remove',
  increase: 'Increase',
  decrease: 'Decrease',
  close: 'Close',
  refresh: 'Refresh',
  launcherUnavailable: 'The launcher does not answer.',

  accessIntro:
    'Sign-in notifications, lockout of failed attempts and addresses allowed to reach the NAS.',
  notifyFailures: 'Notify failed access',
  notifyFailuresNote:
    'Every refused sign-in is recorded in the security log and notified with source address, wrong credential and date.',
  signInLock: 'Lock after failed attempts',
  signInLockNote:
    'Once the maximum number of failed attempts is reached, the source address is blocked for the configured duration.',
  signInLockAttempts: 'Attempts',
  signInLockMinutes: 'Lock duration (minutes)',
  signInLockUnavailable: 'The gateway is unavailable. Lockout settings are not accessible.',
  discovery: 'Network discovery (NAS Finder)',
  discoveryNote:
    'Lets NAS Finder find the NAS on the local network, without sharing account or sign-in data.',
  discoveryStates: { active: 'Active', off: 'Off', problem: 'Needs attention' },
  discoveryDetails: 'Discovery status',
  discoveryPort: 'Port',
  discoveryPortValue: 'UDP {port}',
  discoveryScope: 'Reachable from',
  discoveryScopeValue: 'Local network, IPv4',
  discoveryResponder: 'Responder',
  discoveryListening: 'Listening',
  discoverySilent: 'Not listening',
  discoveryFirewall: 'Firewall',
  discoveryOpen: 'Port open',
  discoveryClosed: 'Port closed',
  discoveryNotApplied: 'Change not applied',
  discoveryUnknown: 'Cannot be checked',
  discoverySilentNote:
    'The gateway is not listening on port {port}, so NAS Finder cannot find the NAS.',
  discoveryNotAppliedNote:
    'Firewall change not applied. To retry, the option has to be turned off and on again.',
  ssh: {
    intro: 'Connection from the terminal of another computer to work on the system of the NAS.',
    enable: 'SSH access',
    note: 'The access is reserved for the user who installed the NAS and stays on until it is turned off, also after a restart.',
    states: {
      active: 'Active',
      off: 'Off',
      problem: 'Needs attention',
      busy: 'Being applied',
    },
    details: 'SSH access status',
    user: 'User',
    userUnknown: 'Not recognised',
    scope: 'Reachable from',
    scopeValue: 'Local network only',
    port: 'Port',
    portValue: 'TCP 22',
    command: 'Connection command',
    addressNote:
      'Both the internal IP address of the NAS, for example 192.168.1.12, and its name on the local network, for example nas.local, are valid. Connections from the Internet are not accepted.',
    addressRules:
      'If the Access section contains allowed addresses, the computer to connect has to be included.',
    commandNote: 'The password requested is the one of the Debian user, not of the NAS account.',
    warning:
      'With SSH on, the password of the user gives full control of the system. Turning the access off at the end of the work is recommended.',
    warningKeys:
      'With SSH on, the authorised keys give full control of the system. Turning the access off at the end of the work is recommended.',
    keysOnly: 'SSH keys only',
    keysOnlyNote:
      'Turns the access with a password off and accepts only computers with an authorised key.',
    keysCount: 'Authorised keys: {count}',
    keysSetup:
      'The key is added from the computer to connect, with SSH on and access with a password. If the computer has no key yet, the first command creates it.',
    keysSetupClosed: 'The option can be changed while the SSH access is on.',
    enableTitle: 'Turn on SSH access',
    enableNote:
      'The user {user} will be able to connect from the local network. The account password is required.',
    installNote:
      'The first activation installs the SSH server of Debian and can take a few minutes.',
    keysTitle: 'Accept SSH keys only',
    keysNote:
      'Access with a password will no longer be accepted. The account password is required.',
    passwordTitle: 'Turn access with a password back on',
    passwordNote:
      'Access will be possible with the password of the user again. The account password is required.',
    applying: 'Being applied. The operation can take a few minutes.',
    unavailable: 'SSH cannot be managed on this installation.',
    adminUnknown:
      'The user who installed the NAS was not recognised. The SSH access cannot be turned on.',
    problems: {
      notClosed:
        'SSH is off, but port 22 still accepts connections from the local network. To try again, turn the option on and off, or restart the NAS.',
      notOpened: 'SSH is on, but port 22 is closed. To try again, turn the option off and on.',
      serverStopped:
        'SSH is on, but the service is not running. To restart it, turn the option off and on.',
    },
    errors: {
      admin: 'User who installed the NAS not recognised.',
      keys: 'No valid key for the user. The key has to be added before turning the option on.',
      install:
        'SSH server not installed. An internet connection is needed, with no other update in progress.',
      config: 'Configuration refused by the SSH server. The previous configuration was restored.',
      override:
        'Another configuration in /etc/ssh prevents the change. The previous configuration was restored.',
      server: 'The SSH service did not start.',
      filter: 'Firewall change not applied.',
    },
  },
  allowedAddresses: 'Allowed addresses',
  allowedAddressesOn: 'NAS access allowed only to the listed addresses and networks.',
  allowedAddressesOff: 'Without active rules the NAS can be reached from any address.',
  allowedAddressesEnabled: 'Limit access to the allowed addresses',
  allowedAddressesPending: 'Changes apply at the next restart of the NAS.',
  noAllowedAddresses: 'No access rules configured.',
  addAddress: 'Add address',
  accessRuleKind: 'Kind',
  ruleKinds: { ip: 'Address', range: 'Range' },
  accessRuleValue: 'Value',
  ruleHints: { ip: 'IPv4 or IPv6 address', range: 'Network in CIDR notation' },
  accessRuleLabel: 'Name',
  accessRuleLabelHint: 'Laptop in the study',
  addedOn: 'Added on',

  devicesIntro: 'Devices with an access certificate of the NAS and their status.',
  addDevice: 'Add device',
  newDevice: 'New device',
  newDeviceNote: 'The certificate is valid for this device only. The account password is required.',
  deviceReady: 'Device added',
  deviceDetails: 'Device details',
  deviceName: 'Name',
  deviceIcon: 'Icon',
  deviceIcons: {
    desktop: 'Desktop PC',
    laptop: 'Laptop',
    phone: 'Phone',
    tv: 'Television',
    projector: 'Projector',
  },
  noDevices: 'No registered devices',
  currentDevice: 'This device',
  syncClient: 'Sync client',
  deviceStates: {
    pending: 'Waiting for the first sign-in',
    active: 'Active',
    revoked: 'Revoked',
    expired: 'Expired',
    none: 'No certificate',
  },
  lastSeen: 'Last seen',
  neverSeen: 'Never connected',
  never: 'Never',
  createdOn: 'Added on',
  certificate: 'Certificate',
  certificateState: 'State',
  fingerprint: 'SHA-256 fingerprint',
  issuedOn: 'Issued on',
  expiresOn: 'Expires on',
  activatedOn: 'Activated on',
  renewCertificate: 'Renew certificate',
  renewNote:
    'The current certificate will no longer be valid. The new one has to be installed on the device and becomes active at the first sign-in.',
  renewedNote:
    'The new certificate has to be installed on the device and becomes active at the first sign-in. The previous one is no longer valid.',
  certificateRenewed: 'Certificate renewed',
  revokeCertificate: 'Revoke certificate',
  revokeNote: 'The device will not reach the NAS until its certificate is renewed.',
  revoke: 'Revoke',
  removeDevice: 'Remove device',
  removeNote: 'The device and its certificates will be deleted. This cannot be undone.',
  ownDeviceLocked:
    'Device in use. Revoking, renewing and removing are available from another device.',
  accountPassword: 'Account password',
  confirm: 'Confirm',
  done: 'Done',
  mtlsSetup: 'This browser did not present the certificate of a registered device.',
  mtlsTitle: 'Access with a certificate only',
  mtlsNote:
    'The NAS answers only browsers with the certificate of a registered device. Turning it on requires an added device, its .p12 file imported into the browser and the NAS opened over HTTPS.',
  mtlsUnavailable: 'Option not available without a certificate authority.',
  mtlsOnTitle: 'Turn on access with a certificate',
  mtlsOffTitle: 'Turn off access with a certificate',
  mtlsOnNote:
    'Browsers without the certificate of a registered device will no longer reach the NAS. The account password is required.',
  mtlsOffNote:
    'The NAS can be reached again from any browser with username and password. The account password is required.',
  credentialTitle: 'Device certificate',
  credentialNote:
    'The file has to be installed on this device only. Every device has its own certificate, which can be revoked individually.',
  credentialPassword: 'File password',
  credentialPasswordNote: 'Shown only now and required to install the file.',
  downloadCertificate: 'Download certificate',
  authorityTitle: 'NAS authority',
  authorityNote:
    'Once installed among the trusted authorities, it avoids the browser warnings about the connection to the NAS.',
  downloadAuthority: 'Download authority',
  wrongPassword: 'Wrong password',
  tooManyAttempts: 'Too many attempts. Retry in a few minutes.',
  devicesUnavailable: 'The gateway does not answer. The devices are not available.',
  ownDevice: 'Device in use. Action available from another device.',
  mtlsNeedsCertificate:
    'This browser does not use a certificate of the NAS. The certificate has to be installed before turning the option on.',

  logsIntro: 'Record of refused sign-in attempts, ordered from newest to oldest.',
  logDate: 'Date',
  logAddress: 'Address',
  logField: 'Field',
  fields: { username: 'Username', password: 'Password' },
  noRefused: 'No refused sign-in.',
  notifyOff:
    'Recording of refused sign-ins turned off. It is turned on with the “Notify failed access” option of the Access section.',

  certificatesIntro:
    'HTTPS certificate of the NAS with covered addresses, signing authority and expiry.',
  httpsOff: 'HTTPS not active. The certificate is ready but not used.',
  plainConnection:
    'Page opened over HTTP. The connection is not encrypted and the browser flags it as not secure, even with the certificate installed.',
  openHttps: 'Open over HTTPS',
  httpsSettingsTitle: 'HTTPS connection',
  httpsSettingsNote:
    'Port and redirection apply without changing the certificate or the authority of the NAS.',
  httpsPort: 'HTTPS port',
  forceHttps: 'Force HTTPS',
  forceHttpsNote:
    'Redirects HTTP access to HTTPS on the selected port. The screen connected to the NAS keeps its local access.',
  invalidHttpsPort: 'The port must be a whole number between 1 and 65535.',
  httpsSaveNote:
    'The certificate stays unchanged. After a port change or once redirection is turned on, the console opens at the new address. A port already in use is not applied.',
  httpsPortUnavailable: 'The HTTPS port is already in use or unavailable.',
  httpsSaveFailed: 'HTTPS settings not applied. The previous connection stays active.',
  hostNotCovered:
    'The address “{host}” is not covered by the certificate. The browser flags it as not secure, even with the authority installed, until it is added to the names of the certificate.',
  hostCovered:
    'The address “{host}” is included in the certificate. If the browser still shows a warning, the authority of the NAS has to be installed among the trusted ones of the device.',
  activeCertificate: 'Certificate in use',
  certificateSources: { nas: 'The NAS’s own', custom: 'Custom' },
  certificateSubject: 'Subject',
  certificateIssuer: 'Signed by',
  certificateNames: 'Covered addresses',
  validFrom: 'Valid from',
  renewServerCertificate: 'Issue a new certificate',
  renewServerNote:
    'The new certificate uses the same authority, so browsers that trust it need no change. The account password is required.',
  useNasCertificate: 'Back to the NAS certificate',
  useNasNote:
    'The custom certificate will be deleted and replaced by the one of the NAS. The account password is required.',
  extraNamesTitle: 'Additional addresses',
  extraNamesNote:
    'Addresses covered automatically by the certificate. Others can be added, such as a domain, a dynamic name or the address of a VPN.',
  extraNameHint: 'nas.example.org or 10.8.0.2',
  addName: 'Add',
  saveNames: 'Save addresses',
  saveNamesNote:
    'The certificate of the NAS will be issued again with these addresses. The account password is required.',
  invalidName: 'Invalid address. Domain names, also with *., and IP addresses are allowed.',
  customTitle: 'Custom certificate',
  customNote:
    'Certificate signed by another authority, for example Let’s Encrypt, with its private key in PEM format. It replaces the one of the NAS until it expires.',
  certificateFile: 'Certificate (.crt, .pem)',
  keyFile: 'Private key (.key, .pem)',
  uploadCertificate: 'Upload certificate',
  uploadNote:
    'The certificate has to be valid and match the private key. The account password is required.',
  customActiveNote:
    'Custom certificate in use. The additional addresses apply to the certificate of the NAS.',
  authorityExpires: 'Expires on',
  trustTitle: 'How to make the NAS trusted',
  trustSteps: {
    windows: {
      name: 'Windows',
      browsers: 'Chrome and Edge',
      steps: [
        'Open the downloaded file and choose Install certificate.',
        'Select Local machine.',
        'Choose Place all certificates in the following store and pick Trusted Root Certification Authorities.',
        'Confirm with Finish.',
      ],
    },
    macos: {
      name: 'macOS',
      browsers: 'Safari and Chrome',
      steps: [
        'Open the downloaded file with Keychain Access, in the System keychain.',
        'Open the certificate “nas-os NAS authority” with a double click.',
        'Under Trust, set When using this certificate to Always Trust.',
        'Close the window and confirm with the password of the Mac.',
      ],
    },
    linux: {
      name: 'Linux',
      browsers: 'Chrome',
      steps: [
        'Open Settings, Privacy and security, Security, Manage certificates.',
        'In the Authorities tab choose Import and select the downloaded file.',
        'Turn on “Trust this certificate for identifying websites” and confirm.',
      ],
    },
    firefox: {
      name: 'Firefox',
      browsers: 'Every system',
      steps: [
        'Open Settings, Privacy and Security, Certificates, View Certificates.',
        'In the Authorities tab choose Import and select the downloaded file.',
        'Turn on “Trust this CA to identify websites” and confirm.',
      ],
    },
    android: {
      name: 'Android',
      browsers: 'Chrome',
      steps: [
        'Open Settings, Security, Encryption and credentials.',
        'Choose Install a certificate, CA certificate, and confirm the warning.',
        'Select the downloaded file.',
      ],
    },
    ios: {
      name: 'iPhone and iPad',
      browsers: 'Safari',
      steps: [
        'Open the downloaded file and allow the download of the profile.',
        'In Settings, Profile Downloaded, choose Install.',
        'In General, About, Certificate Trust Settings, turn on “nas-os NAS authority”.',
      ],
    },
  },
  trustPlatforms: 'Systems',
  trustAfter: 'At the end restart the browser and open the NAS again over HTTPS.',
  encryption: {
    intro:
      'Encryption of NAS files and folders in the OpenPGP format. Encrypted files also open outside the NAS with GnuPG.',
    loadingStatus: 'Reading the state of the encryption engine',
    notInstalled: 'Encryption engine not installed',
    notInstalledNote:
      'The engine is downloaded, verified, installed and started. The keys are created by the activation.',
    unavailable: 'The encryption engine is not available in this installation.',
    install: 'Install the engine',
    progress: 'Encryption engine',
    version: 'Version {version}',
    enabled: 'Engine on',
    off: 'Engine off',
    offNote: 'The keys stay on the NAS. Encrypted files open again once the engine is on.',
    notRunning: 'The engine is on but does not answer. The reason is in the system journal.',
    activation: 'Activation',
    activationNote:
      'The activation creates the default key, protected by a password, and a recovery key of 24 words shown only once.',
    password: 'Password of the default key',
    passwordConfirm: 'Password confirmation',
    passwordRules: 'At least {min} characters.',
    passwordMismatch: 'The two passwords do not match.',
    activate: 'Activate encryption',
    words: 'Recovery words',
    wordsNote:
      'These 24 words open every file encrypted by the NAS, even without the password or the NAS. They have to be written down and kept elsewhere, since they are not shown again.',
    recoveryFingerprint: 'Fingerprint of the recovery key',
    downloadRecovery: 'Download the recovery key',
    verifyWords: 'Verify the words',
    verifyNote:
      'The 24 words written down, separated by spaces, to check that the copy is correct.',
    wordsField: 'The 24 words',
    check: 'Verify',
    verified: 'The words written down are correct.',
    skip: 'Skip the verification',
    skipWarning:
      'Without the check, a copy mistake shows up only during a recovery. The words are not shown again.',
    skipConfirm: 'Close without verifying',
    done: 'Done',
    keys: 'Keys',
    keysNote: 'With the key files the encrypted files also open on another computer with GnuPG.',
    defaultKey: 'Default key',
    enterWords: 'Enter the 24 words',
    downloadDefault: 'Download the key',
    defaultKeyNote: 'Protected by a password, needed to use the downloaded file too.',
    recovery: 'Recovery key',
    recoveryNote:
      'The recovery key is not stored on the NAS. Its file is derived again from the 24 words.',
    passwordSection: 'Password of the default key',
    currentPassword: 'Current password',
    newPassword: 'New password',
    newPasswordConfirm: 'New password confirmation',
    savePassword: 'Change password',
    passwordChanged: 'Password changed.',
    ruleKeys: 'Keys of the backup rules',
    ruleKeysNote:
      'Each backup rule with its own password has a key on the NAS. Without it the backups open with the key file copied beside them or with the recovery key.',
    noRuleKeys: 'No key present',
    appRemoved: 'Application no longer installed',
    removeRuleKey: 'Remove key',
    removeRuleKeyNote:
      'The rules that use the key will no longer be able to encrypt. The password of the rule is required.',
    rulePassword: 'Password of the rule',
    removal: 'Removal',
    removalNote:
      'The engine is uninstalled and the keys stay on the NAS. A new installation allows opening the encrypted files again.',
    remove: 'Remove the engine',
    removeConfirm: 'Confirm removal',
    phases: {
      installing: 'Downloading and installing',
      updating: 'Updating',
      enabling: 'Turning on',
      disabling: 'Turning off',
      removing: 'Removing',
    },
    errors: {
      weakPassword: 'The password needs at least 14 characters.',
      wrongPassword: 'Wrong password.',
      alreadyActive: 'Encryption is already active.',
      notActive: 'Encryption is not active yet.',
      invalidPhrase: 'The words are not a valid recovery phrase.',
      phraseMismatch: 'The words do not match the recovery key of this NAS.',
      keyNotFound: 'Key not found.',
      notAnswering: 'The encryption engine does not answer.',
      installStopped: 'The installation of the encryption engine stopped.',
      notStarted: 'The encryption engine did not start.',
      notStopped: 'The encryption engine did not stop.',
      updateFailed: 'Update failed. The previous version is back.',
      removalStopped: 'The removal of the encryption engine stopped.',
    },
  },
};
