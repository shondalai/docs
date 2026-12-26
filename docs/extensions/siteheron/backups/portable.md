---
title: Download, copy and import encrypted archives
sidebar_label: Portable archives
description: Save a backup as a single .siteheron file, copy it between destinations or import it from a device, private server folder or cloud bucket.
---

Use **SiteHeron → Backups → Recovery → Portable backups** in your website administrator. These controls require a configured destination with persistent settings and [recovery administrator permissions](../getting-started/permissions.md).

<div className="table-wrapper" role="region" aria-label="Backup options" tabIndex={0}>

| Goal | Action |
| --- | --- |
| Keep a single encrypted file on your computer | **Download archive** |
| Keep the same point at another connected destination | **Copy backup** |
| Add an existing archive to this site’s storage | **Import archive** |
| Rebuild a website on an empty host | Use the [standalone restore tool](migrate.md) directly |

</div>

A portable archive keeps the original encryption. Save its matching password or kit separately. If you want to recreate a website, choose a **full** backup. A database-only export lacks the site files.

## Download one archive

1. In **History**, find a completed point and expand **Details & actions → Download archive**. If you started in **Portable backups**, choose **From** and **Backup**. Check the type, date and ID.
2. Enter your **Current CMS password** and select **Save encrypted archive**. The download stays encrypted, so you can export it without opening the contents.
3. Choose a private save location if prompted. Keep the window open through the transfer. The password field clears when the download starts.
4. When **Your encrypted archive is ready** appears, check that the browser finished saving the `.siteheron` file. Keep the file intact. Under **Backups → Recovery**, select **Download restore tool** and save the tool separately.

To check that an exported full archive opens, use **Verify backup** in the [standalone installer](migrate.md). You can stop after verification and remove the installer without writing a new site.

## Copy between destinations

Connect the [second destination](destinations.md) first. On the original backup, open **Details & actions → Copy backup**, or start from **Portable backups → Copy backup**.

1. Confirm **From** and **Backup**, then choose another destination in **Save to**.
2. Under **Unlock the source backup with**, provide the **Original recovery kit** or the **Recovery password** for this point.
3. Enter your **Current CMS password** and select **Verify and copy**.
4. Wait for **Backup verified and saved**. Select **Done** and check the destination’s history.

The original stays in place. The copied point retains its original backup ID and recovery method. The receiving destination’s password does not replace them. The new entry is an imported copy for separate recovery.

## Import an archive

Select **Import archive**, then choose **Import from**.

<div className="table-wrapper" role="region" aria-label="Import an archive" tabIndex={0}>

| Source | What to enter |
| --- | --- |
| **File on this device** | Select the original `.siteheron` file. |
| **Private folder on this server** | Enter the filename only, such as `daily.siteheron`. This requires a private import folder already configured by your host. If unavailable, upload from your device. |
| **Amazon S3**, **Cloudflare R2**, **DigitalOcean Spaces** or **Wasabi** | Provide the bucket, region or R2 account ID, full folder above the backup ID, backup ID and read-only access keys for the source. |

</div>

For a cloud archive, refer to **Destinations → Cloud folder and recovery details** on the source website or your saved location file. If the object path inside the bucket has the form `clients/garden/site-folder/backup-id/manifest`, enter `clients/garden/site-folder` as the folder. Include the actual site-specific suffix, omit leading and trailing slashes, and put the 32-character **Backup ID** in its own field. The bucket name goes in a separate field.

Choose **Save to**. Supply the original recovery method and your current website password. Select **Verify and import** and keep the window open until verification finishes. Check the imported entry in **History**.

The destination must use the same CMS as the source archive. Importing stores the copy for [recovery on an empty site](migrate.md). The current website remains live and unchanged.

## Resume or resolve a transfer

- **Interrupted upload** — Select the same unchanged file again within two hours to resume. If the transfer expired, start a new one. **Discard transfer** removes temporary transfer files when offered.
- **Duplicate backup** — Check the target history for that ID or choose another destination. SiteHeron refuses to overwrite an existing point.
- **Large download** — Above 128 MiB, the browser needs direct file saving or private browser storage. Free space on your device or try a browser with direct saving. For recovery from a cloud bucket, you can skip the download entirely.
- **Invalid kit or password** — Use the credentials in effect when the source copy was made. If you added a password later on the original website, an older export may still require the original kit.
- **Controls disabled** — Finish an active backup, pending recovery or rollback review before importing or copying again.
