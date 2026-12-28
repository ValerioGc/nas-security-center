# nas-security-center

External application for the NAS launcher, preinstalled: it gathers in one place who can reach the
NAS and how.

- **Access**: notification of refused sign-ins, blocking of the address after failed attempts,
  discovery on the network by NAS Finder (UDP 39877, off after the wizard, with the port, the
  responder and the firewall read from the launcher) and allowed addresses
  (single or CIDR ranges) with a switch for all of them. The rules apply to the whole NAS: the
  launcher applies them, even with the app closed, and a change takes effect at the next restart of
  the NAS. The blocking of attempts belongs to the gateway.
- **SSH access**: opens and closes SSH for the user who installed the NAS, only from the local
  network. It is off after the wizard, stays as chosen after a restart and asks for the password of
  the account when it is turned on. The page shows the real state, the command to connect and the
  option to accept only SSH keys, available once the user has one. The first activation installs
  the SSH server of Debian.
- **Security logs**: the refused sign-ins the launcher records while the notification is on.
- **Devices**: access with a certificate only (mTLS) and the allowed devices, each with name, icon
  and certificate. From here a device is added, downloading its certificate and the authority of
  the NAS, and renewed, revoked or removed. Issuing a certificate and changing mTLS ask for the
  password of the account again; the device in use, with mTLS on, cannot lock itself out.
- **Encryption**: the engine `nas-cipher`, off at first, which encrypts files in OpenPGP format. From
  here it is installed, turned on or off and removed, its password is changed, its key files are
  downloaded and the keys of the rules of the applications are listed. The activation shows the 24
  words of the recovery key once.
- **Certificates**: the certificate the NAS answers HTTPS with (who signs it, covered addresses,
  validity, fingerprint) and the authority of the NAS, with its download and a guide, system by
  system, to make it trusted. The page says why the browser marks the connection as not secure:
  page opened over HTTP, address in use not covered by the certificate, or authority not
  installed. Over HTTP a button asks the launcher to open again over HTTPS. Addresses can be added
  (a domain, a dynamic name, a VPN, a forward), a new certificate issued at once, a custom one
  uploaded in PEM with its key (for example Let's Encrypt), and the NAS's own restored. Every change
  asks for the password of the account and applies from the next connection, without restarts.
  The HTTPS port (443 by default) and the **Force HTTPS** switch are saved separately: changing
  either preserves the current certificate, including custom certificates, and the NAS authority.
  An occupied port is rejected before replacing the listener. HTTP access redirects to the selected
  HTTPS port when enforced; the physical screen and local health checks keep their local access.

The wizard creates only the account with its password and the CA for HTTPS. To turn mTLS on after
signing in, add the first device, import its `.p12` into the browser with the shown password, open
the NAS over HTTPS and turn the option on, confirming the password of the account. The option stays
locked until there is a device. The gateway refuses the activation if the browser shows no
valid certificate.

The app has no permissions on the system and never reaches the launcher or the gateway: it asks the
shell, which answers with the session of the console and accepts these requests from this app
only. Every repository stands on its own and produces an archive the launcher can install.

## Local start

Requires Node.js 24, pnpm and Rust/Cargo.

```bash
pnpm install
pnpm run build
pnpm run backend:dev
```

In a second terminal:

```bash
pnpm run dev
```

Vite serves the UI on `http://127.0.0.1:1420/`. Opened on its own, outside the shell, the page says
the launcher does not answer: all its functions go through the shell. The backend serves only the
interface and `/health`.

For structure, tests and checks see [DEVELOPMENT.md](DEVELOPMENT.md). The contract for installation
and communication with the launcher is in [APPS.md](APPS.md); packaging and release are in
[NAS.md](NAS.md).
