---
title: "When an update is unavailable or fails"
sidebar_label: "Resolve update problems"
description: "Identify blocked offers, stalled jobs, backup requirements, failed health checks and paused automation."
---

Before retrying, check **Updates → Inventory**, **Activity** and the job's last stage. If installation started, compare the installed version with the CMS first. The files may already have changed.

## The release appears but I cannot install it

A reported version is only the first check. SiteHeron also needs permission, a current offer, a supported source and a package it can verify. Start in [Updates → Sources](sources.md). Recheck the exact extension after the CMS has refreshed its offers.

- **Joomla** requires Super User access and the applicable installer or Joomla Update rights. For a package with multiple parts, look for the entry that owns the update feed. Check the download entitlement for licensed software. An offer can remain visible when SiteHeron cannot verify the precise installation file.
- **AcyMailing Starter** uses a moving download address. SiteHeron 0.7.0 recognizes the reviewed 11.2.0 and 11.3.0 paths to 11.3.1. It checks the package again. A changed download or another target requires review in Joomla.
- **WordPress** needs the applicable update capability, allowed file modifications and direct filesystem access. SiteHeron checks supported WordPress.org offers and has a dedicated licensed path for its own plugin. Core installation is limited to eligible maintenance releases in the installed major and minor series. Review feature upgrades in WordPress.
- **Phone only** — compare the pairing with [the permissions table](../getting-started/permissions.md). Seeing update information does not grant installation rights.

If the native updater is offered, make a backup and review the release in the CMS. Return to SiteHeron and refresh afterward. An external installation does not run through SiteHeron's batch checks.

## Backup required, restore test due or separate restore

Open **Backups → History**. Check that the destination is enabled, the copy is full, consistent and verified, and the [restore test](../backups/verify.md) is current. For a standard existing recovery point, check the [age and reuse rules](manual.md). Let active jobs finish before starting another operation.

A **separate restore** warning means that recovery for this backup requires another empty installation. Choosing a different storage folder alone does not change database compatibility. Review the [separate-site instructions](../backups/migrate.md). For eligible manual updates, check the choices in **Review selected**. For automation, compare [Strict, Balanced and Advanced](automatic.md).

## Nothing happens at the scheduled time

Check the UTC hour and **Last scheduled check**. Planning needs a clean inventory no more than ten minutes old. An active scan, file baseline build, security change, backup, restore or other update can defer work. A rule also needs a matching offer, current permissions and an available policy. A **Security fixes only** rule can wait even when a newer version is listed.

If the window closes during preparation, check the job result before waiting for another run. Review any changed package, source, administrator, device or destination. Recreate a rule under a currently authorized account when needed.

## A health check failed

SiteHeron requests the configured HTTPS home page and the administrator entry point as an anonymous visitor. It checks Joomla's administrator path or the WordPress sign-in page. It expects usable HTML and a successful response, with limited redirects on the same origin. A timeout, login gateway, maintenance page, redirect to another host or server error can interfere.

1. Check the public page and login page in a signed-out browser. Check server logs for the time of the request. Confirm that the server can reach its own public URL. Keep access controls in place while diagnosing the failure.
2. Check the installed version, then sign in and test the features that matter on that site, such as forms or checkout. A successful homepage request cannot test those workflows.
3. If the site is broken, stop further changes and [review recovery options](../backups/restore.md). If the site works, correct the reason the check failed and refresh the reports.
4. If automation is paused, review outstanding rules and select **Resume updates** only when ready. For a manual batch, review just the releases that are still pending.
