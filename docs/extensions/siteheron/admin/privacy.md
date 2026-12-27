---
title: Control what SiteHeron stores and shares
sidebar_label: Privacy and data
description: See where alerts, login evidence, backups and phone permissions live, what leaves the website and how to reduce or remove stored information.
---

Each website keeps its own records. Your phone brings together the sites you pair with it. You can use the [Inbox](inbox.md) and refresh a paired site directly without turning on push reminders or activating a SiteHeron license for push.

## Where information lives

- **On the website** — The connector keeps pairing approvals, public device identities, granted permissions, activity, alerts, software and security reports, Shield settings and file checks. It also keeps information needed to enforce sign-in verification, such as passkey registrations and enrolled phone references.
- **On the phone** — The app protects the paired site directory and device keys using device storage. It reads current reports from each website over HTTPS. A pairing gives the phone permission to send signed requests. It does not give the phone the website administrator’s password. Device authentication uses your operating system.
- **In your backup storage** — Your website writes encrypted backup data directly to the destination you select. Persistent destinations keep schedules and encrypted connection settings in the site database. Keep the matching recovery password or key separately. A full backup can contain customer records, password hashes and extension settings. [Manage retention](../backups/destinations.md#manage-retention) for each destination.

If the website is compromised, treat the reports and credentials accessible to that installation as potentially exposed. Encryption of stored settings alone cannot protect a website that is already under someone else’s control.

## What leaves the website

### A paired phone

The site returns the information that the approving account and the phone’s permissions allow. A phone with access to security details may see much more than a phone that can only read a summary. In **Access → Devices**, match each fingerprint to its owner and review the permissions. To narrow access, revoke the old pairing and [pair again](../mobile/pairing.md) with fewer permissions.

### Licensing and downloads

Activation and verification contact Shondalai. Licensing associates an account and license with activated domains. On Joomla, Shondalai License Manager stores the license key on the website. Normal activation also supplies the server IP address and Joomla and PHP versions. The WordPress connector checks the key during activation and verification without saving the license key itself.

A licensed download or update can require another entitlement check. Read [licensing and domain activation](../getting-started/license.md) before moving a license or releasing a seat.

### Security advisories and updates

[Shield Intelligence](../security/intelligence.md) downloads advisory information and compares it with installed software on the website. The automatic advisory scan does not upload the installed inventory. The service can see the connecting server address, CMS family and request time.

**Request coverage** is a separate, optional action. Review the CMS family and package identifier in the dialog before submitting. These two fields go to Shondalai. Requests older than 30 days are removed when the coverage queue is next accessed.

The CMS and software publishers may also receive update checks and download requests through their own update services. Those requests are separate from advisory matching.

### Reminders and email

With push enabled, the phone registers for delivery with Apple or Google. SiteHeron uses a relay to check sending permissions and forward the alert through Apple Push Notification service or Firebase Cloud Messaging. Delivery involves routing tokens and technical information. The website stores the protected, expiring reminder authorization. The relay keeps no SiteHeron message history. Providers and hosting services can retain their own operational records.

**Detailed previews** are optional and encrypted between the website and the phone. A displayed preview can reveal the domain, an extension name and version, a security alert or a backup result. People who can see the lock screen may see that information. Detailed login evidence and backup credentials stay out of previews.

- On one phone, open the site’s **Access** tab and choose **Use generic alerts** or **Turn off reminders**.
- For every phone on one site, choose **Access → Notifications → Disconnect reminders**. Direct refresh and the existing license activation remain available.
- Under **Access → Notifications → Site email**, choose **Turn off email** to stop generic email reminders. Joomla sends these through the CMS mail service to the configured sender address. WordPress uses the administration email address.

## How long records remain

SiteHeron removes expired items during normal processing. Limits can remove older entries sooner. The following times apply to SiteHeron records on the active installation. Hosting logs, exported reports, downloaded archives and earlier backups follow their own retention settings.

<div className="table-wrapper" role="region" aria-label="SiteHeron retention periods" tabIndex={0}>

| Record | Lifetime or limit |
| --- | --- |
| Pairing invitation | Five minutes. Cancel a pending invitation in **Access → Devices**. |
| Approved phone | 90 days unless revoked earlier. |
| Push reminders | Up to seven days per authorization. The app can [renew reminders](../mobile/reminders.md) without extending the pairing. |
| Activity | Up to 100 recent entries from the past 30 days. Some failed and blocked sign-ins are grouped into five-minute windows. |
| Sign-in evidence | Encrypted on the website for up to 24 hours when enabled. Busy sites can show a shorter history. |
| Browser recognition | A secure browser cookie helps recognize familiar administrator sign-ins for up to 30 days. |
| Manual IP blocks | The chosen hour, day or week, or until removed for a permanent block. A block can outlast the sign-in evidence. |
| Inbox | Activity alerts and historical outcomes such as completed updates and backups age out after 30 days. Ongoing findings can remain while the condition persists. |
| Backups | Each destination has its own rule. **Keep all backups** leaves automatic deletion off. A cloud provider may retain earlier versions after a delete. |

</div>

## Reduce sign-in detail

With **Keep sign-in details for 24 hours** enabled, Shield can record the submitted account label, IP address, approximate location, client family and time. Email labels can be masked. Location is an estimate based on the network address. These details cannot establish who typed a login.

Only administrators and authorized devices with Shield management access can review the details. To keep counts without these samples, open [login protection](../security/login-protection.md), select **Edit limits**, clear **Keep sign-in details for 24 hours**, choose **Review settings** and confirm **Save login protection**. Turning this off clears saved attempt details. Review any manual blocks separately.

## Remove access or request deletion

For a lost phone, revoke the fingerprint on **each** paired website. Revocation stops future requests and cannot erase an offline device. If you have the phone, use **Access → Remove this site → Revoke and remove**. See [managing paired access](../mobile/access.md).

For website records, contact the site administrator. For account, order or license information held by Shondalai, contact Shondalai support with the subject **SiteHeron privacy** and your account email. Keep passwords, access keys, recovery kits and codes out of support messages.

Before retiring a site, follow the [maintenance and removal checklist](maintenance.md) so you can still access wanted backups and remove unwanted copies from storage.
