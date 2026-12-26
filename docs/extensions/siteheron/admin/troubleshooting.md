---
title: "Troubleshoot SiteHeron by symptom"
sidebar_label: "Troubleshooting"
description: "Quickly find the right check for a missing dashboard, stale report, failed login, backup problem or disconnected phone."
---

Start on the affected site. Confirm the hostname in **Settings → Site details**, check the environment and note the local time of the problem. Compare **Last inventory** with **Last scheduled check**. These two readings help separate a site connection issue from delayed background work.

## I cannot reach a control

- **No dashboard after installation** — confirm the correct [Joomla package](../getting-started/joomla.md) or [WordPress plugin](../getting-started/wordpress.md), HTTPS and [administrator permissions](../getting-started/permissions.md).
- **License active but no push** — check [domain verification](../getting-started/license.md) on the website, then [reminder enrollment](../mobile/reminders.md) for that specific phone.
- **The site works in a browser but my phone cannot refresh** — compare the address and fingerprint, then follow the [mobile connection checks](../mobile/troubleshooting.md). Keep a working MFA method before replacing a pairing.
- **I cannot finish sign-in** — keep any working administrator session open. Check the outstanding request, use a registered [passkey](../security/passkeys.md) or follow [account recovery](../security/recovery.md). Never approve a request you did not initiate.

## Reports look wrong or incomplete

- **Alerts remain after acknowledgement** — compare the [review state](inbox.md) with the actual finding. Check for pending sign-in requests in the [mobile inbox](../mobile/inbox.md).
- **The check time never advances** — verify the [Joomla task or WordPress cron event](../getting-started/scheduler.md).
- **No available updates** — look for failed or old [software sources](../updates/sources.md). For a missing action or failed job, check [update eligibility and health](../updates/troubleshooting.md).
- **Only some packages have advisory coverage** — check source health, product matching and the last successful [Shield Intelligence scan](../security/intelligence.md).
- **The site reports an unfamiliar sign-in or changed files** — review [login evidence](../security/login-protection.md) and [file differences](../security/files.md) before trusting changes.

## A backup or restore is blocked

Check [destination settings](../backups/destinations.md) and the [job result](../backups/jobs.md). A successful transfer, a readable archive and a tested recovery answer three different questions. [Verify the backup](../backups/verify.md) before investigating [in-place restore](../backups/restore.md) or [recovery on another server](../backups/migrate.md).

## Prepare a useful support report

Record the connector version, CMS and PHP versions, dashboard or app screen, action taken, time with time zone, last successful step and exact error. For a release issue include the installed and offered versions. For a scheduled job include the last run and stage. Mention whether the problem affects one device, one site or all sites.

Remove credentials, license keys, pairing QR codes, one-time codes, recovery kits, personal data and private storage addresses from any screenshots or reports. Preserve local evidence before [resetting or uninstalling](maintenance.md).
