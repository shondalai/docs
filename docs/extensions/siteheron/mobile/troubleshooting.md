---
title: Troubleshoot the mobile app
sidebar_label: Troubleshooting
description: Recover from pairing errors, expired permissions, missing notifications, failed unlocks and site changes that the phone could not confirm.
---

Start by opening the affected site in **Sites** and pulling down to refresh. If you just submitted a change, check the result on the website before trying it again. A lost connection can interrupt the reply after the site has accepted the work.

## I cannot scan or approve a site

<div className="table-wrapper" role="region" aria-label="Pairing problems and solutions" tabIndex={0}>

| What you see | What to do |
| --- | --- |
| A browser opens or shows a missing page | Open the scanner inside SiteHeron using **Pair your first site** or the plus sign on **Sites**. Scan the QR there. |
| Camera unavailable | Choose **Allow camera** or **Open device settings** and allow camera access for SiteHeron. Unlock and reopen the scanner if Android returned you to the lock screen. |
| This code is invalid | On the website, cancel the pending invitation and create a new code. Use it within five minutes. Generating another code replaces the previous one. |
| This site is already paired | Look for the exact installation address in **Sites**. If replacing it, follow [change permissions or replace a phone](access.md) first. |
| Still waiting for approval in the CMS | Return to the browser that created the code. Compare the fingerprint, choose **Continue**, complete **Approve device**, then tap **Check approval** on the phone. |
| Pairing could not be verified | Check the HTTPS address and installation folder, VPN access and both clocks. Correct any redirect to a different address. Create a fresh code and [pair again](pairing.md). |

</div>

If the phone and site show different fingerprints, reject the request. Never send QR codes, passwords, sign-in digits or recovery codes to support.

## A site says Unreachable or Refresh needed

Check whether the site opens over HTTPS on the phone’s current network. Private sites may require a VPN. Ask the administrator to check the certificate, connector and whether a firewall or sign-in page is intercepting requests. The app rejects redirected requests. A normal browser session can succeed while the app’s direct connection fails.

**Refresh needed** can appear when a report is more than 90 seconds old. If it returns immediately, check automatic time on the phone and the server clock. **Check scheduler** means the site has no recent scheduled check within 15 minutes. An inventory older than a day or missing entirely needs attention on the site even if the phone connects.

## A button is missing or an action failed

Open **Access** and compare **Current permissions** with the task you want to perform. A recent app update cannot add permissions to an existing pairing. Check [permission requirements](../getting-started/permissions.md) and the website’s own status for that operation.

For example, **Request full backup** needs the **Request backups** permission and an enabled backup schedule on the website. Check the default destination if you see **Setup required in the CMS** or **Schedule off**.

- **Access denied** during refresh means the site rejected the saved key. The app removes that pairing. Ask the administrator to check expiry, revocation and account access before pairing again.
- **Change unavailable** means a prerequisite, offer, report or permission may have changed. Refresh and review the latest details.
- **Action unconfirmed** means the app could not confirm the result. Check **Activity**, [Updates](../updates/manual.md) or [Backups](../backups/jobs.md) for the site before retrying.

## Reminders are missing

1. On the website, check **Access → Notifications → Domain bound**. On the phone, check **Access → Site notifications** for **Active until**. Follow the [reminder setup](reminders.md) if either is missing.
2. Check notification permissions. On Android, also check the **Site reminders** channel. On iPhone, check alert delivery and Focus settings.
3. For **Reminders unconfirmed**, stay online, dismiss system prompts and keep the app open during verification. If it timed out, retry once after checking the connection. If you see a rate limit, wait before retrying.
4. If the phone was verified but the site could not confirm saving reminders, refresh **Access** first. If verification keeps failing, ask the administrator to check the license, domain binding and relay connection. Direct refresh remains available.

If a login request fails to open, refresh **Security → Sign-in & MFA**. Check phone enrollment and the browser’s reference. Start a new sign-in if the request expired or another device already handled it.

## I cannot unlock SiteHeron

Check that the phone has a working screen lock. A change to enrolled biometrics can invalidate a protected key. Before resetting, make sure you can sign in to every affected site using an independent method. See [MFA recovery](../security/mfa.md).

After an unlock failure, **Reset this phone → Reset** requires device authentication. This erases all local SiteHeron pairings and preview keys. It leaves website approvals in place. [Revoke each previous fingerprint](access.md) in its site dashboard and pair again. If you have lost the phone, revoke access from the sites immediately.
