---
title: Manage backup destinations and retention
sidebar_label: Destinations and retention
description: Switch storage folders, rotate access keys, manage schedules and cleanup, delete a backup or disconnect a cloud destination safely.
---

Open **SiteHeron → Backups → Destinations** on the website. Each destination has its own schedule, history and recovery method. The **Default** destination receives manual backups, phone requests and pre-update backups. SiteHeron also uses it for in-place recovery checks.

The dashboard supports up to 12 destinations when it can save the storage settings in the site database. On a phone, **Destinations** shows the storage summary. Make changes on the website.

## Switch to another bucket, folder or server storage

For example, to move from a shared S3 folder to a dedicated folder without losing a recovery option, keep the old connection in place through the first test.

1. Select **Add destination**. Choose a provider or **This server**, give it a distinct name and [finish setup](setup.md) including **Start first backup**.
2. Find the new destination and select **View history**. Confirm its first **Full** backup completed. Save the new recovery details separately from the old ones.
3. Select **Make default** on the new destination. Check the name, enter your administrator password and confirm. If it is paused, use **Schedule** to enable it.
4. [Check that you can unlock the new backup](verify.md). Keep the original destination available until the new one passes.
5. Decide whether to keep both schedules, pause the old schedule or [remove the old cloud connection](#remove-a-cloud-destination).

Changing the default leaves earlier backups in their original location. It also leaves both schedules intact. To keep a specific old point in the new location, [copy the backup](portable.md#copy-between-destinations) and retain its original recovery method.

If **Make default** is disabled, wait for active backups or updates to finish. A pending restore request or retained rollback copy can also lock storage changes.

## Change credentials or add a password

- **Rename or rotate keys** — Select **Edit**. To rotate a cloud key, select **Replace access keys**, fill in both new values and choose **Save changes**. Keep the old key active until the new key passes the test. Select **Test connection** to recheck saved settings at any time.
- **Add recovery password** — On the default destination protected by a key alone, select this action, supply the current recovery kit, enter and confirm a password and choose **Save recovery password**. New backups accept either method. Earlier copies may accept the new password on this site, but you still need the original kit for older archives elsewhere.

Each change requires your current administrator password.

## Change or pause a schedule

Open **Schedule** on the intended destination. Choose **Full backups** and, if useful, **Database snapshots**. A database snapshot captures more frequent data changes but cannot recreate a website on its own.

<div className="table-wrapper" role="region" aria-label="Change or pause a schedule" tabIndex={0}>

| Setting | Available interval |
| --- | --- |
| Full backups | Hourly through weekly, or a custom 60–10,080 minutes |
| Database snapshots | Off, every 15 minutes through weekly, or a custom 15–10,080 minutes |

</div>

Set **Enable schedule**, enter your administrator password and choose **Save schedule**. Confirm the **Next run**. Clear **Enable schedule** to pause scheduled backups and automatic cleanup for that location. Pausing the default also prevents new manual backup requests there.

## Manage retention

Select **Retention** on the destination. Choose a rule, review the summary, authorize automatic deletion if enabled, enter your administrator password and choose **Save retention**.

<div className="table-wrapper" role="region" aria-label="Manage retention" tabIndex={0}>

| Rule | Effect |
| --- | --- |
| **Keep all backups** | Turns off automatic cleanup. Individual deletions already requested continue. |
| **Remove older backups by age** | Removes eligible backups older than 1–3,650 days, using the number of days you enter. |
| **Keep a number of recent backups** | Keeps 1–1,000 per type. A value of 5 can keep five full backups and five database snapshots. |

</div>

Automatic cleanup protects the newest verified copy of each type and can retain additional points needed for recovery or updates. It skips imported copies. Review **Cleanup status** to see pending work and problems.

For cloud cleanup, grant object deletion only where SiteHeron stores these backups. Bucket retention rules can block deletion, and versioning can keep older versions billable.

## Delete an individual backup

1. Go to **History**, filter by destination and expand **Details & actions** on the exact point. You can also use **Destinations → Recent backups**.
2. Choose **Delete**. Check the destination, capture date and backup ID. Save another copy before deleting the last full backup.
3. Acknowledge that deletion is permanent. If this is the last full backup at the destination, type `DELETE`. Enter your administrator password and select **Delete backup**.

**Protected from deletion** can appear for a point reserved for recovery. Finish any active work and check again. If **Backup deletion incomplete** appears, check permissions and storage rules, then choose **Retry deletion** when available. A partially deleted copy cannot be restored.

For a failed job, **Remove record** clears the history entry. Any files left in storage stay there.

## Remove a cloud destination

Use this when you want the website to forget a cloud connection and leave the archives in place.

1. Make another destination the default. On the old destination, open **Cloud folder and recovery details → Save recovery details**. The text file contains the location and recent backup IDs. Store the matching password or kit separately.
2. Select **Remove destination**. If its schedule is active, enter your administrator password and choose **Pause schedule**. Then choose **Remove destination** again.
3. Confirm the folder and that you saved the recovery details. Type `DISCONNECT`, enter your administrator password and select **Disconnect destination**.

SiteHeron removes the connection, schedule and local history. The provider keeps the objects and access keys. Review whether those keys should remain active. Adding the same folder again creates a new site folder. Use the saved path and ID to [import](portable.md) or [restore](migrate.md) older copies.

This action applies to cloud storage. It is unavailable for **This server** and for a default destination until you switch the default.

## Understand storage warnings

**Temporary storage** means locally stored files can disappear when the host clears its working space. Choose cloud storage for an independent copy.

**Temporary settings** means the host can clear the saved schedule and connection. Objects already uploaded to the bucket remain there. Preserve the full cloud folder, IDs and recovery credentials so you can reconnect and recover. When the dashboard reports that settings are stored in the website database, schedules and encrypted storage settings persist there.
