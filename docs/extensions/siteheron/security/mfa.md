---
title: "Set up sign-in verification with SiteHeron"
sidebar_label: "Sign-in & MFA"
description: "Enroll a phone, test a second sign-in, and roll out SiteHeron multi-factor authentication for Joomla administrator groups or WordPress roles."
---

SiteHeron can ask for a second check after your site accepts your password. Choose an enrolled phone, a [passkey](./passkeys.md), or both. Set this up separately for each administrator account on each site.

**Keep your current administrator window open** until you have completed a sign-in in a different browser or private window. Keep any existing sign-in protections in place. Your CMS can still ask for its own verification.

## Enroll your phone

1. In the site dashboard, open **Security → Sign-in & MFA**. Check the account name in **SiteHeron MFA**.
2. Look under **Paired phones**. If your phone is already listed, skip to step 4. Only a current pairing for this account with **Security checks** qualifies.
3. Choose **Pair a phone** if offered, or use **Pair device**. Keep **Security checks** selected. For alerts, also select **Receive generic push reminders**. In the app, choose **Pair site**, scan the QR code and verify the site before choosing **Trust and connect**. Compare all four fingerprint groups and the permissions. Approve the device in the dashboard only if they match, then tap **Check approval** on the phone.
4. Return to **Sign-in & MFA**. For the entry marked **Paired only**, compare the fingerprint again with **Access & reminders** on the phone. Choose **Enroll**, confirm that you verified it, enter your **Current CMS password** and select **Enroll phone**.
5. Check for **Enrolled** and note the expiry date. New pairings last 90 days. If you selected push access, choose **Enable reminders** under **Access & reminders** on the phone. You can also review sign-ins manually without push.

An approved pairing lets the app read the security report. Enrollment adds sign-in approval. You can leave **Manage Shield and sign out administrators** unchecked for a phone used only for sign-ins. See [device permissions](../getting-started/permissions.md).

## Turn on MFA and test it

1. [Generate and confirm recovery codes](./recovery.md). **Enable MFA** becomes available once you have a working method and confirmed codes.
2. Select **Enable MFA**, check the site and account, then confirm with your CMS password. Look for **Active**. Refresh **Security → Sign-in & MFA** on the enrolled phone and check for **Sign-in verification active**.
3. In a separate browser session, sign in to the same account with your password. Leave **Verify your sign-in** open. Each request lasts up to two minutes.
4. Tap the alert and unlock SiteHeron. If the alert is missing or multiple requests are pending, refresh the site in the app and open **Security → Sign-in & MFA**.
5. Under **Review sign-in**, compare the site address, account and request reference with the browser. Enter the separate six-digit browser code on your phone. **Copy code** is available on the browser page. Choose **Approve sign-in** and complete the device authentication prompt.
6. Return to the original sign-in tab immediately. Follow the instructions below for your CMS.

<div className="table-wrapper" role="region" aria-label="Finish signing in on each CMS" tabIndex={0}>

| Sign-in | What happens next |
| --- | --- |
| Joomla administrator | The standard Joomla and Shondalai email password forms can finish automatically when the SiteHeron authentication plugin is enabled. Wait for **Signing you in…** and complete any native Joomla checks. |
| WordPress | Choose **Continue to sign in** and submit the same account’s password again in that browser. |
| Joomla front end or another supported sign-in without automatic continuation | If **Continue to sign in** appears, use it and submit the password again in the original browser. |

</div>

A manual continuation lasts at most one minute after approval and ends sooner if the original request expires. Start again if the browser changed or the time ran out. A successful test ends with access to the intended account.

:::warning
If you did not start a request, choose **Deny sign-in**. Never enter a code supplied by another person. Review [administrator sessions](./shield.md) and change the account password from a trusted device.
:::

## Require verification for your team

Enable and test your own MFA first. Invite each administrator to set up a method, save their own codes and test access.

- **Joomla** — A Super User can choose **Review groups**. The list covers groups with the administrator and SiteHeron permissions needed for setup. Keep the SiteHeron system plugin enabled.
- **WordPress** — On a single-site installation, a Shield manager who can promote users can choose **Review roles**. The list covers roles with the `manage_options` capability.

Select the groups or roles, enter your CMS password and choose **Save policy**. Members who have completed setup see **Required by policy** and cannot turn off their own MFA. Members who have yet to enable MFA can still sign in to enroll. Check each administrator’s setup before assuming the whole team uses MFA.

To lift a requirement, clear the relevant selection and save the policy. An administrator’s individually enabled MFA stays on until they choose **Turn off MFA**. The **CMS MFA policy** indicator in Shield reports a separate CMS setting.

## When approval stalls

- **No pending requests** — Refresh the correct site and check the account, enrollment and pairing expiry. Rapid retries can suppress repeat alerts. For two matching request references, let them expire and start one new sign-in.
- **Sign-in decision unconfirmed** — Check the original browser before retrying. Five incorrect verification attempts stop that request. If you hit a request limit, wait a few minutes and start again.
- **Needs attention** — Check the remaining codes and active methods. Use a [recovery code or another method](./recovery.md) if the pairing has expired. For changes to active MFA, SiteHeron may require a fresh verified sign-in.
