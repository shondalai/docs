---
title: "Add and use a passkey"
sidebar_label: "Passkeys"
description: "Register a device passkey for a SiteHeron administrator account, test it as a second sign-in step, and replace it safely."
---

A passkey lets you complete SiteHeron verification in a browser when your paired phone is unavailable. You still enter the site password first. You can set up a passkey without pairing a phone.

## Before you start

Open the site dashboard directly in a current browser over HTTPS. Use the normal site hostname. A preview frame, an IP address or a different domain can prevent setup. Enable a screen lock and use a device that can create a passkey and verify you locally.

The browser asks your device to create the credential. SiteHeron stores the credential ID and public verification information for this site account. Your device or password manager handles the private key and local unlock.

## Register and test

1. Open **Security → Sign-in & MFA → Passkeys** in the site dashboard. Check the account name, then choose **Add passkey**.
2. Enter a **Passkey name** of up to 48 characters that you will recognize later, such as *Office laptop*. Enter your **Current CMS password** and select **Add passkey**.
3. Complete the browser prompt with your device lock. Wait for **Passkey added.** Check the name and date in the list.
4. If this is your first method, [save your recovery codes](./recovery.md) and [enable MFA](./mfa.md). Registration alone leaves an account with MFA off until you enable it.
5. Keep this window signed in. Start a fresh sign-in in another browser window with access to the passkey. After entering your password, choose **Use a passkey** on **Verify your sign-in** and complete the device prompt.
6. Finish in the same tab. Joomla administrator sign-ins can continue automatically. In WordPress, or whenever **Continue to sign in** appears, follow it and enter your password again promptly. See the [CMS sign-in steps](./mfa.md).

If the phone also receives a request for that sign-in, completing the passkey check is sufficient for SiteHeron. Refresh the phone before acting on a remaining alert.

## Change devices

You can register up to eight passkeys on one account. Add and test a replacement before removing the old one. Keep a working method and a separate copy of your recovery codes.

In **Passkeys**, locate the old entry by name and date, choose **Remove**, and confirm **Remove passkey** with your CMS password. This revokes that credential on the site. Remove its saved copy separately from your password manager if appropriate. SiteHeron protects the **Only active method** while MFA is on.

## If the browser cannot use your passkey

<div className="table-wrapper" role="region" aria-label="Common passkey issues" tabIndex={0}>

| Symptom | What to check |
| --- | --- |
| **Add passkey** is unavailable | Open the dashboard in a full browser window. Check HTTPS, your device lock and browser support for creating passkeys. |
| The prompt closes or times out | Unlock the device and start again. If the browser already has that credential, check the registered list before trying to create another. |
| **Use a passkey** is missing or verification fails | Check the account and the exact hostname used to register. Use an enrolled phone or an unused recovery code, then check the saved passkeys. |
| The site moved to a different hostname | Keep an independent recovery method available during the move. Expect to register and test a new passkey for the new address. |

</div>
