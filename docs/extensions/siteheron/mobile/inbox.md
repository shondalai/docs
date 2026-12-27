---
title: Review alerts and investigate activity
sidebar_label: Inbox and activity
description: Understand the Inbox badge, acknowledge and snooze alerts, investigate suspicious logins, and follow up on security or maintenance work.
---

Use **Inbox** on the bottom bar to check all paired sites. To investigate one site, open it in **Sites** and tap **Inbox** at the top. Pull down to refresh before acting.

<img src="/img/siteheron/07-inbox.png" width="290" loading="lazy" alt="Sample advisory with the affected extension, installed and fixed versions and Review package button." />

## Understand the badge

The Inbox badge counts alerts waiting for review **plus pending sign-in requests**. Sign-in requests appear above the filters. They have their own approval process and expire independently. For example, two alerts and one sign-in request produce a badge of three.

<div className="table-wrapper" role="region" aria-label="Inbox filters and review status" tabIndex={0}>

| Filter | What it includes |
| --- | --- |
| **To review** | Alerts you still need to review. The usual order puts higher severity first, then the newest alerts of that severity. Opening a reminder puts recent alerts first. |
| **Acknowledged** | Alerts a reviewer has marked as seen, including issues that still need a fix. |
| **Snoozed** | Alerts deferred for 24 hours. They return to review when the snooze ends if still present and unacknowledged. |
| **All alerts** | The three groups combined. You can have 21 here and zero waiting for review. |

</div>

If a site has no fresh response, the list may include its last known alerts. Each site returns up to 100 alerts visible to this phone. **More alerts** shows another 20 at a time. If **Inbox limit reached** appears, check the site administrator for the wider list.

## Follow an alert to the right tool

Read the site address, severity, affected item and time. The app shows the event time in your local time and UTC. Which buttons appear depends on the report and [phone permissions](access.md).

<div className="table-wrapper" role="region" aria-label="Actions for common mobile alerts" tabIndex={0}>

| Alert | Follow-up |
| --- | --- |
| Security advisory | Compare the installed release with the fixed release. Tap **Review package** when available to open the matching inventory item. Check for an eligible [update](../updates/manual.md). A published fix may still be missing from your site’s update feed. |
| Update available or failed | Tap **Manage updates**. Check the package, backup plan and latest result before starting another run. |
| Backup failure or verification due | Tap **Manage backups** and inspect the [job and recovery point](../backups/jobs.md). |
| Site files changed | Tap **Review file report** and compare the paths with your deployment records before trusting any changes. |
| Unfamiliar administrator sign-in | Open **Review protections**, inspect the sessions and confirm the sign-in with the account owner. |
| Pending sign-in | Select **Review sign-in**. Match the site, account and request reference with your browser. Follow the [MFA guide](../security/mfa.md). Deny an unexpected request. |

</div>

## Acknowledge or defer

- Choose **Acknowledge** and authenticate on the phone. There is no extra confirmation dialog. The alert moves to **Acknowledged**.
- Choose **Snooze 24h**, confirm and authenticate. Check **Snoozed** for the return time. You can acknowledge a snoozed alert before that time.

Both actions update the alert on the site for everyone who can see it. Simply reading an alert leaves its review status unchanged. Acknowledging records your review. Check the underlying tool to verify a repair, update or backup.

## Investigate failed sign-ins

For an **Unsuccessful login** or **Login limit reached** record, open **View details**. If collection is enabled, authorized reviewers can see up to five recent groups with the submitted account, IP, approximate location where available, sign-in form, browser and times. Details are kept for up to 24 hours. The name is what someone typed. An address can belong to a shared office or VPN.

Choose **Block IP** only after checking who could be affected. Select **1 hour**, **24 hours**, **7 days** or **Permanent**, check the site and address, then confirm and authenticate. This restricts native sign-ins from that address. Existing sessions stay active. Use **Unblock IP** on the record or under **Security → Shield → Sign-ins → Manual IP blocks**. See [login protection](../security/login-protection.md) for safeguards.

## Find earlier events

**Activity** lists recent records newest first. Search by site or event name, choose **24 hours** or **7 days**, or filter by **Failures**. Use **Older events** to load 30 more from the available records. Each site keeps up to 100 recent activity records for up to 30 days. You only see the categories your pairing permits.

A failed sign-in can appear in Activity before you see any alert. SiteHeron groups failed attempts in five-minute windows and opens an inbox alert at ten failures in a window.
