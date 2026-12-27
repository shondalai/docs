---
title: "Extra 5. Reward customers with points"
sidebar_label: "Extra 5. Reward customers with points"
description: "Use Rewardify to turn two completed orders into a five-euro coupon."
hide_table_of_contents: true
---

Use Rewardify to turn two completed orders into a five-euro coupon.

<VideoPlayer id="ECS5" />

## Practise on a test site

Download the <a href="/files/easycommerce/ECS5-practice.zip" download>practice pack (ZIP)</a>. Use Rewardify alongside EasyCommerce. Record points for two completed orders in the worksheet, then check who can use the €5 coupon and how often.

## Guides for this lesson

- [Create discount codes](../backend-guide/coupons.md)
- [Connect Rewardify with EasyCommerce](/rewardify/integrations)
- [Set up a reward in the catalogue](/rewardify/redemptions)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Reward customers with points**

Maya comes back to Fernhollow Coffee every month. What if two orders earned her five euros off the next one?

For this example you'll need Rewardify installed alongside EasyCommerce. We'll connect the two, award points for completed orders and exchange those points for a coupon.

**0:27 · Earn points on an order**

First connect the two. The link comes with EasyCommerce, but it is off. In Joomla, open System, then Plugins. Search for rewards, and switch on Rewards, EasyCommerce fulfilment.

It has no settings. Now open Rewardify, and go to its settings. Set Evaluation mode to Instant, and save. Then points arrive at once. With the other choice they wait for the scheduled tasks of Joomla.

Next, make a rule. Under Rules, click New rule, and give it a name. As the trigger, choose Order is completed. Add a condition: the order total is at least twenty. As the action, give fifty Community Points.

Every order gets the same number, a big one and a small one. Leave Actor as it is. Here it means the customer. Click Publish.

Points come when the order is completed. Paid is not enough. So open the two orders of Maya, and set them to Completed, as you know it. In the ledger of Rewardify you now see fifty points, two times.

Maya has one hundred points.

**1:44 · Redeem a reward**

Now the reward. Under Catalogue, click New item. Call it Five euros off, with a price of one hundred points. As the provider, choose EasyCommerce coupon. The discount type fixed cart means an amount off the whole cart.

Type five, and let the coupon end after thirty days. Without a number, it never ends. Then click Create item. You can also give a product. Choose EasyCommerce product as the provider, and search for the Brew Guide.

The shop then makes a free order that is already completed. So take a digital product. Nobody tells you to pack a parcel. Look at the shop as Maya. On the page Rewards, under Catalogue, she sees her points and both rewards.

She clicks Redeem at the coupon. The points are gone, and her code stands below, in the history.

In your shop, the coupon is in the normal list of coupons. It works one time, and not together with other coupons. Maya types the code in the cart, like every other code.

**2:59 · Recap and practice**

So a completed order gives points, and points buy a coupon or a product. You need one switch, one rule and one reward. Try it with a test customer. Complete one order, look at the points, and redeem a small reward.

This was the last extra video of the course. Thank you for watching, and good luck with your shop.

</details>
