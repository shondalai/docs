---
title: Set up mobile reminders and private previews
sidebar_label: Reminders and previews
description: Enable push reminders for a paired Joomla or WordPress site, verify delivery, control lock-screen details and choose when to silence alerts.
---

A reminder tells you to check your sites. Open SiteHeron and authenticate to fetch the latest details directly from the paired sites. You can still refresh manually with reminders off.

## Check the website first

1. In your site dashboard open **SiteHeron → Access → Notifications**. Under **Mobile reminders**, look for **Domain bound**. If you see **Off**, [activate a free or paid license and verify this domain](../getting-started/license.md). The domain needs its own verification even if you already have a license key.
2. Open **Access → Devices** and check your phone’s fingerprint. It needs **Receive generic push reminders** plus permission to read the relevant information. For example, select **Software updates** for update results and **View backups** for scheduled backup results. [Replace the pairing](access.md) if you need to add permissions.
3. In the app, open the site’s **Summary** and check **Scheduler**. A stale scheduler can delay ordinary reminders even when your phone can refresh the site.

## Verify this phone

1. Open the site on your phone and tap **Access → Enable reminders**. You can also choose the site under **More → Settings → Notification preferences**.
2. Review the domain, confirm and authenticate. The EasyCommerce relay uses the phone’s notification token. Apple or Google delivers the notification.
3. Allow notifications if asked. On Android, a system prompt may lock SiteHeron. Unlock the app and choose **Enable reminders** again if this happens.
4. Keep SiteHeron open and online for about a minute. Verification can happen silently. Check for **Reminders enabled**, then refresh **Access** and look for **Active until**.

Repeat for each site and phone. The reminder authorization lasts up to seven days. When you unlock the app, it checks saved authorizations and can renew them when the token changes or a day or less remains. Open the app regularly. Use **Renew reminders** when shown, or **Enable reminders** if the earlier authorization has expired and cleared.

## Choose what others can see

The default alert says “Open SiteHeron to check for updates.” It can also indicate a security issue or a backup result. Tap it to unlock and refresh [Inbox](inbox.md). If the app finds one pending sign-in after a complete refresh, **Review sign-in** may open directly. The notification alone cannot approve a login.

To see more, choose **Access → Show detailed previews** where available and authenticate. The site encrypts the preview for this phone. People who can see the lock screen, notification history or mirrored alerts may still see the domain, type of security event, package names, versions or backup results. Sign-in codes, account names, IP addresses and file paths stay out of these previews.

Choose **Use generic alerts** to hide details in future reminders. Clear earlier notifications separately. If a preview cannot be decrypted, you may receive generic text.

## Reduce interruptions

- **For one alert**, open it in **Inbox** and choose **Snooze 24h**. This changes the alert for other reviewers on that site too.
- **For quiet hours**, schedule Do Not Disturb on Android or a Focus on iPhone. SiteHeron 0.7.0 has no built-in quiet-hours schedule. If a sign-in prompt is silenced, open the site’s **Security → Sign-in & MFA** and refresh.
- **For this phone and site**, choose **Access → Turn off reminders**, authenticate and refresh. Direct access stays available.
- **For every phone on the site**, use **Access → Notifications → Disconnect reminders** on the website. This keeps the domain activation. Releasing the license can affect other installations using that activation.

Several eligible events can share one reminder. Routine checks can appear only in Inbox. For verification timeouts or missing alerts, see [troubleshooting](troubleshooting.md).
