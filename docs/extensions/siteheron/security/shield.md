---
title: "Review Shield activity and end administrator sessions"
sidebar_label: "Shield"
description: "Read sign-in and file monitoring indicators, investigate an unfamiliar login, and safely end administrator browser sessions."
---

Open **Security → Shield** on the site dashboard. On a phone, choose the site, open **Security → Shield**, then select **Sign-ins**, **Files** or **Sessions**.

## Read the four indicators

<div className="table-wrapper" role="region" aria-label="Shield indicators" tabIndex={0}>

| Indicator | What to do |
| --- | --- |
| **Failed sign-ins** | Review the last 24 hours. Open **View activity** for the five-minute groups of attempts. Check [login protection](./login-protection.md) before blocking an address. |
| **Unfamiliar sign-ins** | These are successful administrator sign-ins that Shield could not recognize in the last 24 hours. Check the time with the account owner. |
| **Automatic blocks** | Shows active automatic limits. Look under **Manual IP blocks** for addresses that an administrator blocked individually. |
| **File changes** | Shows differences from the [trusted baseline](./files.md). A dash means there is no baseline to compare against. |

</div>

The **CMS MFA policy** line concerns your CMS. On Joomla it checks whether an enforced group applies to your account and an MFA plugin is available. WordPress third-party MFA enforcement can appear unverified. Open [Sign-in & MFA](./mfa.md) to see the separate SiteHeron status.

## Why did my own sign-in trigger an alert?

Shield uses a browser cookie, the account and the network to recognize recent sign-ins. A new browser, private session, cleared cookies, a network change or an expired marker can trigger **Unfamiliar administrator sign-in**. Recognition can last up to 30 days. It never grants access by itself.

A sign-in completed with that account’s enrolled SiteHeron phone or passkey is recognized. A recovery code or a separate CMS verification method can still lead to an unfamiliar sign-in. Check **Activity** for the corresponding **Sign-in verified** and **Administrator signed in** events. A previous unfamiliar alert can remain in the Inbox after a later familiar sign-in.

If the time and account match your own activity, acknowledge the alert after review. If a new alert keeps appearing, check whether the browser keeps site cookies, the network changed, and the verification completed for the same request. Failed-attempt details apply to unsuccessful sign-ins and automatic blocks. For more evidence about a successful session, check the CMS and hosting logs.

## End an unexpected session

1. From a trusted device, open **Security → Shield → Administrator sessions**. Review the administrator’s name and session count. Each action affects the listed sessions for that account. Unsaved changes can be lost.
2. In the dashboard, select **End other sessions** for your own account or **Sign out** for another administrator. Check the account and confirm with your CMS password. The current dashboard browser stays signed in.
3. On a phone, **Sessions → End sessions** can end all listed browser sessions for the selected account, including your own. A mobile request has no current desktop browser to exclude.
4. Refresh the list. If the session list changed while you were reviewing it, check the new count before confirming again.

Ending browser sessions leaves paired phones connected. If you suspect unauthorized access, change the affected password from a trusted device, review sign-in methods and check **Access → Devices** for unknown pairings. [Revoke a missing phone and replace recovery codes](./recovery.md) when needed.

## If Shield says View only

Joomla Shield management requires a Super User with SiteHeron access and the system plugin enabled. WordPress requires a single site and permission to manage options, edit users and list users. You can act only on accounts you are allowed to manage.

On a phone, the pairing also needs **Security checks** and **Manage Shield and sign out administrators**. Add **Activity** when you need activity records. See [permissions](../getting-started/permissions.md).

A message about an unsupported session provider means Shield cannot safely end sessions with that setup. Joomla requires database-backed sessions, session metadata and separate site and administrator sessions. WordPress requires its standard user metadata session provider. Use the CMS or your hosting provider’s session controls if needed.
