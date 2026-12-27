---
title: Restore an earlier backup on the current site
sidebar_label: Restore on this site
description: Test a full recovery point, review a phone request, confirm an in-place restore and keep or roll back the previous copy.
---

Use this path when the dashboard is available and you need to recover earlier data or supported images. For a lost website, a move to a new host, changed application code or a point marked **Separate restore required**, [restore to an empty site](migrate.md).

:::danger
An in-place restore replaces the current database with an earlier copy. New orders, users, edits and password changes since capture may disappear. Pause writes and arrange a way to recover newer transactions before confirming the switch.
:::

## Check whether this site can switch in place

The wizard tests an original, consistent full backup on the default destination. It compares files and checks whether it can switch database tables together safely. A changed plugin, template or core file can block the switch. SiteHeron limits in-place file changes to supported images in specific media folders.

<div className="table-wrapper" role="region" aria-label="Check whether this site can switch in place" tabIndex={0}>

| Platform | Before switching |
| --- | --- |
| Joomla | Keep the SiteHeron system plugin enabled. Joomla must use database sessions so the switch can invalidate logins. Supported image changes are under `images`. |
| WordPress | Pause any persistent external object cache through your host before switching. Old login data can survive in that cache. Supported image changes are under `wp-content/uploads`. |

</div>

SiteHeron checks JPEG, PNG, GIF and WebP files, their paths and image types. A changed PDF, script, unsupported filename or extension file can require separate recovery. A site with foreign keys, generated columns or certain database views may also need an empty database. The in-place switch checks for MySQL 8.0.11 or later, or MariaDB 10.6.1 or later, and the ability to create and switch private tables.

## 1. Choose and test the exact point

1. Sign in to the website as a [recovery administrator](../getting-started/permissions.md). Open **SiteHeron → Backups → History**.
2. Find the last good full backup before the incident. Check the date, destination and ID. Choose **Restore**, or use **Open restore wizard → Choose a full recovery point**.
3. Review the site and date. Unlock the backup with its original kit or recovery password. Enter your current administrator password and choose **Test restore**.
4. Review the file and table counts and any warning. Stop here if you only wanted a [recovery test](verify.md).

A successful test for this exact copy is required within the previous 24 hours. **Verify archive** checks content for a separate restore. **Restore copy** on a secondary destination can guide you through export. If the point is an eligible original, you can [change the default](destinations.md) and test it there.

## 2. Review a phone request if you have one

You can complete recovery entirely in the dashboard. To start from a phone, pair it with **View backups** and **Request a restore**. Open the site’s **Backups → Recovery**, then **Choose a backup**. Use **Older backups** to expand the list. Look for **Review restore options**, **Export for restore** or **Continue restore**. These actions open the website workflow for the selected point. Sign in again if asked.

After an eligible test, refresh the phone. A device with restore permission can choose **Request restore** or **Restore this point** while the offer is available. The offer lasts up to one hour after the test. A request expires after at most 15 minutes and can expire sooner if the offer ends.

In the dashboard, open **Backups → Recovery → Check restore status**. Wait for the scheduler to check the request. Confirm the point ID matches the intended backup. If anything differs, choose **Cancel restore** on the website or **Cancel restore request** on the phone. An approved request still needs the final switch in the website administrator.

## 3. Confirm the live switch

1. Pause orders, edits, imports and scheduled jobs that write to the site. Wait for any update to finish. Keep the website’s scheduler available until it has checked a pending phone request.
2. In **Open restore wizard**, review the tested point and select **Use tested copy**. If the test has expired, run it again.
3. Supply the matching recovery password or key again. Type the exact hostname displayed in the wizard. Confirm you have paused writes and accept the potential loss of changes since the displayed time.
4. Enter your current website administrator password and choose **Restore site**. The site briefly enters maintenance. Wait for **The recovery point is live**.
5. Choose **Return to sign-in**. Use credentials valid at the backup date. Check accounts, recent content, media, administrator access and any transactions that need reconciliation. Review multifactor sign-in and pair trusted devices again.

## 4. Decide what to do with the rollback copy

Keep writes paused until you decide. Open **Backups → Open restore wizard**. When **A rollback copy is available** appears, choose one path.

- **Return to the previous site** — Choose **Roll back**, type the hostname, enter your administrator password and select **Roll back site**. This replaces the restored database and applicable media with the previous copy. Changes made since the switch are lost. Changed files or table structure can prevent rollback.
- **Keep the restored site** — Once your checks pass, choose **Remove checkpoint**. Type the hostname, enter your administrator password and choose **Delete rollback copy**. This permanently removes the quick rollback option.

After a restore or rollback, check all destinations. SiteHeron disables their backup schedules during the switch. Re-enable the schedules you need, confirm the next runs, review paired devices and resume normal activity.

If a switch stops unexpectedly, keep the site isolated and preserve the recovery kit and checkpoint. Ask your host to inspect the recovery journal before retrying or deleting files.
