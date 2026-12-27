---
title: "Choose administrator and phone permissions"
sidebar_label: "Permissions"
description: "Match Joomla and WordPress permissions to SiteHeron actions and choose the smallest useful set of phone permissions."
---

Start with the person who will own the pairing. SiteHeron checks that the approving account still has site access. The permissions selected for the phone put a second limit on what that device can request. Pairing a phone does not give it the administrator’s password.

## Check website access

- **Joomla** requires an unblocked account with no forced password reset, administrator login access and both Manage and Admin permissions for `com_siteheron`. The underlying checks are `core.login.admin`, `core.manage` and `core.admin` for their respective scopes. Managing installer sources and the shared license requires installer access. Recovery requires global `core.admin`.
- **WordPress** requires an active user with `manage_options`. Recovery also requires `install_plugins` and `update_core`. Installing software depends on the appropriate core, plugin or theme update capability and the site's filesystem policy.

Specific actions can require additional rights or a fresh administrator password. If the administrator loses access, the scheduled monitor can remove their devices. Review pairings before transferring administration to a different account.

## Grant access when pairing

Open **Access → Devices** and start [pairing](../mobile/pairing.md). The phone gets a summary and an inbox filtered to the reports it may read. Select **Software updates**, **Security checks**, **Activity** and **View backups** according to the reports needed. Grant **Acknowledge and snooze** if this person should change alert status.

Choose the prerequisites first. A disabled option in the pairing dialog can indicate a missing prerequisite.

<div className="table-wrapper" role="region" aria-label="Mobile permission dependencies" tabIndex={0}>

| Permission | Select first | What to expect |
| --- | --- | --- |
| **Request backups** | View backups | Request a new backup using the site's configured destination. |
| **Install updates** | Software updates, View backups | Run eligible manual updates. Add **Request backups** to create a backup as part of the update. |
| **Manage automatic updates** | Software updates, View backups, Install updates, Request backups | Manage rules that may run after the phone goes offline. |
| **Delete Joomla update sites** | Software updates | Remove eligible sources when the site permits it. This can stop future release notices. |
| **Apply security fixes** | Security checks | Apply supported fixes after reviewing the change. |
| **Manage Shield and sign out administrators** | Security checks | Manage sensitive protections. Add **Activity** to investigate login attempts. |
| **Request a restore** | View backups | Submit a request for [separate approval](../backups/restore.md). |

</div>

**Receive generic push reminders** allows the device to register for alerts. You still need [domain verification](license.md) and [phone enrollment](../mobile/reminders.md). Using the phone for [sign-in approval](../security/mfa.md) needs its own enrollment too.

## Review the grant

In **Access → Devices**, compare the fingerprint, permissions, last contact, expiry and push status with the intended device. The list holds up to 32 paired devices. To change a grant, [revoke and pair again](../mobile/access.md). Keep another working sign-in method before revoking an enrolled phone.
