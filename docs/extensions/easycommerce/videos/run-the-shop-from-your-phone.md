---
title: "Extra 4. Run the shop from your phone"
sidebar_label: "Extra 4. Run the shop from your phone"
description: "Set up a staff phone, read the mobile dashboard and decide which alerts to receive."
hide_table_of_contents: true
---

Set up a staff phone, read the mobile dashboard and decide which alerts to receive.

<VideoPlayer id="ECS4" />

## Practise on a test site

Download the <a href="/files/easycommerce/ECS4-practice.zip" download>practice pack (ZIP)</a>. Use the Store Manager demo to check a sample order. Identify the device you would revoke if a staff member replaced their phone. The mobile screens use demo data.

## Guides for this lesson

- [Find and manage orders](../backend-guide/orders.md)
- [Read the EasyCommerce dashboard](../backend-guide/dashboard.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Run the shop from your phone**

You're packing orders when the phone rings. Has a customer's payment arrived? You can check the order from your phone, without walking back to the office.

We'll link a staff device, look around the Store Manager app, and decide when it should send an alert. The phone screens come from the demo shop. Its currency and products may differ from yours.

**0:28 · Link a device**

Start in the EasyCommerce dashboard. Look for the Store Manager links for Android and iPhone. Install the app on the phone you'll use. Before you link it, make sure the phone can reach the shop address.

In Settings, open Mobile app. Use the account of the person who will carry this phone. The app acts with that person's permissions. For Leela, check the rights to view orders and change stock before she starts.

Find Link a new device. Give it a label you'll recognise later. We'll use Leela phone. Prepare the app, then choose Create token in private. Use a separate label for each phone so that you can remove just one.

The next window contains a private token and a Q R code. We're keeping both off screen. Scan the code with the app. Check that the shop name is right, and close the window with Done.

Treat the code like a password.

**1:36 · Check the shop on mobile**

Here's the dashboard in the demo app. Start with the period and the revenue figure. Compare the order count with the average order value. Then go to the items that need attention.

A waiting order is often the best place to start. Open Orders. Search for the customer or narrow the list by status. Open the order and check its number, total and payment.

If someone asks for another payment link, check that the order is still unpaid. For a new phone order, start with an existing customer and a simple product. Now open Products.

Check the stock filter, and search by name or product code. Open the matching item and compare it with the shelf. If you need to correct the count, check your permission first.

Leave more complex variation changes for the administrator.

Under Subscriptions, confirm the plan and price, then check the next payment. Look at the renewal orders before taking action. A customer asking about the next delivery may only need a date.

Read any confirmation carefully before changing the plan. In Reports, choose a period. Compare orders and refunds over the same dates. Then check the top products. If a best seller is running low, you can go straight back to the product list and check the count.

**3:08 · Set alerts and manage access**

Back on the computer, open Push notifications. Connecting the relay needs an active licence, the push relay plugin, and a public shop address using H T T P S. A local training shop can't demonstrate delivery.

On an eligible shop, use Connect and check the status. In Joomla, open Plugins and find EasyCommerce Push Relay. Check that it's enabled. In the plugin, choose when an order alert should arrive.

For example, the packing team may want payment confirmed. You can choose renewal, failed renewal, plan change and cancellation alerts separately. If a message can't go out, a scheduled task can retry it.

In Scheduled Tasks, look for Sweep Push Notification Queue. Check its status and make sure your scheduler runs. Test one event with a practice order, and check the notification permissions on the phone.

What if Leela changes phones? Find the old label in Tokens. Check when it was last used. Choose Revoke on that row and read the device name before confirming. Now you can link the replacement with its own token.

**4:27 · Recap and practice**

Give each device a name. Check the order before taking action. Choose the alerts your team needs, and revoke access when a phone leaves the shop. Here's your practice task.

Pick a test order, write down its total and find it in the app. Compare the two payment statuses. Then find the device label you would revoke if that phone went missing. In the final extra lesson, we'll reward a regular customer with points and turn them into a discount.

</details>
