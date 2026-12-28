---
title: "SiteHeron for Joomla and WordPress"
sidebar_label: "Welcome"
description: "Install SiteHeron, connect a phone and manage software, backups, security and sign-ins across your sites."
---

SiteHeron runs inside each website you manage. The Joomla component or WordPress plugin gives you that site's dashboard. The mobile app brings the sites you pair into one workspace. A phone can have different permissions on each site.

These guides cover **SiteHeron 0.7.0**. Start on the site if you want to configure backups, choose a recovery method or control what a phone can do. Start on your phone if you want to see which site needs attention first.

## Connect your first site

1. [Install the Joomla package](getting-started/joomla.md) or [activate the WordPress plugin](getting-started/wordpress.md). Open the site dashboard over HTTPS.
2. [Check the site address and inventory](getting-started/workspace.md). Confirm that the [background check](getting-started/scheduler.md) runs on its own.
3. [Pair a phone](mobile/pairing.md) with just the [permissions](getting-started/permissions.md) it needs. To get alerts with the app closed, also [verify your domain](getting-started/license.md) and [enable reminders](mobile/reminders.md).
4. [Save a full backup](backups/setup.md) and [test recovery](backups/verify.md) before your first maintenance window.

You can use the dashboard without a phone. To try the app before connecting a site, download SiteHeron from the [App Store](https://apps.apple.com/app/siteheron/id6851019026) or [Google Play](https://play.google.com/store/apps/details?id=com.shondalai.siteheron) and tap [Explore sample sites](mobile/tour.md).

## What would you like to do?

<div className="table-wrapper" role="region" aria-label="SiteHeron task guide" tabIndex={0}>

| I need to… | Start here |
| --- | --- |
| Decide whether an alert needs action | [Read the inbox](admin/inbox.md) and [check advisory coverage](security/intelligence.md) |
| Install several fixes after one backup | [Review a batch](updates/manual.md) and [check the result](updates/troubleshooting.md) |
| Let routine patches run overnight | [Set automatic rules and recovery policies](updates/automatic.md) |
| Investigate a change I did not make | [Compare files](security/files.md) or [review failed logins and block an IP](security/login-protection.md) |
| Protect an administrator account | [Set up MFA](security/mfa.md), [add a passkey](security/passkeys.md) and [prepare for a lost device](security/recovery.md) |
| Change storage or remove old backups | [Manage destinations and retention](backups/destinations.md) |
| Recover data on the same site | [Check restore eligibility and approvals](backups/restore.md) |
| Rebuild on a different server | [Export an archive](backups/portable.md) and [restore on an empty host](backups/migrate.md) |
| Remove an old phone | [Revoke device access](mobile/access.md) |

</div>

## A practical first check

Open **Updates → Inventory** and find a package you know is installed. Compare the installed version with the CMS. Then open **Updates → Sources** to see when its update information was last verified. A blank update list is only meaningful when the relevant sources are current. [Read the source report](updates/sources.md).

If the site looks different from these instructions, check [which permissions you have](getting-started/permissions.md) and [troubleshoot by symptom](admin/troubleshooting.md).
