---
title: "Work through the inbox and activity log"
sidebar_label: "Inbox and activity"
description: "Triage site alerts, find the underlying report, defer work and understand why the phone receives fewer alerts."
---

Open **Inbox** on the website for the current site. **Overview → Needs attention** shows a short list. Use **View inbox** to see the rest of the available alerts.

## Follow an alert to its cause

Check the severity, time and affected item. If a grouped login alert has a count, inspect the available attempts before deciding what to do. Open the corresponding report while the evidence is still available.

- **Failed sign-ins or a login limit reached** — check [login protection](../security/login-protection.md), compare the time with **Activity** and inspect the available attempts before using **Block IP**.
- **Unfamiliar administrator sign-in** — this login succeeded. Check the time with the account owner and review [administrator sessions](../security/shield.md). The alert does not offer the failed-attempt IP controls.
- **Site files changed** — [review the paths and rescan](../security/files.md). Identify the change before trusting a new baseline.
- **Security advisory** — [compare the affected version](../security/intelligence.md) with the installed version. A notice may have no published fix.
- **Update available or failed** — [review the package](../updates/manual.md) or [check where the job stopped](../updates/troubleshooting.md).
- **Backup problem** — inspect [job history](../backups/jobs.md), then [verify the archive](../backups/verify.md) if appropriate.
- **Source or scheduler warning** — [check the source](../updates/sources.md) and [compare the scheduled time](../getting-started/scheduler.md).

## Choose a review state

**To review** contains items waiting for a decision. **Snooze 24h** moves an item to **Snoozed** until the time shown. If it still applies, it returns to the review list. **Acknowledge** immediately moves it to **Acknowledged**. This changes its review state on the site, so other authorized viewers will see that decision after refreshing.

Acknowledging a notice leaves the underlying condition unchanged. For example, the extension still appears in **Updates** until its version or offer changes. After fixing the problem, refresh the relevant check and confirm the result there. Acknowledged advisories can remain in the security report pending verification.

## Compare with Activity

**Activity** shows recent site events. Look for entries before and after an alert, such as an update starting or a recovery action finishing. The log shows up to 100 events from the past 30 days. Failed sign-ins are grouped into five-minute intervals. A timestamp alone does not identify who changed a file. Use your CMS and hosting records when investigating older changes.

If two viewers see different counts, check the selected site, review filter and [device permissions](../getting-started/permissions.md). A report can be incomplete, and a response returns at most 100 incidents. [Read the mobile inbox guide](../mobile/inbox.md) for the combined view.

## Choose which reminders to receive

Under **Access → Notifications → Site email**, use **Enable email** or **Turn off email**. The CMS mail service sends a generic reminder to Joomla's configured **From Email** address or the WordPress administration email address. Confirm that someone monitors that mailbox.

Push is a separate [per-phone setup](../mobile/reminders.md). Some routine checks stay in the inbox. Mobile reminders prioritize serious incidents, update and backup outcomes and selected other events. Repeated login attempts can be grouped or limited. A notification accepted for delivery does not prove it appeared on the lock screen. Check the inbox directly when a reminder is missing.
