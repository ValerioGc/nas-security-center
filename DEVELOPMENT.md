# Development of nas-security-center

The Vue/TypeScript UI is in `src/`; the Rust/Axum backend, which serves only the interface and
`/health`, is in `backend/axum/`. The shared scripts are in the library `@valeriogc/nas-base-app`;
manifest and version are in `nas-app.json`, `package.json` and the Cargo metadata.
`src/assets/logo.svg` is the source of the logo and the UI icons are in `src/assets/icons/`.

## Structure

```text
src/
  App.vue                       # Sidebar and chosen section
  components/layout/            # AppSidebar
  components/sections/          # One page for each section of the sidebar
  components/access/            # AllowedAddresses, DiscoveryPanel
  components/certificates/      # Active certificate, names, custom one, authority and HTTPS port
  components/encryption/        # Activation, passwords, keys and recovery words
  components/modals/            # Details and new device
  components/devices/           # MtlsPanel, DeviceIconPicker, CredentialPanel, PasswordConfirm
  components/common/            # CommonModal (on NasModal), DetailGrid, EmptyState, OperationProgress, StatusBadge
  composables/                  # State and actions, one file for each section
  composables/useNasLauncherContext.ts # The context of the library with the catalogue of the app
  services/nasShell.ts          # The conversation with the shell (askNasShell) on the bridge of the library
  services/devices.ts           # The requests about the devices
  utils/deviceIcons.ts          # The symbol of every kind of device
  types.ts
```

## How it talks to the launcher

All data goes through `askNasShell(type, payload)`: a message to the shell with a `requestId`, to
which the shell answers with `<type>-result`. The requests are listed in [APPS.md](APPS.md). Those
carrying the password of the account wait up to 30 seconds: the shell checks it with the gateway,
which then creates key and certificate file. The launcher accepts them only from the frame of
`nas-security-center` (`access.ts`, `securityDevices.ts`, `securityCertificates.ts` and
`cipher.ts` in `src/api/` of the launcher), checks them again and uses the same API as the
console. The `payload` travels as plain data: a reactive Vue object does not pass through
`postMessage`. `openHttps()` of the bridge (message `open-https`) asks the launcher to load itself
again over HTTPS: the frame guard forbids the app to navigate the console.

## Conventions

Composition API with `<script setup lang="ts">`, imports through the `@/` alias, scoped SFC styles,
CSS names with `_` and UI texts in the catalogues `src/i18n/locales/en.ts` and `it.ts`, with the
same keys. Code, method names, test descriptions, this document and the README are in English.

The FE tests are in `src/tests/unit`, `component`, `scripts`, `e2e`, with sub-paths mirroring
`src/`. The e2e tests open the app inside a fake shell (`openInShell`) that answers the requests
like the launcher. The Rust tests are in `backend/axum/tests/unit`.

## Coverage

The threshold is 80% on every file of the frontend, components included (`perFile` in
`vitest.config.ts`), and 80% of the lines of the Rust backend (`--fail-under-lines 80` passed to
`cargo llvm-cov` in the `coverage:rust` command of `package.json`).

## Dependencies and shared library

Dependencies, lockfiles and the use of `@valeriogc/nas-base-app` follow the section "For the
applications" of `DEVELOPMENT.md` in nas-base-app. In short, run `pnpm run lock:npm` after
`pnpm add`, `update` or `remove`, and keep a token with `read:packages` in `~/.npmrc` to install
the library.

## Checks

```bash
pnpm install
pnpm run format:check
pnpm run lint
pnpm run type-check
pnpm test
pnpm run test:e2e
pnpm run test:coverage
pnpm run coverage:rust
cargo fmt --manifest-path backend/Cargo.toml --all --check
cargo clippy --manifest-path backend/Cargo.toml --all-targets -- -D warnings
cargo test --locked --manifest-path backend/Cargo.toml
pnpm run nas:package
pnpm run nas:test
```

The E2E tests start Vite on port 1436. `release:merge` creates commit and tag: try it only in an
isolated temporary Git repository.

The Access options are saved when they change, with no Save button. The requests are serialized to
keep also the changes made during a save. The mTLS switch is locked until a device
is there. Its activation requires HTTPS, a valid certificate and the confirmation of the password.

`pnpm run test:coverage` enforces 80% of lines, functions, branches and statements for every
frontend file.
