---
title: "Investigate failed sign-ins and block an IP address"
sidebar_label: "Login protection"
description: "Review recent sign-in attempts, choose automatic limits, block one address temporarily or permanently, and remove an IP block."
---

For a burst of failed sign-ins, open **Inbox → Failed sign-ins** or expand the matching event in **Activity**. A **Login limit reached** event means an automatic block was triggered. A successful but unfamiliar administrator sign-in needs a [session review](./shield.md).

## Read the attempt details

SiteHeron groups failures into five-minute windows. Ten failures in one window can raise an Inbox alert. This count can include multiple addresses. Automatic limits apply separately to each address, so an alert and a block can occur at different times.

On the phone, refresh the site and choose **View details** when available. Look for the account entered, IP address, approximate location, client, sign-in form and local time range. In the web dashboard you can also search **Activity** by a saved account, address, client or location.

The account is what someone typed. It cannot identify a person or prove the account exists. Country information can come from the local address lookup. Region and city depend on the host. A VPN, proxy or shared connection can make the location misleading.

### If details are missing

Only a [Shield manager](./shield.md) can read the private details. For failed sign-in records on mobile, grant **Activity** as well as **Security checks** and **Manage Shield and sign out administrators**.

In the web dashboard, open **Security → Shield → Login protection → Edit limits**. Choose **Monitor only** or **Enforce limits**, check **Keep sign-in details for 24 hours**, then select **Review settings** and confirm **Save login protection**.

Shield encrypts these details on this site for up to 24 hours. It keeps up to five recent groups per event type in each five-minute window. Heavy activity can shorten the available history. Counts can exceed the displayed samples. Private details stay out of push notifications. Turning off detail collection clears saved samples immediately. Turning it back on applies to future attempts. For older events, use hosting logs for the time shown.

## Block one address

1. Confirm that your host sees individual visitor addresses. If many users appear under the same address, check with the host before blocking anyone.
2. In **Inbox** or **Activity**, expand the failed sign-in or block event and select **Block IP** beside the relevant address.
3. Review the exact address and choose **1 hour**, **24 hours**, **7 days** or **Permanent**. Start with a temporary block if a legitimate user may share the connection.
4. Confirm with the current CMS password in the dashboard or authenticate on the phone. Check for an expiry time or **Blocked permanently**.

The rule prevents new sign-ins through supported forms on this site. Anyone sharing the address can be affected. Visitors can still read public pages and existing sessions stay signed in. The site retains the blocked address until expiry or removal.

The action requires a retained sample with a public IP address. SiteHeron protects the current operator address and private addresses from manual blocking. Up to 128 manual blocks can be active. If the sample has expired, the action is unavailable.

To reverse a block, go to **Security → Shield → Manual IP blocks** or **Shield → Sign-ins** on the phone. Find the address and select **Unblock IP**. Other security rules and automatic limits can still apply.

## Set automatic limits

Use **Security → Shield → Login protection → Edit limits** in the dashboard or **Shield → Sign-ins → Edit limits** on the phone.

<div className="table-wrapper" role="region" aria-label="Automatic sign-in protection modes" tabIndex={0}>

| Mode | Behavior |
| --- | --- |
| **Monitor only** | The default. Records attempts without automatic delays or blocks. Use this first to understand normal traffic. |
| **Enforce limits** | After two failures, retries from the same address wait between 1 and 16 seconds. Reaching the threshold within five minutes triggers a temporary block. |
| **Off** | Stops Shield’s automatic tracking and limits, clears remembered browsers and saved attempt details, and leaves manual blocks in place. |

</div>

Choose **Failures in 5 min** from 3 to 20 and **Block for (min)** from 1 to 60. The starting values are five failures and ten minutes. Select **Review settings**, check the effect and confirm. Keep a second way to reach the dashboard before enforcing limits.

Changing the mode, threshold or duration resets automatic attempt counters and releases automatic blocks. To clear active automatic blocks while keeping the policy, choose **Release automatic blocks**. This releases all automatic blocks together. Manual rules remain until their own expiry or removal.
