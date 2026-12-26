---
title: Run a backup and follow its progress
sidebar_label: Run and monitor backups
description: Request a full backup from your phone or dashboard, read the history and troubleshoot overdue schedules or interrupted transfers.
---

Use **Back up now** before changing an extension or publishing a large edit. The request uses the website’s default destination. Your regular schedule stays enabled.

## Choose the right copy

A **full backup** includes supported website files and database tables. Choose this for restoring a website, moving hosts or testing recovery. A **database snapshot** records database changes between full runs. A snapshot taken after you uploaded new images does not contain those image files. Both the dashboard restore wizard and the standalone installer require a full backup.

SiteHeron captures tables belonging to the site’s database prefix. It omits selected temporary data and credentials, including login sessions, WordPress application passwords and SiteHeron pairing data. It excludes sensitive configuration files such as `configuration.php`, `wp-config.php` and `.env`, along with common cache, log and backup directories. Keep independent records of custom configuration and external storage. Treat every archive as sensitive because it can contain user accounts, orders and extension settings.

## Start a full backup

### From Joomla or WordPress

1. Open **SiteHeron → Backups → History**. Confirm the [default destination and its schedule](destinations.md).
2. Select **Back up now**. In **Request full backup**, enter your current CMS password and confirm.
3. Look for the new job in **Backup history**. Your site’s scheduler performs the work. You can return to the page later.

### From a paired phone

1. Choose the site, open **Backups → History** and refresh. Check **Default storage** and the last successful full backup.
2. Tap **Request full backup**, review the site and confirm the request. Complete device authentication when prompted.
3. Watch the percentage and check the capture time when the transfer finishes. The phone shows history for the default destination. For other locations, use the website.

The phone needs **View backups** and **Request backups**. If the button is missing, check [pairing permissions](../getting-started/permissions.md), the default schedule and any active job, pending restore or rollback copy.

## Read the job history

In the website’s **History** tab, use **All destinations** to select a location. The first 12 jobs appear initially. Choose **Show all backups** to see older entries. Open **Details & actions** for the backup ID, consistency and available checks.

History covers up to 50 recent jobs per destination. An older point may still exist in storage after it leaves the list. If you plan to keep a specific point longer, [save a portable archive](portable.md) or record its cloud folder and ID. Check your retention rule before relying on an older copy.

<div className="table-wrapper" role="region" aria-label="Read the job history" tabIndex={0}>

| What you see | What to do |
| --- | --- |
| Queued | Wait for the site scheduler to pick up the request. |
| Capturing | Keep the site files stable. Avoid installing software or uploading media during capture. |
| Uploading | Let the encrypted transfer finish. Large jobs can need several scheduler runs. |
| Uploaded or Storage checked | The transfer completed. Open [verification details](verify.md) before relying on this point for recovery. |
| Consistency unconfirmed | Choose a recent, consistent full backup or run a fresh one during a quiet period. |
| Check failed | Use a different verified copy. Check access to the storage location before retrying. |

</div>

To stop a running job on the default destination, choose **Cancel**, review **Cancel backup** and confirm. Earlier completed backups remain available.

## Resolve a stalled or overdue job

Open **Backups → Recovery → Recovery evidence**. Compare **Full transfer**, **Database transfer** and **Next run** with your schedule. A full capture also refreshes the database transfer time. SiteHeron flags runs more than 15 minutes overdue and active jobs with no progress update for over 30 minutes.

- **Joomla** — Follow **Scheduled tasks**. Check that **Task - SiteHeron** is enabled and **SiteHeron monitoring** runs every five minutes. Run the task once and recheck the dashboard.
- **WordPress** — Follow **Site Health** and check for missed scheduled events. SiteHeron schedules its monitor every five minutes through WordPress cron. If events remain overdue, ask your host to check cron execution.
- **A transfer failed** — Test the destination and check available space. For an eligible failed job, select **Retry** on the website or **Retry transfer** on the phone. This resumes the original encrypted transfer. The latest eligible job allows up to three retries within 24 hours of capture. A newer job replaces that retry opportunity.
- **Files changed during capture** — Pause deployments, large imports and media changes, then request a fresh full backup. A transfer retry cannot fix a changing source.

If a request times out, refresh the history before trying again. A queued job may already be running. SiteHeron allows a new manual backup request once every five minutes.
