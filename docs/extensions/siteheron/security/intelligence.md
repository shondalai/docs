---
title: "Check whether a security advisory affects your site"
sidebar_label: "Shield Intelligence"
description: "Enable signed Joomla extension and WordPress plugin advisories, check coverage, investigate affected versions, and verify a fix."
---

Open **Security → Shield Intelligence** to compare installed software with published security notices. From **Security → Findings**, choose **Review advisories**. For an alert about one package, expand it directly in **Inbox**.

## Enable monitoring on this site

1. Find **Advisory sources** in Shield Intelligence. On Joomla, choose **Enable extension advisories**. On WordPress, choose **Enable plugin advisories**.
2. On Joomla, also choose **Enable Joomla advisories** for recent core notices from the Joomla Security Centre. Core and extension checks run separately.
3. Enabling a source runs its first check and starts scheduled monitoring. Check **Last verified bulletin**, **Inventory checked** and **Next check**. Choose **Scan again** after a software change. Checks within a minute can reuse the previous result.
4. Open **Product coverage** and search for an extension or plugin you rely on. Expand its row to check the package ID, version, publisher, update source and advisory sources.

Use a Joomla account with access to SiteHeron and the extension installer, or a WordPress administrator who can manage site options. If the site uses a separately configured signed bulletin or local catalog, you will see that source instead. Ask the site administrator which packages it lists.

### What the signature tells you

For the built-in extension or plugin service, SiteHeron downloads a signed bulletin from Shondalai over HTTPS. It verifies the signature, freshness and integrity of the downloaded data, then compares software identities, sources and versions **on your site**. This check keeps your software inventory local.

A valid signature confirms the bulletin’s origin and integrity. Coverage still depends on the upstream sources, product identity and published affected versions. A security alert cannot authorize an update. Package verification, update permissions and your chosen update rules still apply.

![Example Shield Intelligence report separating available fixes, unknown fixes and notices needing verification.](/img/siteheron/joomla-shield-intelligence.png)

## Understand the coverage count

**Installed products** counts a bundle once. Expand a bundle to see which items it includes. A source may cover only part of the bundle. On WordPress the signed product list covers plugins, including eligible must-use plugins. Check WordPress core and theme notices separately.

<div className="table-wrapper" role="region" aria-label="Product coverage states" tabIndex={0}>

| Product status | How to interpret it |
| --- | --- |
| **Monitored** | The product has current coverage from available sources. Check which sources and bundled items are listed. |
| **Recognized** | The directory identifies the product. Check the vendor’s notices while current coverage is unavailable. |
| **Historical only** | Earlier information is available. Refresh the sources and verify recent releases with the vendor. |
| **Possible match** | Compare the installed package and publisher before relying on the proposed identity. |
| **Check publisher** | The published identity conflicts with the installed update source. Confirm the correct source with the developer. |
| **Unidentified** | The directory could not verify this product. Check its origin and see whether you can request coverage. |

</div>

Use **Current coverage** to see monitored products and **Needs identification** to find uncertain identities. The **Recognized** filter also includes products with current or historical matches. **No affected versions found in covered software** applies only to the inventory and sources checked. If SiteHeron reports incomplete results, review inventory and Inbox limits first.

### Request coverage for a public package

A Shield manager with source permissions can choose **Request coverage** on eligible rows in the web dashboard. Read the CMS and package ID carefully. Only send an identifier you know is public. Confirm the checkbox and choose **Send request**.

This optional request shares the CMS and package ID with Shondalai. It excludes your site address, account, license, installed version and other packages. The service sees your server’s IP address and uses a daily identifier to limit spam. Requests enter a 30-day review queue. If approved, a directory entry can arrive during scheduled checks. A directory entry alone cannot guarantee current notices.

## Act on an advisory

1. Under **Advisory reports**, choose **Fixes available**, **No fix listed** or **Needs verification**. Expand a report and compare **Installed at detection** with the current version. Check **Reported by**, the advisory ID, severity and **Vendor fix**. Where available, review the CVSS score and original reference.
2. For **Fixes available**, choose **Review update** if offered. SiteHeron checks that the offered version falls outside known affected ranges and that the package qualifies for an update. Review the release and backup options. A listed vendor fix may have no eligible download yet. In that case choose **Check updates** and check the vendor’s release instructions.
3. For **No fix listed**, follow the vendor’s mitigation guidance. If the software is optional, assess what depends on it before disabling it. Test critical pages afterward.
4. For **Needs verification** or **Historical report**, select **Review sources** and refresh the inventory. The bulletin may have expired or the installed version may have changed.
5. After applying a fix, choose **Scan again**. Under **Resolved**, look for the version that fell outside the affected range or a notice that the source withdrew the advisory. Shield Intelligence keeps up to 30 resolutions from the past 30 days.

**Manage alerts** opens the Inbox. Acknowledging, snoozing or disabling software can leave an advisory open. Its files may still be installed.

### When can I disable a package?

The web dashboard can offer **Disable extension** or **Disable plugin** for a currently affected, enabled item. This needs fresh evidence, a matching installed version, Shield management and CMS permissions. On Joomla the action is limited to eligible standalone extensions. On WordPress it requires an eligible active WordPress.org plugin with no active dependents.

Review the site, software and advisory in the confirmation. Disabling can interrupt site features and leaves the files installed. Apply a verified fix or remove the software. If you still need it, re-enable it in the CMS after testing. SiteHeron leaves it disabled until you take action.

## Check a stale or unavailable source

Open **Source health**. Compare **Last successful check** with **Latest data** for each source. For example, a successful download can still contain old Joomla Vulnerable Extensions List data. Check the individual entries for sources such as Joomla VEL, CVE, Wordfence or WPVulnerability when listed. **Partial coverage** means some sources have limitations even when the bulletin verifies.

- **Historical data** — Check the vendor’s current notices. Repeating a download cannot make the upstream data newer.
- **Check failed** or **Unverified** — Retry the affected source. If the site cannot connect, ask the host to check outbound HTTPS to `shondalai.com` for signed bulletins or `developer.joomla.org` for Joomla core notices. For a persistent signature failure, contact SiteHeron support.
- **Not configured** — Use another current source or check with the vendor. An individual upstream source may have no controls on your website.

## Review on a phone

Refresh the site and open **Security → Findings → Shield Intelligence**. Where available, switch among **Reports**, **Products** and **Sources**. Open **Review advisory** to read the Inbox evidence. **Set up monitoring** opens the site dashboard if setup is required.

The pairing needs **Security checks**. Add **Software updates** to review inventory, sources and releases. To use **Scan again** on the phone, you also need **Manage Shield and sign out administrators**, an enabled source and an eligible administrator account. To install an eligible update, select **View backups** and **Install updates** when pairing. See [device permissions](../getting-started/permissions.md).
