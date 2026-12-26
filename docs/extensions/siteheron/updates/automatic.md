---
title: "Schedule automatic updates"
sidebar_label: "Automatic updates"
description: "Choose eligible releases, set a UTC window, compare Strict, Balanced and Advanced, and resume a paused schedule."
---

Use **Updates → Automatic** for extensions that can be handled without reviewing every offer. If you need to install several releases immediately with one shared backup, use a [manual batch](manual.md).

## Schedule one or several packages

1. Confirm that [scheduled checks](../getting-started/scheduler.md) run regularly. On a phone, verify that your pairing includes [Manage automatic updates](../getting-started/permissions.md).
2. Choose **Auto** beside a package. To assign the same settings to several eligible packages, select up to 20 and choose **Schedule selected**. Review existing schedules before replacing them.
3. Choose the release rule, **Daily maintenance window (UTC)** and recovery policy. Convert your preferred local time to UTC. The selected window lasts one hour. For example, 02:00 UTC runs through the hour before 03:00 UTC.
4. Review the affected packages, acknowledge any recovery requirements and authenticate. Reopen **Automatic** and check the saved rule on each row.

On a phone, open the site’s **Updates → Automatic**. Choose **Auto** for one package or **Schedule multiple extensions** for a group. Select the extensions and tap the button showing the number selected, such as **Set schedule for 2 extensions**. Choose the settings above and tap **Review schedule** before confirming.

Each package keeps its own editable schedule. The monitor selects an eligible package during the window. The exact start time depends on the scheduler. Strict and Balanced prepare a backup for each automatic installation. A group selection only shares the settings.

## Choose releases

<div className="table-wrapper" role="region" aria-label="Automatic release rules" tabIndex={0}>

| Rule | Example starting at 1.2.3 |
| --- | --- |
| **Off** | Review every release yourself. |
| **Security fixes only** | An eligible offer must address the affected version in a current advisory from a catalog configured by your site administrator. |
| **Patches only** | 1.2.4 can qualify. 1.3.0 waits for review. |
| **All eligible** | 1.2.4 and 1.3.0 can qualify. 2.0.0 waits for review. |

</div>

All enabled modes require an increasing version with the same major number. The rule matcher accepts stable numeric versions with two or three parts. Prereleases and labels outside that format stay out of automatic installation.

**Security fixes only** can wait even when the inbox shows an advisory. The built-in [Shield Intelligence feed](../security/intelligence.md) and Joomla core notices cannot authorize an extension installation. Check **Updates → Sources** for a separately configured signed or local catalog. Without a qualifying match, [review the offer manually](manual.md).

## Choose recovery protection

- **Strict** creates a verified full backup and requires in-place recovery with a successful restore test within 90 days. Enable the [default destination](../backups/destinations.md) and [test a full backup](../backups/verify.md) first.
- **Balanced** creates and verifies a full backup. It can run without a prior in-place restore test, including when recovery requires a separate site. Confirm you have a viable [separate-site recovery path](../backups/migrate.md).
- **Advanced** installs without creating a backup. It can be available without a configured destination. Select it only when you take responsibility for a separate recovery plan.

![Sample Joomla schedule with Strict unavailable and Balanced selected for separate-site recovery.](/img/siteheron/joomla-automation-balanced.png)

When the site says it needs a separate restore, recording a successful transfer alone cannot enable Strict. Use a policy whose recovery requirements you can meet or leave the package off. The site rechecks readiness before it proceeds.

## Understand exclusions and pauses

The schedule excludes core, SiteHeron, certain commerce and payment packages and releases the connector cannot verify. AcyMailing Starter needs manual review. WordPress plugins and themes already managed by native automatic updates are excluded from SiteHeron scheduling.

A failed update, including a manual one, or cancellation of a queued automatic job can pause automation for the site. Review the [result and health checks](troubleshooting.md), correct the cause and use **Resume updates** on the website or **Review and resume** on the phone. The next eligible maintenance window applies. To stop one schedule, choose **Auto → Off** or **Remove schedule** when offered.

If a phone saved a rule, that device and the approving account must remain authorized. Review schedules when replacing a phone. [Enable reminders](../mobile/reminders.md) with software update access to receive eligible outcomes.

## Joomla core uses its own schedule

On supported Joomla installations, check core registration in **Updates**. A Super User can choose **Enable core updates** when offered. On an authorized phone, the action is **Enable Joomla updates**. Read the disclosure about sending the site URL and a registration key to Joomla. Check for **Enabled**. For a pending registration, open **Joomla Update** to check connectivity and options.

Joomla handles eligible core patches on its own schedule without a new SiteHeron backup. This setting stays on after a phone is unpaired. Manage it in **Joomla Update → Options**.
