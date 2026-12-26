---
title: "Find your way around a site"
sidebar_label: "Dashboard tour"
description: "Read the site overview, find a tool by name and distinguish a manual refresh from a scheduled check."
---

The website dashboard manages the installation you have open. Check **Settings → Site details** before you make a change, especially if you keep a staging copy of a production site. Compare **Site**, **Platform**, **Runtime** and **Environment** with the site you intended to open. To switch between independent installations from one screen, use the [mobile app](../mobile/tour.md).

## Read the overview

Start at **Overview**. The attention list highlights up to three items. Choose **View inbox** for the rest. Follow an update to review a version, a backup to check its history or a security finding to see what the check found.

Two times in **Settings → Site details** answer different questions.

- **Last inventory** tells you when SiteHeron inspected the installation. Use **Refresh** to get another reading.
- **Last scheduled check** tells you when the background monitor ran. If this time stays still while inventory changes, [check the scheduler](scheduler.md).

A refreshed list can still reflect old CMS update information. Use [Updates → Sources](../updates/sources.md) to check the feeds themselves.

## Jump to a tool

Choose **Search tools**, or press **Ctrl+K** on Windows or **Command+K** on Mac while outside a text field or dialog. Type part of a tool name, for example `retention`. Pick a result or use the arrow keys and **Enter**. **Esc** closes the search.

<div className="table-wrapper" role="region" aria-label="Site dashboard sections" tabIndex={0}>

| Section | What to do there |
| --- | --- |
| [Inbox](../admin/inbox.md) | Review an alert, act on its cause or defer it. |
| **Activity** | Compare recent events with the time an alert appeared. |
| [Updates](../updates/manual.md) | Check versions, install a batch, schedule automatic updates or inspect sources. |
| [Backups](../backups/setup.md) | Choose storage, run a job, check an archive or start recovery. |
| [Security](../security/findings.md) | Review checks, investigate changes with Shield and configure [sign-in protection](../security/mfa.md). |
| [Access](../mobile/pairing.md) | Pair or revoke a device and configure push or site email. |
| **Settings** | Check site details and find configuration shortcuts. |

</div>

## Check advisory coverage

Open **Security → Shield Intelligence** to see what the site can match against current notices. [Read coverage and gaps](../security/intelligence.md) before interpreting an empty list of matches. **Advisory Publisher** appears only on installations with publisher management enabled. You do not need it to receive advisories.
