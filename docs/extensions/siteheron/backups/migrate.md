---
title: Restore to an empty site or move to a new host
sidebar_label: Restore to a new site
description: Prepare an isolated destination, use SiteHeron Restore with an archive or cloud backup and check the recovered website before publishing.
---

Use **SiteHeron Restore** when the original website is unavailable, you want to move hosts or your dashboard says **Separate restore required**. You can also use it for a realistic recovery test while the original site stays online. The tool rebuilds the same CMS as the backup.

:::warning
Use a private destination. A backup can contain real customer data, saved credentials and code. Block outgoing mail, payments, webhooks and scheduled jobs at the host before you begin. Keep this copy away from visitors until you have checked it.
:::

## Gather what you need

- A **consistent full backup** and its matching recovery password or JSON kit. You can use a [single encrypted archive](portable.md), the original cloud folder and backup ID, or a private copy already on the recovery host.
- The saved HTML restore tool. While the original dashboard is available, open **Backups → Recovery → Restore to another site → Download restore tool**. Keep the HTML file somewhere accessible if the site goes down.
- A Linux host with 64-bit PHP 8.2 or later, Sodium, MySQLi, mbstring and zlib. Direct cloud access also requires cURL with AWS signing support. Allow room for two encrypted copies, the restored files and the database.
- An empty MySQL database and a dedicated user with permissions for that database. Prepare the database host, port, name, username and password. Use a local or private database server.

Use your hosting panel to separate the following locations.

<div className="table-wrapper" role="region" aria-label="Gather what you need" tabIndex={0}>

| Location | Purpose |
| --- | --- |
| **Recovery hostname** | A private, empty HTTPS subdomain with PHP enabled. Only the one-time installer goes in its public folder. |
| **New site folder** | A separate, empty, private folder outside all public websites. The installer writes the recovered site here. |
| **New site address** | The HTTPS address the restored site will use. Its hostname must differ from the recovery hostname. Include the site subfolder if applicable. |

</div>

The destination folder must be writable by PHP, with owner-only permissions (`0700`). The installer can create the final folder if its parent is suitable. Never point it at the existing website or an existing database.

## 1. Create the one-time installer

1. Open the downloaded **SiteHeron-Restore.html** directly from your computer in a current browser. Keep this tab open.
2. Enter **Recovery hostname** as a hostname alone. Enter **New site folder** as the absolute Linux path from File Manager. Enter **Database host** and **Port**.
3. If your backup is already on that host, expand **Already have a backup on this host?**. Supply the private absolute path to a `.siteheron` file or the folder ending in the 32-character backup ID that contains the manifest and parts. Otherwise leave it blank.
4. Select **Create installer → Download installer**. In File Manager, upload only the generated PHP file to the top folder of the recovery subdomain. Keep the generated filename.
5. Copy the one-time access code from the offline tab. Select **Open installer**, paste it into **Access code** and select **Continue**. The code opens this installer. You still need your recovery method for the backup.

The installer expires four hours after creation. If you lose the code or the installer expires, remove the old PHP file and generate another.

## 2. Verify the source

Choose **Recovery kit** or **Recovery password** and provide the matching credentials. Select **Backup location**.

- **Archive on this device** — Choose the full `.siteheron` file. After a connection loss, select the same file to resume. Select **Start this upload over** only if you want to restart.
- **Private backup on this server** — This appears if you specified a private path when creating the installer. The installer works from a copy.
- **Cloud provider** — Choose Amazon S3, Cloudflare R2, DigitalOcean Spaces or Wasabi. Check the bucket and region or R2 account ID, then enter the full folder within the bucket and the backup ID separately. Include the site-specific folder and omit the outer slashes. Use read-only credentials for that backup. A kit may offer to fill the location for you.

Select **Verify backup**. Check the reported CMS, date, point ID, file count and table count. If you chose the wrong point, select **Change backup**. To end a verification-only test here, select **Cancel recovery → Remove installer**.

## 3. Restore the private copy

1. Enter the **New site address** and check the **Original site address**. Use HTTPS for both. Enter the **Site name** for Joomla. Check **Original folder** if you want matching file paths updated.
2. Supply the empty database name and dedicated user credentials. If the report calls for rebuilding the VidyaLMS course list, the database user also needs permission to create and show views.
3. Decide whether to **Set a new password for one administrator**. By default users keep the password hashes from the backup. To reset one eligible, enabled administrator, enter the exact existing username and a new password of 14–72 bytes without spaces at either end. This option cannot create an administrator or elevate a user.
4. Confirm the folder and database again. Check the box confirming you trust the backup and isolated the destination. Type the destination hostname exactly in **Confirm destination** and choose **Restore site**.
5. Keep the window open. On **Your private copy is ready**, review the file, table and user counts, skipped fields and password-reset result. If no eligible administrator matched, the original password remains in effect.

## 4. Test before moving visitors

Use your hosting panel to point a private preview at the restored folder. The installer creates a fresh configuration. Review custom settings, secrets and integrations with the destination host.

- **Joomla** starts offline with outgoing mail disabled. Review **Global Configuration**, including mail and site availability.
- **WordPress** starts in staging mode. The generated configuration disables WordPress cron and automatic updates and blocks external HTTP requests. A must-use plugin blocks WordPress mail. Review `wp-config.php` and `wp-content/mu-plugins/siteheron-recovery-block-mail.php` before going live.

Test administrator and customer sign-in, multifactor authentication, images, navigation and a representative workflow. Existing sessions and device pairings do not carry over. Pair trusted devices again and [configure backups](setup.md) for the recovered site.

The installer updates matching links and paths in supported CMS fields. Inspect custom extension data, hard-coded addresses, unusual encodings and any skipped fields. Confirm the installer removed itself and its temporary recovery files. If cleanup failed, use File Manager to remove the specified installer and private recovery work folder.

For a live move, account for orders and edits made since capture before directing visitors to the recovered folder. Re-enable only the services you intend to run there. Keep the original site and your backup available until the replacement passes your checks.

## If restoration stops

If the connection drops during the switch, inspect the destination in File Manager before retrying. If writing began and the installer reports a partial restore, keep that copy offline. Start over with a new installer, a fresh empty folder and an empty database. Preserve the original backup and avoid retrying against partially restored data.
