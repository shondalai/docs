---
title: "Activate a license and verify your domain"
sidebar_label: "License and domain"
description: "Activate a Joomla or WordPress license, prove control of your domain and understand when to release a seat."
---

You can [pair a phone](../mobile/pairing.md) and refresh reports directly without activating push. To receive reminders when the app is closed, check three things in order.

1. **License** — a free or paid license covers SiteHeron on this domain.
2. **Domain bound** — the site proved control of its address to the notification service.
3. **Active until** — this particular phone completed [reminder verification](../mobile/reminders.md).

## Joomla

Open **License** in the SiteHeron sidebar. A green check and **License active** indicate an active license. If the button is unavailable, confirm that the shared Shondalai licensing plugin is enabled and that your administrator has [installer access](permissions.md).

1. Select **Status**. Verify the activated domain and whether SiteHeron is included through a qualifying bundle or a direct license. Select **Check license now** if the entitlement has changed.
2. If inactive, use **Activate stored license** when offered. Alternatively enter your Shondalai username or email and password under **Status** and choose **Sign in and activate**. To use a key directly, select **License key → Add and activate**.
3. Check the status again. **Billing & renewal** shows available plan and support information. **Updates** shows the connector version and any confirmed offer.
4. To enable push, go to **Access → Notifications → Mobile reminders** and choose **Use existing license**. The shared manager rechecks this domain without consuming another activation slot. Continue with domain verification below.

![A sample Joomla bundle covers SiteHeron while push reminders are still disconnected.](/img/siteheron/joomla-license.png)

Joomla's shared license manager stores the key on this site. Activation sends the domain, server IP and Joomla and PHP versions to Shondalai. **Manage licenses** opens the shared manager when available. Use **Manage on account** for the Shondalai account.

## WordPress

Open **Access → Notifications → Mobile reminders**. Check the displayed hostname and choose **Activate domain**. Enter your SiteHeron license key. Keep it available through verification. WordPress checks the key at both steps and does not retain the original key.

If you are replacing a license, read the confirmation under **Replace license or reverify** first. Previous activation slots can remain in use.

## Verify the domain

Before the displayed expiry, choose one method.

- **Verify automatically** lets SiteHeron publish a temporary code, request an HTTPS check from Shondalai and remove the file. This option depends on the host.
- **DNS TXT** under **Manual verification** gives you the exact **DNS name** and **Value**. Create that TXT record with your DNS provider. Wait until it is public, choose **Verify domain** and select **DNS TXT**.
- **HTTPS file** uses the same displayed value in `/.well-known/siteheron.txt` at the domain root. Use your host's file manager. Check that the public HTTPS address returns just the value, then choose **Verify domain → HTTPS file**.

Use the same license key again if prompted. After success, remove the manual verification record or file. Check for **Domain bound**, then [enable reminders on each phone](../mobile/reminders.md). Reverification requires each phone to opt in again.

If verification fails, check the exact hostname, code expiry and public visibility of the record or file before restarting. If the host reports reminders unavailable, check PHP cURL and outbound access to the SiteHeron relay.

## Disconnect or move a site

- For one phone, [turn off reminders in the app](../mobile/reminders.md).
- **Disconnect reminders** clears pending verification and push access for all phones on this site. Direct refresh and the domain activation remain available.
- On Joomla, when **Release SiteHeron seat** is available, disconnect reminders first. Review the domain, then choose **Confirm release**. SiteHeron license updates for that site stop. Other All Access products keep their seats.
- On WordPress, if you need to release the activation, check **Deactivate domain** before disconnecting. This can stop reminders for other installations sharing this license and domain and affect other extensions on that activation. Check with the license owner before confirming.
