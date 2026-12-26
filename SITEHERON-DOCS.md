# Maintaining the SiteHeron documentation

The guides live in `docs/extensions/siteheron`. Their public entry point is `/siteheron/overview`. Keep the category order in `sidebars-siteheron.ts`. The plugin, short URL redirect, local search directory, Documentation navigation and footer live in `docusaurus.config.ts`. The home card lives in `src/components/HomepageFeatures/index.tsx`.

## Baseline

The initial guides cover **0.7.0**. Use the implementation for the release being documented. Check the actual distributables where they differ from the development tree. The paths below are relative to the separate SiteHeron project. Never copy customer settings, credentials, real QR codes, recovery material or private review links into the public docs.

| Release file | SHA-256 used for this review |
| --- | --- |
| `pkg_siteheron-0.7.0.zip` | `ef1945e3f088be2677dc9dcffc687670876de3b124c69a58d556d4740fc0880c` |
| `siteheron-wordpress-0.7.0.zip` | `0740dffd3f862ac25ec7ff6d8f7cc35c5326948148c4f8b59b9fe13bb6e90b38` |
| `siteheron-restore-0.7.0.html` | `c9e5503fbace502bda618867a53526715b28cf11c8bc3c78aea6f6e36fcab51e` |

The packaged administrator JavaScript matched the built administrator bundle. The Joomla system plugin in the development tree also handles public update XML routing. The 0.7.0 customer ZIP does not include that later routing. Mobile instructions use the app source and the offline sample. Store availability and review status are separate from feature verification.

## Source map

Read the view and the server action together. A visible button can be conditional on permissions, CMS support, a particular job state or evidence that expires. In the table, **dashboard** means `react-app/src`, **phone** means `mobile/src` plus `mobile/app/index.tsx`, **Joomla services** means `connectors/com_siteheron/admin/src/Service` and **WordPress** means `connectors/wordpress`. Bare shared PHP names are in `shared/`.

| Guide files | Implementation to check |
| --- | --- |
| `overview`, `getting-started/workspace` | Dashboard `main.tsx`, `Workspace.tsx`, `en.ts` and phone `Dashboard.tsx`. Check both dashboard menus and site versus fleet navigation. |
| `getting-started/joomla`, `wordpress` | `connectors/pkg_script.php`, package manifest, WordPress `siteheron.php` and `connector.php`. Check preflight, activation and existing plugin state. |
| `getting-started/license`, `permissions` | Dashboard `LicenseDialog.tsx`, `main.tsx` and `en.ts`, Joomla services `SharedLicense.php`, both `CmsHost.php` adapters, `Engine.php` and `Push.php`. Check direct and bundle licenses, domain proof and device grants separately. |
| `getting-started/scheduler` | `connectors/task/src/Extension/Monitor.php`, package installer, WordPress cron registration, `Engine::tick` and `Signals.php`. |
| `mobile/tour`, `inbox` | Phone `Sample.tsx`, `sampleData.ts`, `Views.tsx`, `Workspace.tsx`, `fleet.ts`, `LoginDetails.tsx`, `Intelligence.tsx`. |
| `mobile/pairing`, `access`, `troubleshooting` | Dashboard pairing prompts, phone `Pairing.tsx`, `protocol.ts`, `vault.ts`, `client.ts`, `Engine.php`, `Signals.php` and `Protocol.php`. |
| `mobile/reminders` | Phone `push.ts`, `pushEvents.ts`, `Views.tsx`, `mfa.ts`, dashboard Notifications, `Engine.php` and `Push.php`. |
| `updates/sources`, `manual`, `automatic`, `troubleshooting` | Dashboard `main.tsx`, `management.tsx`, `Automation.tsx`, both CMS inventory and software updater adapters, Joomla services `AcyMailingStarter.php` and `UpdateSources.php`, `Automation.php`, `Management.php`, `UpdateRelease.php`, `backup/Engine.php`. Compare a single offer, a batch and a group schedule. |
| `backups/setup`, `destinations`, `jobs` | Dashboard `BackupSetup.tsx`, `Destinations.tsx`, `DestinationDisconnect.tsx`, `BackupDeletion.tsx`, `BackupRetention.tsx`, `BackupWorkspace.tsx` and the setup, capture, archive, destination, retention and engine classes in `backup/`. |
| `backups/verify`, `restore` | Dashboard `Recovery.tsx`, `management.tsx`, `Management.php`, `backup/ManagedRestore.php`, `backup/Restore.php` and `backup/Engine.php`. Separate transfer verification, archive checks, restore tests and live recovery. |
| `backups/portable`, `migrate` | Dashboard `Portable.tsx`, `portableTransfer.ts`, `PortableActions.php`, `backup/Portable*.php` and `recovery/browser/` including `launch.jsx`, `wizard.jsx`, `Installer.php`, `Target.php` and `Migration.php`. |
| `security/findings`, `shield`, `files`, `login-protection` | Dashboard `Shield.tsx`, `LoginAttempts.tsx`, `management.tsx`, CMS security actions and session adapters, `Shield*.php` and `Login*.php`. |
| `security/intelligence` | Dashboard `ShieldIntelligence.tsx`, `ProductCoverage.tsx`, `Advisories.tsx`, `AdvisoryEvidence.tsx`, shared advisory, intelligence and product coverage code. Keep publisher-only controls out of customer instructions. |
| `security/mfa`, `passkeys`, `recovery` | Dashboard `Mfa.tsx`, `Mfa*.php`, `Passkeys.php`, each CMS login and account adapter, phone `MfaPanel.tsx`. Check alternate access before documenting revocation. |
| `admin/inbox`, `privacy`, `maintenance`, `troubleshooting` | Dashboard `main.tsx`, `Signals.php`, `Engine.php`, `Push.php`, CMS mail and license adapters, `connectors/com_siteheron/admin/sql/uninstall.mysql.sql` and WordPress `uninstall.php`. Trace reset, deactivation, removal and remote storage independently. |

## Before publishing a revision

1. Compare the relevant packaged PHP and administrator assets with the source. Use the mobile routes and sample data for button labels. Check the exceptions and confirmation text as well as the successful path.
2. Run the dashboard tests from the SiteHeron `react-app` directory with `node --test --test-concurrency=1 tests/*.test.mjs` in a configured test environment. Use only synthetic fixtures or the offline demo to refresh `static/img/siteheron/`.
3. In this portal, run `npm ci`, `npm run typecheck` and `npm run build`. Check for broken routes, images, heading anchors and sidebar IDs. Wrap wide tables in named, keyboard-focusable `table-wrapper` regions.
4. Check the short redirect, home card, Documentation dropdown, sidebar, local search and narrow-screen navigation. Repeat on the public site after the GitHub Pages deployment completes.
