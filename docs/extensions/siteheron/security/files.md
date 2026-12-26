---
title: "Monitor file changes and review a trusted baseline"
sidebar_label: "File integrity"
description: "Create a trusted reference, compare Joomla or WordPress files, examine reported paths, and decide when to accept a new baseline."
---

A trusted baseline records fingerprints of the files on the site. It helps you spot changes after an update or between deployments. Keep a separate backup for recovery. Fingerprints cannot restore a file or tell you whether its contents are safe.

## Start monitoring

1. Confirm the site matches a known clean installation or approved deployment. If you already suspect a compromise, investigate before recording a baseline.
2. Open **Security → Shield → File integrity**. On the phone, open **Security → Shield → Files**. You need [Shield management access](./shield.md).
3. Select **Create baseline**. Read the warning, confirm that the files are trusted and authenticate. Keep the page open for faster progress. The site scheduler can continue the work after you leave.
4. Wait for **Monitoring** and check the **Trusted baseline** date. Select **Run file scan** to make the first comparison.

With the scheduler running, critical file checks are due every 15 minutes and a full comparison is due daily. Check **Critical files** and **Last full scan** for the actual times. If those timestamps fall behind, check that scheduled tasks are running.

## What the scan covers

The scan starts in the CMS installation directory. Critical paths include the main entry file and server configuration files. Joomla also checks files such as `configuration.php` and `administrator/index.php`. WordPress checks files such as `wp-config.php`, `wp-login.php` and selected cache or database integration files.

A full scan compares eligible regular files. It skips common cache, temporary, log and version control directories and does not follow symbolic links. Under Joomla’s `images` and WordPress’s `wp-content/uploads`, it focuses on code and configuration files. Ordinary uploaded media, database rows and content outside the installation need separate checks.

## Investigate a report

Open **Inbox → Site files changed → Review files and rescan**. On the phone choose **Review file report**. Review these details before changing the baseline.

- **Added**, **Changed** and **Removed** describe the difference from the trusted baseline. Start with **High priority** scripts and configuration files. A file’s type determines priority, so a normal update can also produce high-priority entries.
- **File time**, when available, helps you compare a change with maintenance records. Installers can preserve old timestamps. Check the exact path and contents against the approved package or deployment.
- **Who made the changes?** may include recent Joomla actions when logging and activity access are available. Use **Open Joomla action logs** for context. On either CMS, check deployment and hosting records before attributing a file to a person.

Use **Show more files**, **Next files** and **Previous files** for longer reports. In the web dashboard, **Download report** appears for larger lists. The JSON file includes the site address, scan times, counts and retained paths. Long paths may be shortened and some characters replaced with `?`. Confirm the full path on the server before acting. Store the report privately.

Compare the listed and total counts. Shield retains up to 8,192 paths and can reach its storage limit earlier. Older scans may contain only a sample. A JSON export with `complete` set to `false` omits some differences. Run another scan for an older sample. If differences still exceed the report, compare the whole deployment with a trusted copy.

## Decide whether to replace the baseline

**For unexplained changes**, preserve a copy for investigation, check activity and restore the affected files from a trusted source. Choose **Run file scan** again to compare against the existing reference. A rescan leaves the site files untouched.

**For a verified release**, check every difference, including files outside the expected extension directory. When the entire current installation is trusted, choose **Replace baseline**. In the dashboard, type the displayed hostname and confirm. Wait for the new baseline timestamp and run a comparison again.

:::warning
Replacing the baseline accepts all current differences together. You cannot approve one path at a time. Acknowledging an alert leaves the baseline unchanged.
:::

## If a scan is incomplete

Wait for any deployment to finish, check file permissions and symbolic links, and retry. A scan can also stop at a storage or file size limit. If the original approval expired or permissions changed, have a Shield manager review the files and start again. An incomplete scan cannot establish that the site is unchanged.
