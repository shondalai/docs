---
title: Manage phone access and revoke a lost device
sidebar_label: Access and revocation
description: Compare permissions and expiry dates, replace a pairing, or stop access from a lost phone without disconnecting other devices.
---

Each site approves a particular phone and a set of permissions. You can give the same phone read access to a production store and permission to install updates on a staging site.

## Check what this phone can do

1. Open **Sites**, select the site and tap **Access**. You can also open **Summary → Access & reminders**.
2. Pull down to refresh. In **This pairing**, check the full address, **Fingerprint** and **Expires**. **Last known permissions** means you need a fresh response before relying on the list.
3. On the website, open **SiteHeron → Access → Devices**. Under **Paired devices**, match the fingerprint. Each row shows permissions, last contact, pairing expiry and reminder status. The site can hold up to 32 approved devices.

An approval lasts **90 days**. The **Active until** date in **Site notifications** applies only to reminders. Renewing reminders leaves the pairing expiry unchanged.

## Choose the right permissions

All pairings include health and inbox summaries. Additional reports and actions depend on what you selected when you created the QR code. These are the labels in the website’s **Pair a device** dialog.

<div className="table-wrapper" role="region" aria-label="Permissions for common mobile tasks" tabIndex={0}>

| Goal | Select on the website |
| --- | --- |
| Review software and security findings | **Software updates** and **Security checks** |
| Mark an alert reviewed or defer it | **Acknowledge and snooze**, plus access to that type of alert |
| See backup status and request a new full backup | **View backups** and **Request backups** |
| Install a group of eligible updates with one backup | **Software updates**, **View backups**, **Request backups** and **Install updates** |
| Receive notifications | **Receive generic push reminders**, plus the relevant reports. Then [enable reminders](reminders.md) on the phone. |
| Investigate failed sign-ins and block an IP | **Activity**, **Security checks** and **Manage Shield and sign out administrators** |

</div>

The last permission also allows sensitive changes such as ending administrator sessions. Grant it only to someone authorized to do that. Review the [complete permission guide](../getting-started/permissions.md) before enabling security fixes, automatic updates or restore requests. A restore still needs separate approval.

## Change permissions or replace a phone

To change the approved permissions, create a new pairing. A mobile app update preserves existing permissions.

1. If you use this phone to approve logins, check that you have another enrolled phone, a passkey or working recovery codes. Keep a signed-in administrator session open.
2. If you have the old phone, open the site’s **Access** tab. Under **Remove this site**, choose **Revoke and remove**. Confirm and authenticate. The site revokes the pairing and stops future reminders for it. The phone removes its saved connection.
3. Check **Access → Devices** on the website. If the old fingerprint is still there, choose **Revoke** and confirm **Revoke device**.
4. [Pair again](pairing.md) with the permissions you need. Check the new fingerprint, set up reminders and [enroll the new phone for MFA](../security/mfa.md) if applicable.
5. Review automatic update rules you saved from the old phone. Those rules require the original pairing to stay authorized. Save them again from the dashboard or the newly authorized phone.

## If the phone is lost

Sign in to each affected site using another method. In **Access → Devices**, revoke the lost phone’s fingerprint. If you cannot identify it, compare the fingerprints on the phones you still have and revoke unrecognized ones. Revoking removes the ability to make future requests and approve new sign-ins for that pairing. It cannot erase data or notifications already on an offline phone. Use your device provider’s lost-device controls as well.

Avoid resetting all site connections to remove one phone. That affects other devices and clears site alert history and notification settings.

## If the site is offline

**Forget on this phone only** deletes the local connection without contacting the site. The website can still list that pairing and send reminders. Revoke the old fingerprint from the website when it comes back online. If you only need a break from alerts, [turn off reminders](reminders.md) and keep the pairing.
