---
title: Pair a site with your phone
sidebar_label: Pair a site
description: Connect Joomla or WordPress to SiteHeron with a single-use QR code, compare device fingerprints and confirm the first refresh.
---

Pairing gives one phone permission to contact one site. Repeat these steps for each site you manage. Keep the site administrator open on a second screen so you can scan the code and compare both displays.

## Before you begin

- Install SiteHeron from the [App Store](https://apps.apple.com/app/siteheron/id6851019026) or [Google Play](https://play.google.com/store/apps/details?id=com.shondalai.siteheron) before you create the five-minute pairing code.
- Open the installed SiteHeron dashboard as an authorized administrator. Have your current Joomla or WordPress password ready for the website.
- Set up a screen lock on the phone. Open **Unlock SiteHeron** and authenticate. If you see the sample workspace, tap **Exit demo** first.
- Check that the phone can reach the site at its exact HTTPS address, including any installation folder. Connect to the required VPN first for a private site. Set both clocks accurately.
- Decide which [permissions](../getting-started/permissions.md) the phone needs. Pairing and direct refresh work without activating push. [Reminders](reminders.md) require a verified domain with an active free or paid license.

## 1. Create a code on the website

1. In SiteHeron, select **Pair device** in the top bar. On a narrow screen, look for the plus sign.
2. In **Pair a device**, leave the optional boxes empty for health and inbox summaries only, or select the reports you need. Review **Allow changes from this device** separately. A disabled option lists its prerequisites.
3. Enter your **Current CMS password** on the website and choose **Create QR code**. Leave **Scan with SiteHeron** open.

The code lasts five minutes and replaces the previous pending invitation on this site. Complete one pairing at a time. Keep the QR private and create a fresh one if anyone else saw it.

## 2. Scan and check the site on your phone

1. Tap **Pair your first site**. If you already have a site, tap the plus sign on **Overview** or **Sites**, or open **More → Pair site**.
2. Choose **Allow camera** and scan the code **inside SiteHeron**. The phone’s regular camera or browser cannot complete pairing. If Android locks the app while asking for camera permission, unlock it and open the scanner again.
3. On **Check the site**, compare the full host, folder, CMS, environment and **Requested access** with the dashboard. If anything differs, choose **Cancel pairing** and cancel the invitation on the site.
4. Tap **Trust and connect**. Stay on **Match this phone**. The phone now displays four groups of characters and the remaining time.

## 3. Approve the matching fingerprint

1. In the same administrator session, find **Compare fingerprints**. Compare all four groups of the device fingerprint with the phone. Check the permissions again. Choose **Reject** if either check fails.
2. Choose **Continue**, tick **I compared the fingerprint and permissions on both screens**, enter your current CMS password on the site and select **Approve device**.
3. On the phone, tap **Check approval** before the timer expires. Wait for the site to appear, open it and pull down to refresh.
4. Check **Access → This pairing** on the phone and **Access → Devices** on the site. The fingerprint and expiry should match.

The fingerprint identifies this phone’s key for this site. Signing in to the site with the phone requires [separate MFA enrollment](../security/mfa.md).

## If you closed a screen too early

Open **Access → Devices** on the website. For **Waiting for scan** or **Pending approval**, choose **Cancel pairing** and start again. If you already approved a connection the phone never saved, revoke that fingerprint before creating a new code. See [pairing and connection problems](troubleshooting.md) for other messages.
