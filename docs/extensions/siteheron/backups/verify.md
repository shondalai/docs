---
title: Verify a backup and test recovery
sidebar_label: Verify and test
description: Understand automatic storage checks, verify encrypted contents and test whether a full backup can replace the current site.
---

You can leave routine storage checks to SiteHeron. **Test the first full backup at each destination** and repeat periodically, especially after changing storage or installing software that changes the database. A successful transfer alone cannot tell you whether you still have the right recovery key.

## Know which check passed

<div className="table-wrapper" role="region" aria-label="Know which check passed" tabIndex={0}>

| Result | What SiteHeron checked |
| --- | --- |
| **Uploaded** or **Upload verified** | The transfer completed and passed its storage checks. |
| **Storage checked** or **Readback passed** | SiteHeron recorded an integrity check of the encrypted copy. This check needs no recovery password or key. |
| **Contents verified** or **Archive verified** | SiteHeron unlocked the archive and checked its contents. Your live site stayed in place. |
| **Tested** | SiteHeron staged the files and database privately. Check whether **Use tested copy** is available and read any warning before planning a switch. |

</div>

Scheduled checks work through eligible stored copies in batches. A copy becomes due for another automatic check after seven days. Actual completion depends on the scheduler, storage access and the number of parts to check. A failed read can also mean the site temporarily lost access to the bucket.

The **Monthly recovery check due** reminder is separate. With the schedule enabled, SiteHeron looks for a recorded restore test or archive check in the last 30 days, allowing 30 days after the first full backup. Check a recent full point created at that destination. Verifying an imported copy does not reset the reminder.

## Check a specific backup

1. In the website administrator, go to **SiteHeron → Backups → History**. Filter by destination. Find a full backup and check the capture date, size and ID under **Details & actions**.
2. Select **Verify archive** or **Test restore**, whichever the row offers. You can also use **Open restore wizard → Choose a full recovery point**.
3. Verify the location and backup ID again. Under **Unlock backup with**, choose **Recovery key file** and select the matching JSON kit, or choose **Recovery password** and enter the password for this copy.
4. Enter your current **Administrator password**. Select **Verify archive** or **Test restore**. Leave the page open while the site reads the backup. Cloud checks can download the entire backup to the site.
5. Review the file and table counts and any warning. If your goal was to test, select **Close**. A test does not switch the live database.

If you selected a secondary destination, the wizard may only show **Restore on an empty site**. Use the [standalone installer](migrate.md) for an independent check. For an original backup that supports in-place recovery, you can also [make the destination the default](destinations.md) first. Imported copies always require a separate site.

## Interpret the result

**Archive verified** confirms that the archive could be opened. For a site that requires separate recovery, the next useful test is to [restore a private copy](migrate.md) and sign in to it. Check several pages, recent media and a key customer workflow before considering the recovery tested.

**Use tested copy** means that point passed the in-place checks. If you intend to switch, follow [restore on the current site](restore.md). The test must be under 24 hours old and match the exact point. SiteHeron rechecks eligibility before replacing anything.

On a phone, refresh the site and open **Backups → Recovery → Verification** to review the latest result. A phone can request a switch when eligible. Unlocking and testing an archive takes place on the website or in the standalone installer.

## When a check fails

- **Wrong key or password** — Match the kit to the original destination and date. An older export can still require the key used before you added a password.
- **Storage check failed** — Test the connection, confirm the backup is still present and check read access. Keep other good copies. SiteHeron pauses automatic cleanup during an integrity failure and can retry the read later.
- **Separate restore required** — The backup can still be useful. Some database structures can be captured safely but need an empty database for recovery.
- **Tested with a warning** — Changes to code or unsupported files, database permissions or an incompatible schema can block a live switch. Keep the archive and check it on an isolated site.
