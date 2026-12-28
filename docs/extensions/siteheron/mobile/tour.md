---
title: Tour the SiteHeron mobile app
sidebar_label: App tour
description: Try three sample sites, find the most urgent work across Joomla and WordPress, and switch between sites without losing your place.
---

The [SiteHeron dashboard](../overview.md) on a website manages that installation. The app brings the sites paired with **this phone** into one workspace. Each site decides what you can see and do.

Get SiteHeron from the [App Store](https://apps.apple.com/app/siteheron/id6851019026) for iPhone or iPad, or from [Google Play](https://play.google.com/store/apps/details?id=com.shondalai.siteheron) for Android. This tour covers version 0.7.0.

## Try a maintenance task offline

You can try the app before installing a connector or opening a Shondalai account.

1. Launch SiteHeron normally and tap **Explore sample sites**. Look for **Offline demo · Sample sites** at the top.
2. In **Overview**, open the **Harbour Forms** advisory under **Needs attention**. The sample site has version 1.3.0 and the advisory lists a fix in 1.4.2.
3. Tap **Review package** to see the installed extension. Open **Updates → Releases** on the same site and tap **Update now · 1.4.2**.
4. When **Simulation complete** appears, return to the site’s **Inbox**. The sample advisory has cleared. Open **Backups**, tap **Request full backup** and check **Backup history**.
5. Tap **Exit demo**. SiteHeron discards your sample changes. Choose **Unlock SiteHeron** to [pair your own site](pairing.md).

The demo has two Joomla sites and one WordPress site. Its changes stay in memory. You need a real pairing to test notifications, phone approval for sign-ins and access to a live website.

<img src="/img/siteheron/01-overview.png" width="290" loading="lazy" alt="Offline demo overview showing three sample sites and a Harbour Forms advisory." />

## Find what needs attention

Once you have paired a site, use the bottom bar to move around the workspace.

<div className="table-wrapper" role="region" aria-label="Mobile workspace tabs" tabIndex={0}>

| Tab | What you can do |
| --- | --- |
| **Overview** | Refresh all sites, review the first three items that need attention, or tap a total to see the sites behind it. |
| **Sites** | Search by address, CMS or environment. Filter by **Attention**, **Joomla**, **WordPress** or **Updates available**. When several environments are present, narrow the list to one, such as staging. |
| **Inbox** | Review alerts and pending sign-ins across sites. [Understand the badge and review states](inbox.md). |
| **Activity** | Look for recent events, narrow the time period or show only failures. |
| **More** | Open updates, backups, security, access or settings across sites. Pair another site or lock the app. |

</div>

Tap the magnifying glass to search for a site or action. When a site is open, search finds actions for that site.

## Work on one site

Tap its row in **Sites**. Check the address, CMS and environment in the header before making a change. The bottom bar now shows **Summary**, **Updates**, **Backups**, **Security** and **Access**. **Inbox** and **Activity** at the top show this site only.

- On **Summary**, scroll to **Site checks** to read the response, scheduler and inventory times. The app shows local time and UTC.
- Review [eligible updates](../updates/manual.md), check [backup jobs](../backups/jobs.md), or open **Security** to investigate a finding. Available actions depend on [this phone’s permissions](access.md).
- Tap the address beside the two arrows to **Switch site**. This usually keeps you in the same section. Switching from the update picker opens the other site’s summary. Check the new site before selecting any work.
- Tap **All sites** to return to the workspace.

## Read the totals carefully

Pull down to refresh. A workspace refresh checks all paired sites. Inside a site, it checks just that site. **Connected** means the phone could reach the connector at that check. For continuous outage alerts, use a separate uptime monitor.

**Totals use available reports only** means some information is missing. A dash means there is no usable report for that total. **Backed up** compares the sites reporting a full backup with all paired sites. Check the age and verification of the actual recovery point before relying on it.

## Lock the workspace

Tap the padlock to lock immediately. SiteHeron also locks when it goes into the background or after about two idle minutes. Unlock with the device security method you set up. Locking clears the current reports from the app and keeps the saved pairings for your next session.
