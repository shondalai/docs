---
title: "Check update sources and coverage"
sidebar_label: "Inventory and sources"
description: "Distinguish installed packages from verified offers, refresh update sources and safely review obsolete Joomla feeds."
---

Start with **Updates → Inventory**. Find the package by name, check its installed version and see whether the CMS has reported an offer. A package can be installed even if a vendor feed is offline. An empty **Available** list alone cannot confirm that every extension is current.

## Check what the CMS could reach

On a phone, open the site's **Updates → Inventory → Sources**. If a check needs administrator access, follow the link to the site dashboard. On the website, use the steps below.

1. Open **Updates → Sources**. In **Update coverage**, compare the number of verified sources with the total. This count is for feeds. One feed may cover a package with several installed parts.
2. Choose **Check sources now** if offered. This also checks enabled security advisories. Joomla can reuse results from the last five minutes. The check does not install anything. **Refresh report** reloads reported information when a new check is unavailable.
3. Expand the affected source and look at the last attempt, last successful check when available, associated software and suggested next step.
4. On Joomla, use **Check extension updates**, **Open Joomla Update** or **Manage update sites** as appropriate. On WordPress use **Open WordPress Updates**. Return and check the report after the CMS completes its refresh.

## Read the result

- **Verified** means the source has current successful evidence. A timestamp for a check alone is weaker evidence. Joomla can record a check even when SiteHeron did not observe a successful response.
- **Stale** means the report lacks recent success. A previously successful software feed can age out after 24 hours. Check the [background monitor](../getting-started/scheduler.md) and retry the source.
- **Disabled**, **unavailable** or an unknown result calls for investigation. Confirm the correct feed with the vendor. Check its HTTPS address and any download access required by the extension. A failed connection on one attempt is insufficient reason to delete a source.

For vulnerability information, check [Security → Shield Intelligence](../security/intelligence.md) separately. Successful release checks tell you about available software versions. They cannot establish that every installed package is covered by a security bulletin.

## Review an obsolete Joomla update site

Suppose the component's old feed fails while a similarly named package feed works. Verify with the publisher that the working package still delivers that component. Record the old source and its download settings privately in case you need to restore them.

1. Expand the failing source under **Updates → Sources**. Compare the update-site number, extension and related package, if shown.
2. Only if the source is obsolete, select **Delete source**. Review the exact entry and the effect on future updates, then authenticate and confirm.
3. Run the source check again. Confirm that the installed extension still appears in **Inventory** and the intended replacement feed remains available.

Deleting an update site removes its saved download settings. The extension stays installed and can lose future update notices. Its manifest may recreate the entry later.

The action is restricted to Joomla administrators with recovery and installer access. Phones also need [Delete Joomla update sites](../getting-started/permissions.md). SiteHeron checks for a stale or failed, enabled third-party HTTPS source connected to a single eligible extension. Shared, protected, changed or locked entries, Joomla's own feeds, SiteHeron and entries with a pending update are among the exclusions. If the action disappears, refresh the evidence before deciding what to do.
