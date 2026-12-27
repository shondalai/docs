---
title: "Install one update or a batch"
sidebar_label: "Manual and batch updates"
description: "Review available releases, share a full backup across a manual batch and check the result of each installation."
---

Open **Updates → Available** on the site. On a phone, open the site and tap **Updates → Releases**. Check the site address, package name, current and offered versions, and source. Allow time for a service interruption. A working [recovery plan](../backups/verify.md) matters even for a small version change.

## Choose the right action for one release

- **Review update** opens the backup choices for a single eligible release. Check whether the site offers a new full backup, skipping the backup or both. The same review works for a group.
- If you see **Update now**, check the full backup time and recovery point ID, or look for the instruction that a full backup will be created and verified before installation.
- **Back up and update** on the website or **Create a full backup and update** on the phone can appear when the database requires recovery on a separate site. Confirm that you can access the backup destination, unlock the backup and [restore on a separate empty site](../backups/migrate.md).
- **Recheck offer** refreshes what the site can authorize. If the only option is **Open Joomla updater** or **Open WordPress updater**, review the release there and arrange a backup separately. [Find out why a release is unavailable](troubleshooting.md).

An existing recovery point must meet the site's checks. These include a locally created, consistent, verified full backup captured less than 24 hours ago, for the current configuration, still unused for an update, and a current restore test. An imported archive, database-only copy or previously used point cannot simply be reused.

## Use one new backup for multiple releases

### Website

1. Select the eligible releases in **Available**. **Select all** or **Select first 20** speeds up selection. Review up to 20 releases at a time. If their backup options are incompatible, split the selection into smaller groups.
2. Choose **Review selected**. Check the installation order and each version change. A single eligible release can also go through this review.
3. Select **Create one full backup**. The site prepares and checks a new full copy before the first installation. If the backup check fails, installation stops.
4. Review any separate-site recovery warning. Confirm only if you can meet it. Authenticate with your current CMS password.
5. Follow progress. Recheck the installed versions in **Inventory** and try important site tasks after the batch completes.

<img src="/img/siteheron/joomla-batch.png" width="360" loading="lazy" alt="Sample review showing two releases in order and one full backup selected on a narrow dashboard." />

### Phone

1. With at least two eligible offers, tap **Select updates** in **Releases**. Choose packages for the same site.
2. Choose **One full backup**, or review the risk below if you are considering **Skip backup**.
3. Tap the review button showing the number of updates, for example **Review 2 updates**. Verify the exact versions and recovery plan, then confirm with device authentication.
4. Check the installed count and refresh the site. While the job is queued you can use **Cancel scheduled update**.

## When you already have independent recovery

For eligible selections, **Skip backup this time** omits the new backup for this manual job. Read and accept the risk before continuing. Verify the date and usability of your own copy first. The choice leaves existing [automatic update policies](automatic.md) unchanged.

The selection and skip options exclude core, SiteHeron and packages identified as commerce or payment related. A busy backup, restore or other conflicting operation can also prevent the action. On a phone, check [update and backup permissions](../getting-started/permissions.md).

## Follow progress

The stages cover **Checks**, **Backup**, **Download**, **Verify**, **Install** and **Site health** as applicable. **Cancel update** is available while work is queued. It stops pending installations. Changes already applied remain in place.

If the third release fails, check the installed versions of the first two before retrying. Remaining releases stop and the site does not automatically roll back earlier installations. [Investigate the failed stage](troubleshooting.md) before scheduling the remainder.
