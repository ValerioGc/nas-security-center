export const it = {
  sectionsLabel: 'Sezioni',
  sections: {
    access: 'Accesso',
    ssh: 'Accesso SSH',
    devices: 'Dispositivi',
    certificates: 'Certificati',
    antivirus: 'Antivirus',
    logs: 'Log di sicurezza',
    encryption: 'Cifratura',
  },
  loading: 'Caricamento in corso',
  retry: 'Riprova',
  save: 'Salva',
  cancel: 'Annulla',
  add: 'Aggiungi',
  remove: 'Rimuovi',
  increase: 'Aumenta',
  decrease: 'Diminuisci',
  close: 'Chiudi',
  refresh: 'Aggiorna',
  launcherUnavailable: 'Il launcher non risponde.',

  accessIntro: 'Notifiche di accesso, blocco dei tentativi falliti e indirizzi autorizzati al NAS.',
  notifyFailures: 'Notifica accessi falliti',
  notifyFailuresNote:
    'Ogni accesso rifiutato viene registrato nel log di sicurezza e notificato con indirizzo di origine, credenziale errata e data.',
  signInLock: 'Blocco dopo i tentativi falliti',
  signInLockNote:
    'Al raggiungimento del numero massimo di tentativi falliti, l’indirizzo di origine viene bloccato per la durata impostata.',
  signInLockAttempts: 'Tentativi',
  signInLockMinutes: 'Durata del blocco (minuti)',
  signInLockUnavailable:
    'Il gateway non è disponibile. Le impostazioni del blocco non sono accessibili.',
  discovery: 'Rilevamento in rete (NAS Finder)',
  discoveryNote:
    'Consente a NAS Finder di trovare il NAS nella rete locale, senza comunicare account o dati di accesso.',
  discoveryStates: { active: 'Attivo', off: 'Disattivato', problem: 'Da verificare' },
  discoveryDetails: 'Stato del rilevamento',
  discoveryPort: 'Porta',
  discoveryPortValue: 'UDP {port}',
  discoveryScope: 'Raggiungibile da',
  discoveryScopeValue: 'Rete locale, IPv4',
  discoveryResponder: 'Servizio di risposta',
  discoveryListening: 'In ascolto',
  discoverySilent: 'Non in ascolto',
  discoveryFirewall: 'Firewall',
  discoveryOpen: 'Porta aperta',
  discoveryClosed: 'Porta chiusa',
  discoveryNotApplied: 'Modifica non applicata',
  discoveryUnknown: 'Non verificabile',
  discoverySilentNote:
    'Il gateway non è in ascolto sulla porta {port}, quindi NAS Finder non trova il NAS.',
  discoveryNotAppliedNote:
    'Modifica del firewall non applicata. Per riprovare è necessario disattivare e riattivare l’opzione.',
  ssh: {
    intro: 'Collegamento dal terminale di un altro computer per le operazioni sul sistema del NAS.',
    enable: 'Accesso SSH',
    note: 'L’accesso è riservato all’utente che ha installato il NAS e resta attivo fino alla disattivazione, anche dopo un riavvio.',
    states: {
      active: 'Attivo',
      off: 'Disattivato',
      problem: 'Da verificare',
      busy: 'Applicazione in corso',
    },
    details: 'Stato dell’accesso SSH',
    user: 'Utente',
    userUnknown: 'Non riconosciuto',
    scope: 'Raggiungibile da',
    scopeValue: 'Solo rete locale',
    port: 'Porta',
    portValue: 'TCP 22',
    command: 'Comando per il collegamento',
    addressNote:
      'Sono validi sia l’indirizzo IP interno del NAS, ad esempio 192.168.1.12, sia il suo nome nella rete locale, ad esempio nas.local. I collegamenti da Internet non sono accettati.',
    addressRules:
      'Se sono presenti indirizzi ammessi nella sezione Accesso, il computer da collegare deve essere incluso.',
    commandNote:
      'La password richiesta è quella dell’utente su Debian, non quella dell’account del NAS.',
    warning:
      'Con SSH attivo la password dell’utente consente la gestione completa del sistema. La disattivazione è consigliata al termine delle operazioni.',
    warningKeys:
      'Con SSH attivo le chiavi autorizzate consentono la gestione completa del sistema. La disattivazione è consigliata al termine delle operazioni.',
    keysOnly: 'Solo chiavi SSH',
    keysOnlyNote:
      'Disattiva l’accesso con password e accetta solo i computer con una chiave autorizzata.',
    keysCount: 'Chiavi autorizzate: {count}',
    keysSetup:
      'La chiave si aggiunge dal computer da collegare, con SSH attivo e accesso con password. Se il computer non ha ancora una chiave, il primo comando la crea.',
    keysSetupClosed: 'L’opzione è modificabile con l’accesso SSH attivo.',
    enableTitle: 'Attiva accesso SSH',
    enableNote:
      'L’utente {user} potrà collegarsi dalla rete locale. È richiesta la password dell’account.',
    installNote:
      'La prima attivazione installa il server SSH di Debian e può richiedere qualche minuto.',
    keysTitle: 'Accetta solo chiavi SSH',
    keysNote:
      'L’accesso con password non sarà più accettato. È richiesta la password dell’account.',
    passwordTitle: 'Riattiva accesso con password',
    passwordNote:
      'L’accesso tornerà possibile anche con la password dell’utente. È richiesta la password dell’account.',
    applying: 'Applicazione in corso. L’operazione può richiedere qualche minuto.',
    unavailable: 'La gestione di SSH non è disponibile su questa installazione.',
    adminUnknown:
      'L’utente che ha installato il NAS non è stato riconosciuto. L’accesso SSH non può essere attivato.',
    problems: {
      notClosed:
        'SSH risulta disattivato, ma la porta 22 accetta ancora connessioni dalla rete locale. Per riprovare è necessario attivare e disattivare l’opzione, oppure riavviare il NAS.',
      notOpened:
        'SSH risulta attivo, ma la porta 22 è chiusa. Per riprovare è necessario disattivare e riattivare l’opzione.',
      serverStopped:
        'SSH risulta attivo, ma il servizio non è in esecuzione. Per riavviarlo è necessario disattivare e riattivare l’opzione.',
    },
    errors: {
      admin: 'Utente che ha installato il NAS non riconosciuto.',
      keys: 'Nessuna chiave valida per l’utente. La chiave va aggiunta prima di attivare l’opzione.',
      install:
        'Server SSH non installato. È necessaria la connessione a internet e nessun altro aggiornamento in corso.',
      config:
        'Configurazione rifiutata dal server SSH. La configurazione precedente è stata ripristinata.',
      override:
        'Un’altra configurazione presente in /etc/ssh impedisce la modifica. La configurazione precedente è stata ripristinata.',
      server: 'Il servizio SSH non si è avviato.',
      filter: 'Modifica del firewall non applicata.',
    },
  },
  allowedAddresses: 'Indirizzi ammessi',
  allowedAddressesOn:
    'Accesso al NAS consentito solo agli indirizzi e alle reti elencati. Le connessioni già aperte restano attive.',
  allowedAddressesOff:
    'Senza regole il NAS è raggiungibile da qualsiasi indirizzo. La prima regola attiva il filtro.',
  noAllowedAddresses: 'Nessuna regola di accesso configurata.',
  addAddress: 'Aggiungi indirizzo',
  accessRuleKind: 'Tipo',
  ruleKinds: { ip: 'Indirizzo', range: 'Intervallo' },
  accessRuleValue: 'Valore',
  ruleHints: { ip: 'Indirizzo IPv4 o IPv6', range: 'Rete in formato CIDR' },
  accessRuleLabel: 'Nome',
  accessRuleLabelHint: 'Portatile in studio',
  addedOn: 'Aggiunto il',

  devicesIntro: 'Dispositivi con un certificato di accesso al NAS e relativo stato.',
  addDevice: 'Aggiungi dispositivo',
  newDevice: 'Nuovo dispositivo',
  newDeviceNote:
    'Il certificato è valido solo per questo dispositivo. È richiesta la password dell’account.',
  deviceReady: 'Dispositivo aggiunto',
  deviceDetails: 'Dettagli del dispositivo',
  deviceName: 'Nome',
  deviceIcon: 'Icona',
  deviceIcons: {
    desktop: 'PC fisso',
    laptop: 'Notebook',
    phone: 'Telefono',
    tv: 'Televisore',
    projector: 'Proiettore',
  },
  noDevices: 'Nessun dispositivo registrato',
  currentDevice: 'Questo dispositivo',
  syncClient: 'Client di sincronizzazione',
  deviceStates: {
    pending: 'In attesa del primo accesso',
    active: 'Attivo',
    revoked: 'Revocato',
    expired: 'Scaduto',
    none: 'Senza certificato',
  },
  lastSeen: 'Ultimo accesso',
  neverSeen: 'Mai collegato',
  never: 'Mai',
  createdOn: 'Aggiunto il',
  certificate: 'Certificato',
  certificateState: 'Stato',
  fingerprint: 'Impronta SHA-256',
  issuedOn: 'Emesso il',
  expiresOn: 'Scade il',
  activatedOn: 'Attivato il',
  renewCertificate: 'Rinnova certificato',
  renewNote:
    'Il certificato attuale non sarà più valido. Quello nuovo va installato sul dispositivo e si attiva al primo accesso.',
  renewedNote:
    'Il nuovo certificato va installato sul dispositivo e si attiva al primo accesso. Quello precedente non è più valido.',
  certificateRenewed: 'Certificato rinnovato',
  revokeCertificate: 'Revoca certificato',
  revokeNote: 'Il dispositivo non potrà raggiungere il NAS fino al rinnovo del certificato.',
  revoke: 'Revoca',
  removeDevice: 'Rimuovi dispositivo',
  removeNote:
    'Il dispositivo e i suoi certificati verranno eliminati. L’operazione non può essere annullata.',
  ownDeviceLocked:
    'Dispositivo in uso. Revoca, rinnovo e rimozione sono disponibili da un altro dispositivo.',
  accountPassword: "Password dell'account",
  confirm: 'Conferma',
  done: 'Fine',
  mtlsSetup:
    'L’accesso con certificato richiede il certificato del dispositivo importato nel browser e il NAS aperto in HTTPS.',
  mtlsTitle: 'Accesso solo con certificato',
  mtlsNote:
    'Il NAS risponde solo ai browser con il certificato di un dispositivo registrato. L’attivazione richiede un dispositivo aggiunto, il suo file .p12 importato nel browser e il NAS aperto in HTTPS.',
  mtlsUnavailable: 'Opzione non disponibile senza un’autorità di certificazione.',
  mtlsOnTitle: 'Attiva accesso con certificato',
  mtlsOffTitle: 'Disattiva accesso con certificato',
  mtlsOnNote:
    'I browser senza il certificato di un dispositivo registrato non potranno più raggiungere il NAS. È richiesta la password dell’account.',
  mtlsOffNote:
    'Il NAS torna raggiungibile da qualunque browser con nome utente e password. È richiesta la password dell’account.',
  credentialTitle: 'Certificato del dispositivo',
  credentialNote:
    'Il file va installato solo su questo dispositivo. Ogni dispositivo ha un certificato proprio, revocabile singolarmente.',
  credentialPassword: 'Password del file',
  credentialPasswordNote: 'Mostrata solo ora e richiesta per installare il file.',
  downloadCertificate: 'Scarica certificato',
  authorityTitle: 'Autorità del NAS',
  authorityNote:
    'Installata tra le autorità attendibili, evita gli avvisi del browser sulla connessione al NAS.',
  downloadAuthority: 'Scarica autorità',
  wrongPassword: 'Password errata',
  tooManyAttempts: 'Troppi tentativi. Riprovare fra qualche minuto.',
  devicesUnavailable: 'Il gateway non risponde. I dispositivi non sono disponibili.',
  ownDevice: 'Dispositivo in uso. Azione disponibile da un altro dispositivo.',
  mtlsNeedsCertificate:
    'Questo browser non usa un certificato del NAS. Il certificato va installato prima di attivare l’opzione.',

  logsIntro: 'Registro dei tentativi di accesso rifiutati, ordinati dal più recente.',
  logDate: 'Data',
  logAddress: 'Indirizzo',
  logField: 'Campo',
  fields: { username: 'Nome utente', password: 'Password' },
  noRefused: 'Nessun accesso rifiutato.',
  notifyOff:
    'Registrazione degli accessi rifiutati disattivata. Si attiva con l’opzione «Notifica accessi falliti» della sezione Accesso.',

  certificatesIntro:
    'Certificato HTTPS del NAS con indirizzi coperti, autorità di firma e scadenza.',
  httpsOff: 'HTTPS non attivo. Il certificato è pronto ma non viene usato.',
  plainConnection:
    'Pagina aperta in HTTP. La connessione non è cifrata e il browser la segnala come non sicura, anche con il certificato installato.',
  openHttps: 'Apri in HTTPS',
  httpsSettingsTitle: 'Connessione HTTPS',
  httpsSettingsNote:
    'Porta e reindirizzamento si applicano senza modificare il certificato o l’autorità del NAS.',
  httpsPort: 'Porta HTTPS',
  forceHttps: 'Forza HTTPS',
  forceHttpsNote:
    'Reindirizza gli accessi HTTP verso HTTPS sulla porta scelta. Lo schermo collegato al NAS mantiene il proprio accesso locale.',
  invalidHttpsPort: 'La porta deve essere un numero intero tra 1 e 65535.',
  httpsSaveNote:
    'Il certificato resta invariato. Con il cambio della porta o l’attivazione del reindirizzamento la console si apre al nuovo indirizzo. Una porta già occupata non viene applicata.',
  httpsPortUnavailable: 'La porta HTTPS è già occupata o non disponibile.',
  httpsSaveFailed: 'Impostazioni HTTPS non applicate. Resta attiva la connessione precedente.',
  hostNotCovered:
    'L’indirizzo «{host}» non è coperto dal certificato. Il browser lo segnala come non sicuro, anche con l’autorità installata, finché non viene aggiunto ai nomi del certificato.',
  hostCovered:
    'L’indirizzo «{host}» è incluso nel certificato. Se il browser mostra ancora un avviso, è necessario installare l’autorità del NAS tra quelle attendibili del dispositivo.',
  activeCertificate: 'Certificato in uso',
  certificateSources: { nas: 'Del NAS', custom: 'Personalizzato' },
  certificateSubject: 'Soggetto',
  certificateIssuer: 'Firmato da',
  certificateNames: 'Indirizzi coperti',
  validFrom: 'Valido dal',
  renewServerCertificate: 'Rigenera certificato',
  renewServerNote:
    'Il nuovo certificato usa la stessa autorità, quindi i browser che la considerano attendibile non richiedono modifiche. È richiesta la password dell’account.',
  useNasCertificate: 'Torna al certificato del NAS',
  useNasNote:
    'Il certificato personalizzato verrà eliminato e sostituito da quello del NAS. È richiesta la password dell’account.',
  extraNamesTitle: 'Indirizzi aggiuntivi',
  extraNamesNote:
    'Indirizzi coperti automaticamente dal certificato. È possibile aggiungerne altri, come un dominio, un nome dinamico o l’indirizzo di una VPN.',
  extraNameHint: 'nas.esempio.it o 10.8.0.2',
  addName: 'Aggiungi',
  saveNames: 'Salva indirizzi',
  saveNamesNote:
    'Il certificato del NAS verrà emesso di nuovo con questi indirizzi. È richiesta la password dell’account.',
  invalidName: 'Indirizzo non valido. Sono ammessi nomi di dominio, anche con *., e indirizzi IP.',
  customTitle: 'Certificato personalizzato',
  customNote:
    'Certificato firmato da un’altra autorità, per esempio Let’s Encrypt, con la relativa chiave privata in formato PEM. Sostituisce quello del NAS fino alla scadenza.',
  certificateFile: 'Certificato (.crt, .pem)',
  keyFile: 'Chiave privata (.key, .pem)',
  uploadCertificate: 'Carica certificato',
  uploadNote:
    'Il certificato deve essere valido e corrispondere alla chiave privata. È richiesta la password dell’account.',
  customActiveNote:
    'Certificato personalizzato in uso. Gli indirizzi aggiuntivi valgono per il certificato del NAS.',
  authorityExpires: 'Scade il',
  trustTitle: 'Come rendere attendibile il NAS',
  trustSteps: {
    windows: {
      name: 'Windows',
      browsers: 'Chrome ed Edge',
      steps: [
        'Aprire il file scaricato e scegliere Installa certificato.',
        'Selezionare Computer locale.',
        'Scegliere Colloca tutti i certificati nel seguente archivio e indicare Autorità di certificazione radice attendibili.',
        'Confermare con Fine.',
      ],
    },
    macos: {
      name: 'macOS',
      browsers: 'Safari e Chrome',
      steps: [
        'Aprire il file scaricato con Accesso Portachiavi, nel portachiavi Sistema.',
        'Aprire il certificato «nas-os NAS authority» con un doppio clic.',
        'In Fidati, impostare Quando si usa questo certificato su Fidati sempre.',
        'Chiudere la finestra e confermare con la password del Mac.',
      ],
    },
    linux: {
      name: 'Linux',
      browsers: 'Chrome',
      steps: [
        'Aprire Impostazioni, Privacy e sicurezza, Sicurezza, Gestisci certificati.',
        'Nella scheda Autorità scegliere Importa e selezionare il file scaricato.',
        'Attivare «Considera attendibile questo certificato per identificare siti web» e confermare.',
      ],
    },
    firefox: {
      name: 'Firefox',
      browsers: 'Tutti i sistemi',
      steps: [
        'Aprire Impostazioni, Privacy e sicurezza, Certificati, Mostra certificati.',
        'Nella scheda Autorità scegliere Importa e selezionare il file scaricato.',
        'Attivare «Considera attendibile questa CA per l’identificazione di siti web» e confermare.',
      ],
    },
    android: {
      name: 'Android',
      browsers: 'Chrome',
      steps: [
        'Aprire Impostazioni, Sicurezza, Crittografia e credenziali.',
        'Scegliere Installa un certificato, Certificato CA, e confermare l’avviso.',
        'Selezionare il file scaricato.',
      ],
    },
    ios: {
      name: 'iPhone e iPad',
      browsers: 'Safari',
      steps: [
        'Aprire il file scaricato e consentire il download del profilo.',
        'In Impostazioni, Profilo scaricato, scegliere Installa.',
        'In Generali, Info, Impostazioni certificati attendibili, attivare «nas-os NAS authority».',
      ],
    },
  },
  trustPlatforms: 'Sistemi',
  trustAfter: 'Al termine riavviare il browser e riaprire il NAS in HTTPS.',
  antivirus: {
    openSettings: 'Apri impostazioni',
    disableConfirm:
      'Le scansioni e l’aggiornamento delle firme vengono fermati. L’antivirus resta installato, con impostazioni e quarantena invariate.',
    confirmDisable: 'Conferma disattivazione',
    loadingStatus: 'Lettura dello stato dell’antivirus in corso',
    preparing: 'Preparazione dell’antivirus in corso',
    emptyQuarantineNote:
      'I file rilevati spostati in quarantena vengono elencati qui, isolati dal resto del NAS.',
    scanCards: 'Opzioni di ogni tipo di scansione',
    intro: 'Scansioni, pianificazione e quarantena dell’antivirus del NAS.',
    settings: 'Impostazioni antivirus',
    enabled: 'Antivirus abilitato',
    disabled: 'Antivirus disabilitato',
    enable: 'Abilita e installa l’antivirus',
    disable: 'Disabilita antivirus',
    disabledNote: 'L’attivazione installa l’antivirus e scarica le firme.',
    enabledNote:
      'Le firme vengono aggiornate automaticamente e le scansioni pianificate vengono eseguite anche con l’app chiusa.',
    progress: 'Avanzamento operazione',
    scan: 'Scansione',
    signaturesTitle: 'Firme antivirus',
    updateSignatures: 'Aggiorna firme',
    signatures: 'Firme antivirus del {date}.',
    signaturesOutdated:
      'Firme antivirus del {date}, non aggiornate da più di 7 giorni. Le minacce più recenti potrebbero non essere rilevate.',
    scanType: 'Tipo di scansione',
    startScan: 'Avvia scansione',
    paths: 'Percorsi assoluti sul NAS, uno per riga',
    pathsHint: '/srv/storage/Documenti',
    defaultPaths: 'Percorsi predefiniti, uno per riga',
    exclusions: 'Percorsi esclusi, uno per riga',
    archives: 'Scansiona gli archivi',
    detectPua: 'Rileva applicazioni potenzialmente indesiderate',
    maxFileMb: 'Dimensione massima del file (MiB)',
    limitsNote:
      'I file oltre il limite, anche negli archivi, non vengono controllati. Collegamenti simbolici, filesystem virtuali e dati interni del NAS sono esclusi.',
    result: 'Ultima scansione',
    scanned: 'File controllati',
    found: 'Minacce rilevate',
    skipped: 'Saltati perché non modificati',
    skipUnchanged: 'Ignora i file non modificati dall’ultima scansione',
    incrementalNote:
      'I file puliti e non modificati vengono saltati e controllati di nuovo dopo 30 giorni.',
    scannedArchive: 'File già controllati',
    scannedArchiveNote:
      'I file già controllati e non modificati vengono saltati dalle scansioni successive. Dopo la cancellazione dell’elenco vengono controllati tutti.',
    forgetScanned: 'Dimentica i file già scansionati',
    clean: 'Scansione completata senza minacce rilevate.',
    quarantine: 'Quarantena',
    emptyQuarantine: 'La quarantena è vuota.',
    moveToQuarantine: 'Sposta in quarantena',
    restore: 'Ripristina',
    delete: 'Elimina definitivamente',
    restoreNote:
      'Il file tornerà nel percorso originale e può contenere una minaccia. Un file già presente non viene sovrascritto.',
    deleteNote: 'Il file in quarantena verrà eliminato definitivamente.',
    autoQuarantine: 'Quarantena automatica',
    quarantineNote:
      'I file rilevati vengono isolati e possono essere ripristinati o eliminati. Senza quarantena automatica le minacce vengono solo segnalate.',
    bootScan: "Scansione all'avvio del sistema",
    shutdownScan: 'Scansione allo spegnimento del sistema',
    lifecycleTitle: 'Avvio e spegnimento',
    schedulesTitle: 'Scansioni pianificate',
    lifecycleEnabled: 'Esegui la scansione',
    stateOn: 'Attiva',
    stateOff: 'Disattivata',
    stateConflict: 'NAS spento',
    lifecycleNote:
      'Ogni scansione usa le opzioni del tipo selezionato. All’avvio il NAS è disponibile al termine della scansione. Spegnimento e riavvio attendono la sua conclusione, al massimo 24 ore.',
    powerLoading: 'Lettura delle regole di alimentazione in corso',
    powerUnavailable:
      'Regole di alimentazione non disponibili. Non è possibile verificare gli orari.',
    powerOff: 'Il NAS risulta spento a questo orario. È necessario modificare la pianificazione.',
    powerSoon:
      'È previsto uno spegnimento o riavvio entro 30 minuti. La scansione potrebbe essere interrotta.',
    schedulerEnabled: 'Abilita scansioni periodiche',
    scheduleNote:
      'Gli orari seguono il fuso orario del NAS. Una scansione pianificata viene saltata e notificata se un’altra è in corso.',
    job: 'Scansione pianificata',
    jobEnabled: 'Scansione pianificata attiva',
    addJob: 'Aggiungi scansione pianificata',
    day: 'Giorno',
    time: 'Orario',
    kinds: {
      full: 'Totale',
      quick: 'Rapida',
      file: 'File',
      custom: 'Personalizzata',
    },
    scope: {
      full: 'Controlla il sistema e i dati del NAS, esclusi filesystem virtuali, collegamenti simbolici e dati interni.',
      quick: 'Controlla /home, /tmp e /var/tmp. I percorsi sono modificabili nelle impostazioni.',
      file: 'Controlla un singolo file presente sul NAS.',
      custom:
        'Controlla i file e le cartelle indicati. Senza percorsi usa quelli delle impostazioni.',
    },
    phases: {
      configuring: 'Salvataggio delle impostazioni in corso',
      installing: 'Download e installazione dell’antivirus in corso',
      updating: 'Download delle firme in corso',
      refreshing: 'Aggiornamento delle firme in corso',
      disabling: 'Disattivazione del servizio in corso',
      scanning: 'Scansione in corso',
      quarantine: 'Gestione della quarantena in corso',
      resuming: 'Verifica del servizio antivirus in corso',
      forgetting: 'Eliminazione dell’elenco dei file controllati in corso',
    },
    steps: {
      download: 'Download dei pacchetti {name}',
      unpack: 'Estrazione di {name}',
      configure: 'Configurazione di {name}',
      signatures: 'Download delle firme {name}',
      verify: 'Verifica delle firme {name}',
      settings: 'Applicazione delle impostazioni',
    },
    days: {
      everyday: 'Ogni giorno',
      monday: 'Lunedì',
      tuesday: 'Martedì',
      wednesday: 'Mercoledì',
      thursday: 'Giovedì',
      friday: 'Venerdì',
      saturday: 'Sabato',
      sunday: 'Domenica',
    },
    chooseFile: 'Scegli file dal NAS',
    chooseFolder: 'Scegli cartella dal NAS',
    tabs: {
      general: 'Generale',
      scheduler: 'Pianificazione',
      scans: 'Scansioni',
      quarantine: 'Quarantena',
    },
  },
  encryption: {
    intro:
      'Cifratura di file e cartelle del NAS in formato OpenPGP. I file cifrati si aprono anche fuori dal NAS con GnuPG.',
    loadingStatus: 'Lettura dello stato del motore di cifratura in corso',
    notInstalled: 'Motore di cifratura non installato',
    notInstalledNote:
      'Il motore viene scaricato, verificato, installato e avviato. Le chiavi vengono create con l’attivazione.',
    unavailable: 'Il motore di cifratura non è disponibile in questa installazione.',
    install: 'Installa il motore',
    progress: 'Motore di cifratura',
    version: 'Versione {version}',
    enabled: 'Motore acceso',
    enabledNote: 'Il motore si avvia con il NAS ed è usato dalle app File e Backup.',
    off: 'Motore spento',
    offNote: 'Le chiavi restano sul NAS. I file cifrati si aprono di nuovo con il motore acceso.',
    notRunning: 'Il motore è acceso ma non risponde. Il motivo è nel journal di sistema.',
    activation: 'Attivazione',
    activationNote:
      'L’attivazione crea la chiave predefinita, protetta da una password, e una chiave di recupero di 24 parole mostrate una sola volta.',
    password: 'Password della chiave predefinita',
    passwordConfirm: 'Conferma password',
    passwordRules: 'Almeno {min} caratteri.',
    passwordMismatch: 'Le due password non coincidono.',
    activate: 'Attiva la cifratura',
    words: 'Parole di recupero',
    wordsNote:
      'Queste 24 parole aprono ogni file cifrato dal NAS, anche senza la password o senza il NAS. Vanno trascritte e conservate altrove, perché non vengono più mostrate.',
    recoveryFingerprint: 'Impronta della chiave di recupero',
    downloadRecovery: 'Scarica la chiave di recupero',
    verifyWords: 'Verifica le parole',
    verifyNote:
      'Le 24 parole trascritte, separate da spazi, per verificare che la copia sia corretta.',
    wordsField: 'Le 24 parole',
    check: 'Verifica',
    verified: 'Le parole trascritte sono corrette.',
    skip: 'Salta la verifica',
    skipWarning:
      'Senza verifica, un errore di trascrizione emerge solo al momento del recupero. Le parole non vengono più mostrate.',
    skipConfirm: 'Chiudi senza verificare',
    done: 'Fine',
    keys: 'Chiavi',
    keysNote:
      'Con i file delle chiavi i file cifrati si aprono anche su un altro computer con GnuPG.',
    downloadDefault: 'Scarica la chiave predefinita',
    defaultKeyNote: 'Il file resta protetto dalla password della chiave predefinita.',
    recovery: 'Chiave di recupero',
    recoveryNote:
      'La chiave di recupero non è salvata sul NAS. Il suo file si ricava di nuovo dalle 24 parole.',
    passwordSection: 'Password della chiave predefinita',
    currentPassword: 'Password attuale',
    newPassword: 'Nuova password',
    newPasswordConfirm: 'Conferma nuova password',
    savePassword: 'Cambia password',
    passwordChanged: 'Password cambiata.',
    ruleKeys: 'Chiavi delle regole di backup',
    ruleKeysNote:
      'Ogni regola di backup con password propria ha una chiave sul NAS. Senza di essa i backup si aprono con il file della chiave copiato accanto a essi o con la chiave di recupero.',
    noRuleKeys: 'Nessuna chiave di regola presente.',
    appRemoved: 'Applicazione non più installata',
    removeRuleKey: 'Elimina chiave',
    removeRuleKeyNote:
      'Le regole che usano la chiave non potranno più cifrare. È richiesta la password della regola.',
    rulePassword: 'Password della regola',
    removal: 'Rimozione',
    removalNote:
      'Il motore viene disinstallato e le chiavi restano sul NAS. Una nuova installazione permette di riaprire i file cifrati.',
    remove: 'Rimuovi il motore',
    removeConfirm: 'Conferma rimozione',
    phases: {
      installing: 'Download e installazione in corso',
      updating: 'Aggiornamento in corso',
      enabling: 'Accensione in corso',
      disabling: 'Spegnimento in corso',
      removing: 'Rimozione in corso',
    },
    errors: {
      weakPassword: 'La password deve avere almeno 14 caratteri.',
      wrongPassword: 'Password errata.',
      alreadyActive: 'La cifratura è già attiva.',
      notActive: 'La cifratura non è ancora attiva.',
      invalidPhrase: 'Le parole non formano una frase di recupero valida.',
      phraseMismatch: 'Le parole non corrispondono alla chiave di recupero di questo NAS.',
      keyNotFound: 'Chiave non trovata.',
      notAnswering: 'Il motore di cifratura non risponde.',
    },
  },
};
