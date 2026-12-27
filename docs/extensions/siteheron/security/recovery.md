---
title: "Recover access to a protected account"
sidebar_label: "Recovery codes"
description: "Save and replace SiteHeron MFA recovery codes, sign in after losing a phone, and revoke a missing device without losing access."
---

A recovery code completes the second step of a site sign-in. You still need the account password. Backup recovery kits and archive passwords serve a different purpose and cannot approve a sign-in.

## Save your first set

1. Enroll a [phone](./mfa.md) or add a [passkey](./passkeys.md). In the site dashboard, go to **Security → Sign-in & MFA → Recovery codes**.
2. Select **Generate codes**. Check the site and account, enter your **Current CMS password** and confirm.
3. Save all ten codes from **Save your recovery codes**. **Download .txt** saves a readable text file. Protect it immediately and remove any unprotected copies. Keep the codes somewhere you can reach if you lose your phone, separate from the site password.
4. Select **I saved my codes in a secure place.** Retype one code from your saved copy and choose **Confirm codes** within ten minutes.
5. Check that ten codes remain. Confirmation checks your copy and leaves all ten available. If this is your first setup, return to [Enable MFA](./mfa.md).

You see the codes only during setup. SiteHeron keeps a verification value for each confirmed code. If you close the dialog or time runs out, discard that unconfirmed set. Any previously confirmed codes remain in effect.

## Sign in without your phone

Use a registered passkey if you have one. Otherwise, start a normal sign-in on the correct site and account. On **Verify your sign-in**, expand **Use a recovery code**, enter one unused code and select **Verify recovery code**.

Mark it used immediately. A valid code is consumed when the verification succeeds, even if you close the tab before finishing the sign-in. Return to the same browser. If **Continue to sign in** appears, follow it and submit your password again promptly. See [how sign-in finishes on each CMS](./mfa.md).

After signing in, check **Security → Sign-in & MFA** for the remaining count. A **Recovery code used** event is a reason to review your sign-ins. If you did not use a code, change the password from a trusted device, [review sessions](./shield.md) and replace your codes.

## Lost, replaced or expired phone

1. Use a passkey, another enrolled phone or a saved code to sign in. Keep that browser open.
2. For a lost device, go to **Access → Devices → Paired devices**. Check its fingerprint and select **Revoke**. Revocation disconnects the phone from the site, including its sign-in approval. Do this promptly for each affected site.
3. Pair and enroll the replacement or add a passkey. Test a fresh sign-in in a separate browser before closing your working session.
4. In **Recovery codes**, choose **Replace codes** and repeat the save and confirmation steps. If no codes remain, choose **Generate codes**. Once you confirm, every unused code in the old set stops working. Destroy the old copy.

For a phone you still control, **Remove** under **Paired phones** withdraws sign-in approval and leaves its other permissions intact. Add another method before removing your only one. A device can still expire or be revoked separately, so always keep a recovery option.

:::warning
Resetting SiteHeron can remove phone pairings while MFA remains enabled. If you have no working method or codes, preserve any open administrator session and contact the site owner or hosting administrator through a trusted channel. Never send passwords or codes to support.
:::
