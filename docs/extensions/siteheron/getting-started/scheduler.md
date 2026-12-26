---
title: "Keep scheduled checks running"
sidebar_label: "Scheduled checks"
description: "Verify the Joomla monitoring task or WordPress cron event and diagnose a stale background check."
---

The background monitor refreshes inventory, plans and advances automatic updates, advances backup and Shield work and attempts notification delivery. A dashboard that opens normally can still have a stalled monitor.

## Verify the clock first

1. In **Settings → Site details**, note **Last scheduled check**.
2. Allow a scheduled run to occur. The default monitoring interval is five minutes. Reopen the dashboard and compare the timestamp.
3. If the time is missing or more than 15 minutes old, SiteHeron can flag the scheduler for attention. **Refresh** updates inventory without advancing this clock.

A time that advances confirms that the monitor ran. Check individual [backup jobs](../backups/jobs.md), [automatic rules](../updates/automatic.md) and [sources](../updates/sources.md) separately for failures.

## Joomla

1. Open **System → Manage → Scheduled Tasks** and find **SiteHeron monitoring**. Check whether it is enabled and when it last ran. Installation can retain an existing entry.
2. If it is absent, check that the SiteHeron task plugin is installed and enabled. Create a task of type **SiteHeron monitoring** if needed and give it a five-minute interval. Avoid duplicate tasks.
3. Check that Joomla actually runs scheduled tasks. If you run the task manually, first review pending updates and backups. The worker can process them during this test.
4. If the task reports a site configuration problem, compare the site's configured HTTPS address with **Settings → Site details**. A command-line runner needs the correct site address too. Check the configured `SITEHERON_SITE_URL` or Joomla live site value with your host before changing either.
5. Verify that another scheduled run happens without a manual trigger.

## WordPress

Activation schedules the recurring `siteheron_monitor` event. Check that WP-Cron runs on this installation. If the site relies on normal web visits to trigger cron, quiet periods can delay it. If your host disables visit-driven cron, check the host's scheduled runner and the site path it uses.

Ask your host to check the next run of `siteheron_monitor` and any errors at that time. The plugin can also schedule `siteheron_run_install` for installation work. A single installation event does not replace recurring monitoring.

## If only one feature is late

Check the [UTC update window](../updates/automatic.md), the [destination schedule](../backups/destinations.md) or the [phone's reminder expiry](../mobile/reminders.md) before changing the scheduler. A working monitor cannot grant missing permissions or reconnect an expired phone.
