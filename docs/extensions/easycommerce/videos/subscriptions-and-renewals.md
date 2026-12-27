---
title: "9. Subscriptions and renewals"
sidebar_label: "9. Subscriptions and renewals"
description: "Sell a monthly coffee box. Follow the first renewal, a plan change and a missed payment."
hide_table_of_contents: true
---

Sell a monthly coffee box. Follow the first renewal, a plan change and a missed payment.

<VideoPlayer id="EC09" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC09-practice.zip" download>practice pack (ZIP)</a>. Set up a monthly coffee box with a test payment method. Preview an upgrade and check how much the customer would owe today.

## Guides for this lesson

- [Set options for subscribers](../configuration/subscription-settings.md)
- [Manage subscriptions and failed renewals](../backend-guide/subscriptions.md)
- [Compare payment plugins](../payment-plugins/index.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Subscriptions and renewals**

Maya orders coffee once and gets a fresh box every month. What happens if her card fails? We'll follow one example subscription from the first payment through to a renewal, and help Maya get back on track.

You already have products, payments and orders. In this episode you sell your first plan. You see it as Maya and as staff. Then you change plans, and you rescue a payment that failed.

**0:36 · Create a recurring product**

EasyCommerce has two kinds of subscription. The type Subscription has one price. Our filter paper refill is one: six euros, every month. The type Variable Subscription has several plans, like our Coffee Club.

Open the tab Pricing. The Subscription Price is charged for each billing period. Below it, set how often. Month and one mean every month. Month and three mean every three months.

Now the Coffee Club. Its price is not here. It is in the tab Variations, because every plan has its own. Open the yearly box. It costs one hundred and fifty euros. Its Billing Period is Year, and the Interval is one.

Three more fields shape the start and the end. With a free trial, the customer pays nothing for the plan today. A Sign-up Fee is taken once, today, also during a trial. Subscription Length is the number of payments.

Zero means the plan goes on until somebody cancels it. Think before you offer a trial. No rule stops a customer from ordering it again. And read the note below these fields.

It tells you which payment methods accept a trial, a fee and a fixed length. We sell without a trial, a fee or an end. A plan with a fixed length cannot be changed later, and we want to change one in chapter six.

Click Save & Publish, first here, then on the refill.

**2:11 · Choose a payment method**

Who takes the money next month? With Stripe, PayPal and Square, the payment service charges the customer and tells your shop. With bank transfer, check or cash on delivery, the shop makes a new order on the day, and the customer pays that order.

Stripe fits most plans. It takes tax, a trial, a fee and more than one piece. Its subscription switch is on from the start. Stripe reports every renewal through the webhook, so that one must work.

You set it up in the episode about payments. One thing surprises many owners. Delivery is charged only with the first payment. Maya pays the box, the tax and six euros for delivery today.

The next payments are the box and the tax. So put the delivery of later boxes into the price of your plan.

PayPal and Square have limits. PayPal needs the plan alone in the cart, one piece, and no tax on top of the price. Square bills only every month or every year, one piece, with no trial, no fee, no coupon, no added tax and no delivery cost.

Some work runs in the background. In Joomla, open System, then Scheduled Tasks. Search for EasyCommerce. After an installation these tasks are off. Mark them all and publish them.

The one called Reconcile overdue subscriptions makes the renewal orders for bank transfer, check and cash on delivery. Back in the shop, open Settings, then Subscriptions.

Numbering gives each subscription its number. Under Customer Options you decide what customers may do alone. Pause and cancel are on. Changing the plan is off for now. We switch it on in chapter six.

**4:12 · Manage a plan as a customer**

Now you are Maya. She opens the Coffee Club and picks the small box, monthly. The page shows the price and how often she pays. She clicks Add to Cart. A subscription is always alone in the cart.

If she tries to add a mug, the shop tells her to finish this order first. That is normal, so tell your customers in the product text. Look at the totals. She pays twenty-four euros and forty-five cents today, with delivery and tax.

A second line shows the date and the amount of the next charge: eighteen euros and forty-five cents. There is no surprise later. She goes on to the checkout and chooses the card.

She enters the card and pays. Here we use the test card of Stripe, so no real money moves. The first payment is the start of the subscription. You do not have to do anything.

In her account she opens Subscriptions. The card shows the plan, the price and the day of the next payment. The price here is without tax. With Pause she stops the payments for a while.

The shop sends her an email about it. Resume starts it again. The next payment moves later, by as many days as the pause was long. So she does not pay for days she did not use.

Cancel Subscription ends the plan, but not today. She keeps it until the paid period is over, and no more money is taken. There is no button to take this back. We close the question without cancelling.

**6:03 · Help a subscriber**

Open Subscriptions. The tiles show the income of one month, called MRR, then active plans, trials, plans that will end, and how many customers left in thirty days. Below is the list.

The newest is at the top. To find one, click a status tab, or type a number, a name, an email address or a plan into the search. You can also filter by plan and by payment method.

Click the row to open the page. Plan Details show what she has. Schedule shows the start, the last payment and the next one. Further down are all payments and all orders of this subscription.

Pause and Resume work here as they do for Maya. Be careful: Pause asks no question. One click stops the payments, and the customer gets an email. Resume starts them again.

There are two ways to cancel. In the list, the menu of the row ends the plan when the paid period is over. That is the fair way. On this page, Cancel ends it at once. Only Square is different: it always waits for the end of the paid period.

Edit and Update Status are for repairs. They change only what your shop shows. The payment service does not hear about it and goes on as before. So do not use them to stop a payment.

Use Pause or Cancel for that. Last, write down what the customer told you. The internal note is only for your team. Later, you know why something was changed.

**7:41 · Create a manual plan**

Arjun writes to you. He wants filter papers every month and pays by bank transfer. Click New subscription. Search the customer, then the plan. The box lists whole products and has no choice of a variation.

So use it only for a product of the type Subscription, like our refill. For the first payment, keep Create initial payment order. Then click Generate link. The shop makes the order and shows a payment link.

Copy it and send it to Arjun yourself. The subscription waits as Pending. When he has paid, it becomes active. A trial or a sign-up fee is not used here.

A subscription made by hand has no date for the next payment, not even after the first one. Set it yourself. Here is one that Maya has already paid. Click Edit, fill in Next Payment and save.

Now the shop can remind her before each payment. Nobody charges this plan by itself. So each month you click Create Renewal Order. The shop makes the order and gives you a link again.

Send it to the customer. When it is paid, the next payment moves by one month. Perhaps the customer already paid in a normal order. Open that order. In the menu choose Attach to Subscription and type the subscription number.

The order must be paid and not linked yet. If the shop refuses, it tells you why.

One day you may stop a plan. Do not delete the product. In its Pricing tab, set Subscription Availability to Renewals only. New customers cannot order it, and the old ones go on.

Frozen also stops renewal orders in the shop. But Stripe, PayPal and Square still charge, so cancel those subscriptions.

**9:45 · Change plans**

Maya wants the large box. Remember one rule. A dearer plan with the same rhythm can start now, and she pays the difference. Everything else starts at the next renewal: a cheaper plan, the same price, or another rhythm.

As staff, open her subscription and click Change plan. Move her to the large box and choose Upgrade now. Click Review change. Half of the month is left. She gets seven euros fifty back for the small box and pays thirteen euros fifty for the large one.

So six euros are due today. Confirm change would give you a payment link for her. We go back and try the yearly box. Another rhythm always waits for the next renewal. Nothing is due today.

From then on, she pays one hundred and fifty euros plus tax for each year.

Customers can do this alone, if you allow it. Open Settings, then Subscriptions. Switch on Allow Customers to Change Plan. An upgrade that nobody pays is closed after seven days.

You can set one to sixty days. Save the changes. Now Maya sees the button Change plan in her account. She chooses the large box and says now. She sees the same six euros, clicks Continue, then Confirm change, and pays.

The plan changes when the payment has arrived. Her next payment stays on the same day. Until it is paid, or until the renewal, the change is pending. You and the customer can still cancel it.

Three things block a change: a fixed number of payments, an open renewal that is not paid, and Square. With PayPal, a change waits for the renewal, and the customer must approve it.

**11:46 · Recover a failed payment**

A card expires, and a renewal fails. The subscription stays active for now. The shop writes to the customer three times: on the same day, after three days and after seven days.

If nobody pays by then, the status becomes On Hold. Only the payment service tries the card again. The shop does not. This is the email. It names the plan and the amount, and it has the button Pay now.

Maya clicks it and pays the open renewal, for example with a new card. The link works for seven days. If she lost the email, she finds the same button in her account, under Subscriptions.

She pays there, and the plan goes on. PayPal and Square may refuse this while they still try to collect the money themselves. That way, nobody pays twice.

On your side, open the subscription. The recovery card shows the state, how many emails went out and when the next one goes. You can also help by phone: click Create Renewal Order, copy the link and send it to her.

Subscriptions that have lapsed are listed under Recovery and Win-back in the menu. Search a name, or filter by state. One thing to know: a subscription that is still active while the emails go out is missing here.

Open that one from the normal list. You can invite a lost customer to come back. Click Win-back in the row. There is no question first: the shop makes a coupon and emails it at once.

At the start it takes twenty percent off, works for thirty days and one time.

You change all this in Settings, under Subscriptions: the days of the emails, the coupon, and the reminder, which goes out seven days before a renewal. Remember one gap. The shop sends no email when a subscription starts, renews or is cancelled.

Write to your customer yourself when it matters.

**13:53 · Recap and practice**

You can now sell a plan that renews. You know who collects the money, and which tasks must run. Customers pause, change and cancel alone. And when a payment fails, the customer gets an email and a button to pay.

Try it yourself in test mode. Sell a monthly plan to yourself. Pause it and resume it. Then upgrade it to the larger monthly plan, and look at the amount you pay today. In the next episode you sell a file.

And if you sell software, you add licence keys to it.

</details>
