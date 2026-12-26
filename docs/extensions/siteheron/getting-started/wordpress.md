---
title: "Install SiteHeron on WordPress"
sidebar_label: "Install on WordPress"
description: "Install the single-site plugin, confirm HTTPS and check the WordPress background event."
---

Use the WordPress plugin on each individual site. Version 0.7.0 requires **WordPress 6.5 or later**, **PHP 8.2 or later**, Sodium and mbstring. It rejects activation on WordPress Multisite, including attempts to use it for a single site within a network.

## Prepare the site

1. Confirm you have a current backup and can install and activate plugins. The dashboard requires the `manage_options` capability.
2. Check **Settings → General**. The **Site Address** is the address SiteHeron identifies as the site. WordPress uses its installation address for administration. Check that HTTPS works for both, especially if WordPress lives in a subdirectory.
3. The plugin needs an InnoDB state table. The database account must be able to create it on a new installation and read its structure. If your host provisions tables separately, ask it to check the activation error before retrying.

## Install and open

1. In the WordPress dashboard, choose **Plugins → Add New Plugin → Upload Plugin**.
2. Choose the WordPress ZIP from your Shondalai downloads. For this version the filename is `siteheron-wordpress-0.7.0.zip`.
3. Choose **Install Now**, then **Activate Plugin**.
4. Open **SiteHeron** in the dashboard menu over HTTPS. Compare the hostname with the site you intended to manage.
5. Choose **Refresh** and check **Updates → Inventory**. In **Settings**, look for **Last scheduled check** after the first background run.

WordPress schedules the first monitoring event about five minutes after installation. WP-Cron must actually run for queued work to advance. [Check scheduling](scheduler.md) if the time stays blank.

## WordPress-specific checks

- A site with file modifications disabled can still report software. Direct installation also depends on the relevant WordPress update capability and filesystem access. See [When an update is unavailable](../updates/troubleshooting.md).
- A missing or blocked WordPress REST endpoint can prevent phone requests even when the dashboard opens. [Troubleshoot the mobile connection](../mobile/troubleshooting.md).
- For push reminders, open **Access → Notifications** and use **Activate domain**. WordPress handles this inside SiteHeron. [Follow the WordPress verification steps](license.md).

To manage more than one independent WordPress or Joomla installation, repeat the installation on each site, then [pair each one](../mobile/pairing.md).
