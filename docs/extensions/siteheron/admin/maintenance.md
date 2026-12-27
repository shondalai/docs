---
title: Maintain, move or remove SiteHeron safely
sidebar_label: Maintenance and removal
description: Update the connector, prepare for a site move, reset local connections when necessary and retire a Joomla or WordPress installation safely.
---

Start with the smallest change that solves the problem. If a phone is lost, revoke that phone. If reminders are distracting, change notification preferences. **Reset local connections** clears monitoring history and settings for the entire installation.

## Before maintenance

1. Confirm that you can sign in to the CMS in a second browser while keeping your working session open. If you use SiteHeron MFA, test an alternative method and secure your [recovery codes](../security/recovery.md). A passkey registered to the original domain may be unavailable after a domain change.
2. Review [Inbox](inbox.md), **Updates** and **Backups**. Let active installations, transfers and cleanup finish. Resolve pending restores and decide whether to keep or undo a restored site before discarding a rollback copy.
3. Make and [verify a full backup](../backups/verify.md). Keep an independent copy, the restore tool, the cloud location and point ID if applicable, and the original recovery method. Store keys separately.
4. Record the settings you need to recreate, including scheduled updates, backup schedules, Shield protections, trusted devices and notification choices. Save any evidence needed for an ongoing investigation before resetting or removing the connector.

## Update the connector

Use the package for the correct platform. Keep the installed connector in place when upgrading. Deleting it first can erase local records.

- **Joomla** — Install the updated SiteHeron package through Joomla’s extension installer. Check the SiteHeron system, task and authentication plugins afterward. The installer can preserve a previously disabled plugin. Verify that only one **SiteHeron monitoring** task is active. See [Joomla installation](../getting-started/joomla.md).
- **WordPress** — Upload the updated plugin ZIP through the WordPress plugin installer and review the replacement prompt. Confirm the plugin is active. Visit the dashboard as an administrator so SiteHeron can finish any required setup and check its scheduled event. See [WordPress installation](../getting-started/wordpress.md).

After an upgrade, refresh **Overview**, check the [scheduler](../getting-started/scheduler.md) and confirm the expected version and license. Refresh a paired phone. Review **Backups → Destinations** and the next run. If Shield reports changed files, [compare the paths](../security/files.md) with the software you installed before trusting a new baseline.

## Stop access or reminders

<div className="table-wrapper" role="region" aria-label="Choose which SiteHeron connection to remove" tabIndex={0}>

| Goal | Action and effect |
| --- | --- |
| Stop one phone from approving sign-ins | Under **Security → Sign-in & MFA → Paired phones**, choose **Remove**. Its other paired permissions remain. Have another sign-in method ready. |
| Revoke a phone completely | Open **Access → Devices**, match the fingerprint, select **Revoke** and confirm **Revoke device**. Repeat for each site it could access. |
| Stop alerts on one phone | Open that site’s **Access → Turn off reminders** in the app. |
| Stop push for this installation | Choose **Access → Notifications → Disconnect reminders**. The phones can still refresh directly. The domain activation remains. |
| Stop site email | Under **Access → Notifications → Site email**, choose **Turn off email**. |
| Stop a backup schedule | Use **Backups → Destinations → Schedule**, clear **Enable schedule** and save. Review every destination separately. |

</div>

A revoked device needs a fresh pairing to reconnect. Removing the mobile app does not revoke the phone at the website. See [device access](../mobile/access.md) and [data retention](privacy.md).

## Move a site or prepare a staging copy

For a planned move, use [Restore to a new site](../backups/migrate.md). Keep the destination private with outbound email, payments, reminders and background jobs blocked until reviewed. The standalone restore creates a fresh configuration and leaves existing phone pairings behind.

A complete hosting clone can copy production settings and access credentials. Before letting it run, arrange a distinct site identity with your host. Keep the clone isolated from live integrations and production backup storage, including automatic deletion. Confirm you are looking at the copy before changing settings.

SiteHeron checks the CMS, canonical HTTPS address, environment and installation identity. Moving folders, changing the database prefix or replacing CMS secrets can invalidate saved connections. Storage settings can also depend on the original site path, database and secrets. Preserve access to the original storage and recovery details before making these changes.

If the dashboard says the installation changed, check the configured HTTPS address and environment with your host. Correct an accidental change first. If the move was intentional and the new identity is correct, reset the affected installation and reconfigure it. If you cannot open the dashboard, see [troubleshooting](troubleshooting.md).

## Reset local connections

:::danger
A reset removes all paired phones, including phones enrolled for sign-in. SiteHeron preserves MFA account settings and group policy. Confirm that each affected administrator has a working passkey for this domain or saved recovery codes before proceeding.
:::

1. Open **Access → Devices → Recovery → Reset local connections**. You may also see this action beside an installation-change warning.
2. Check the installation, review the warning, enter the current CMS password and confirm **Reset local connections**.
3. Refresh the dashboard. The reset clears the local inbox and activity history, push credentials, reminder settings, SiteHeron update rules, Shield login settings, manual IP blocks and the trusted file baseline. Recheck security settings and scheduled updates. Establish a new baseline only after verifying the files.
4. Review [license status](../getting-started/license.md), [backup destinations](../backups/destinations.md) and schedules separately. Resetting connections leaves external backup files and domain activation in place. It does not undo changes already made to the CMS.
5. [Pair trusted phones](../mobile/pairing.md) again, re-enroll the phones you use for MFA, configure reminders and confirm that a fresh sign-in works.

## Release a license when retiring a site

Skip this step for routine maintenance. Verify which sites and products use the activation first.

- **Joomla** — Disconnect reminders. Open **License → Status**. If **Release SiteHeron seat** appears, review the domain and select **Confirm release**. This releases the SiteHeron seat while keeping the other All Access products’ seats. Leave shared licenses in place for extensions still using them.
- **WordPress** — If **Deactivate domain** is available under **Access → Notifications**, review it before disconnecting reminders. Releasing this domain activation can affect every installation or other product sharing that license and domain. If you only want to stop push here, choose **Disconnect reminders**.

If the release control is unavailable, check the [license guide](../getting-started/license.md) and your account before uninstalling. Uninstallation alone does not release a remote license.

## Disable or uninstall

Before removing sign-in protection, arrange another working MFA method for affected administrators. Review any enforced policy and individual enrollments. Stop unwanted automation, revoke phones, review licensing and retain any needed recovery material. If you want to delete stored archives, [delete them explicitly](../backups/destinations.md#delete-an-individual-backup) while you still have working access.

### Joomla

For a temporary pause in scheduled checks, pause the monitoring task only. That also delays jobs and reminders. Keep the authentication and system plugins available for sign-in protection. Resume the task and check its next run afterward.

For permanent removal, uninstall the **SiteHeron package** through **System → Manage → Extensions**. Package removal deletes the monitoring task and SiteHeron’s local state and backup catalog tables. Shared Shondalai Core and licensing extensions remain available to other products.

### WordPress

In **Plugins → Installed Plugins**, **Deactivate** stops the connector and clears its scheduled monitoring and installation events. Its stored data remains. Reactivation can resume monitoring, so review pending work and automation before reactivating.

For permanent removal, choose **Delete** after deactivation. On a supported single-site installation, the uninstall routine removes the SiteHeron state and backup catalog tables and its security, schema, source and release options.

### After removal

Check the website and administrator sign-in. Review native CMS settings and any separately configured scheduled tasks. Inspect private server storage and cloud buckets for retained archives. Remove unused provider keys only after checking whether other sites still need them. Existing downloads, exported reports, phone data and hosting backups have their own lifetimes.
