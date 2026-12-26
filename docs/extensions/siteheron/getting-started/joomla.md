---
title: "Install SiteHeron on Joomla"
sidebar_label: "Install on Joomla"
description: "Check Joomla requirements, install the complete package and verify that SiteHeron monitoring runs."
---

Use the **Joomla package** from your Shondalai downloads. The package installs the administrator component, the SiteHeron system, task and authentication plugins, the shared Shondalai library and the shared licensing plugin.

## Before installing

- Use Joomla **5.4 or later** and PHP **8.2 or later**. The installer checks for Sodium, the mbstring function `mb_strcut` and a MySQL database driver (`mysqli` or `mysql`).
- Open the administrator using the site's intended public **HTTPS** address. If your host gives you both a temporary address and the final domain, use the final domain.
- Use an account allowed to install packages and administer SiteHeron. A Super User can perform the initial setup. [Check access requirements](permissions.md).
- Keep a working backup of the site and database before installing or upgrading.

## Install the package

1. In Joomla, open **System → Install → Extensions**.
2. Under **Upload Package File**, select the complete ZIP. For version 0.7.0 the file is `pkg_siteheron-0.7.0.zip`. Leave the ZIP intact.
3. Wait for the installation result. Read any warning about creating the monitoring task.
4. Open **Components → SiteHeron**. Check the address on **Overview** and in **Settings → Site details**. On an unconfigured installation, the administrator visit can record the site's canonical address for future checks.
5. Choose **Refresh** and inspect **Updates → Inventory**. Verify that the site and installed versions match the installation you intended to manage.

## Check the plugins and first run

Under **System → Manage → Plugins**, search for SiteHeron. The package normally enables the task and system plugins and enables its authentication plugin on first installation. An upgrade can preserve a deliberately disabled system plugin. The authentication plugin helps complete a verified administrator sign-in. Installing it alone does not enroll an account in MFA.

The installer tries to add **SiteHeron monitoring** every five minutes. If an entry already exists the installer leaves its schedule alone. Check for a recent **Last scheduled check** in Settings. If it stays empty, follow [Check the scheduler](scheduler.md).

## If the dashboard or license is missing

- **The installer stops.** Check the PHP version and extensions in the web server's PHP configuration, then the site's database driver. Confirm you uploaded the package ZIP.
- **I see the menu but cannot open the dashboard.** Verify HTTPS and both SiteHeron component permissions. Check whether Joomla requires a password reset for your administrator.
- **I cannot see License.** Check installer access and the shared system licensing plugin. The installer preserves existing shared plugin settings, including a previous disabled state. Check with the other extension owners before changing it.

Next, [activate the license](license.md) or [tour the dashboard](workspace.md).
