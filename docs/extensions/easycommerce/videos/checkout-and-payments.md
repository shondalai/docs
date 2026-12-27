---
title: "6. Checkout and payments"
sidebar_label: "6. Checkout and payments"
description: "Follow Arjun through checkout, then trace the messages that confirm a test payment."
hide_table_of_contents: true
---

Follow Arjun through checkout, then trace the messages that confirm a test payment.

<VideoPlayer id="EC06" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC06-practice.zip" download>practice pack (ZIP)</a>. Use a gateway sandbox and test credentials. Match the payment event to your test order and check the order status. The video illustrates the setup without processing a live payment.

## Guides for this lesson

- [Set up checkout and payment methods](../configuration/payment-settings.md)
- [Configure PayPal](../payment-plugins/paypal.md)
- [Configure Stripe](../payment-plugins/stripe.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Checkout and payments**

Arjun in Berlin has picked a coffee stand and a mug. How can he order them before you've connected a card processor? We'll start with bank transfer, then walk through test setups for online payments.

All the transactions in this lesson are examples.

This is episode six of the EasyCommerce course. Delivery and tax are ready. Now we look at the checkout, and we take a first order by bank transfer. Then we connect PayPal, Stripe and Square, all in test mode.

**0:40 · Walk through checkout**

Everything starts in the cart. Here the shopper changes a quantity or removes a product. On the right stands the order summary. Delivery is not known yet, so it says calculated at checkout.

The button below leads to the checkout. Below the summary there is room for short lines with an icon. They are called trust badges. Go to the settings, then Appearance. Click Add Trust Badge, choose an icon and type your text.

Write only what is true, because each badge is a promise to your customers. You also decide what the checkout asks for. Go to General, then Checkout. Guest checkout is on, so nobody needs an account to buy.

Below it is a table of fields. Tick Required when you must have an answer. Tick Hidden when you do not want the field at all.

Further down you can ask for agreement to your terms. Switch it on and type the address of your terms page. The shopper then has to tick a box in the last step. Click Save Changes.

Now we are the shopper. The checkout has three steps: Shipping, Payment and Review. Arjun has no account and types his name, his email and his address. The summary stays beside the form and already shows the tax.

He clicks Continue. The second step shows the delivery price from the last episode. But look at the payment part. The shop says that no payment method is available. Without one, Arjun cannot reach the third step, the review.

So this is what we repair next.

**2:23 · Take a bank transfer**

Open the settings and click Payments. A yellow card tells you the same thing: customers cannot pay yet. A new shop has no payment method of its own. You choose the first one now, on the page Methods.

Switch on Direct Bank Transfer. Two fields open. The first one is the name that the shopper reads. The second one holds your instructions: how much time the customer has, your bank details, and the order number as a reference.

This text appears in the checkout, on the thank you page and in the order email. Cash on Delivery works the same way. Switch it on if your customers may pay at the door. Leave the text empty, and the shop shows a short sentence of its own. Now save.

Back to Arjun. He loads the checkout again, and the second step now has two ways to pay. He chooses the bank transfer. Your instructions stand right below the name. Continue is no longer grey.

The last step repeats everything: the address, the delivery and the payment. Arjun can add a note to his order. He ticks the box for the terms, and the button wakes up. Seventy euros and eighty-eight cents.

He clicks Place Order. This is the thank you page. It shows the order number and your payment instructions once more. The order waits for the money, so the payment is pending.

The cart is empty again, and an email is on its way.

On your side the order stands at the top of the order list. In your mailbox there are two emails: one for Arjun with the bank details, and one for you. When the money is in your bank account, you mark the order as paid.

That comes in episode seven. Two more things. When a coupon makes the total zero, the order is paid at once. And when you go on holiday, turn off Enable Checkout on the page General.

Customers can still look around and fill the cart. The checkout tells them that ordering is closed at the moment.

**4:37 · Configure PayPal**

For online payments go to Payments, then Gateways. Six gateways come with EasyCommerce, and all are off. Turn on PayPal. This switch works at once, without saving. As long as it has no keys, shoppers do not see it.

Click Configure. Choose Sandbox for this exercise. In your PayPal developer account, use a sandbox app to get its client ID and secret. Keep those details off screen. Saving the fields doesn't prove that you can take a payment.

You'll check that with a sandbox buyer. On the last tab you find two fields that every gateway has. Country availability offers this gateway only in the countries you choose.

It looks at the billing country. Checkout currency stays on store currency for most shops.

One more connection is needed. A webhook is a message from PayPal to your shop, for example about a refund or a payment that finished later. Copy the Webhook URL into your PayPal app and select the events.

PayPal then gives you a webhook ID. Paste it here and save. Without that ID the shop refuses every message. Maya chooses a coffee dripper. She selects PayPal, checks her order and clicks Place Order.

On the Pay with PayPal page, she checks the total. Thirty-five euros and fifty-two cents. She clicks the button to continue to PayPal. On the PayPal page she signs in with a test buyer and pays.

PayPal sends her back to the thank you page of your shop. The payment is marked as paid, and nobody had to click anything in the office.

And if the shopper cancels at PayPal? Then the shopper is back in the checkout and can choose another way to pay. The order stays in your list as pending, and no money has moved.

On the tab Payment Settings stands Payment Action. Capture takes the money at once, and that is right for most shops. Authorize only reserves it, and you take it later on the order.

Episode seven shows how.

**6:49 · Set up Stripe**

Stripe takes cards on your own checkout page. Turn it on under Gateways and click Configure. The mode is Test. You need two keys from your Stripe account: the publishable key and the secret key.

Again, type them off camera, and save. Stripe needs a webhook so EasyCommerce can update the order. Open Webhooks and Events and copy the address. The endpoint must be reachable from Stripe.

Use a test site set up for that purpose. Select the listed events there. Back in the shop, enter the signing secret privately and save. Arjun buys a French press and chooses Stripe.

After Place Order a card field opens on the same page. First we try a card that Stripe always refuses. The message stands right below the field. The order still exists, so he does not start again.

He types another card and clicks Pay again. This one is accepted, and the thank you page opens. The card number goes straight to Stripe. Your shop never sees it. There is still only one order in your list.

Check the payment status on the order, then check the matching event in your Stripe test dashboard. Look for a successful delivery to your endpoint. If the order is still pending, investigate that delivery before trying another payment.

On Payment Settings you find Payment Capture. Automatic takes the money at once. Manual reserves it, and you take it later on the order. The Statement Descriptor is the text on the customer's card statement.

Use a name that people know.

**8:33 · Check Square payments**

Square works with a payment page of its own. You choose the mode and type three values: the access token, the location ID and the webhook signature key. If one is missing, shoppers do not see Square at all.

The location must use the currency of your shop. After Place Order the shopper sees one button: Continue to secure payment. It opens the page of Square. The card is typed there, not in your shop.

After the payment the shopper comes back to a status page. The shop asks Square if the money is there. When the answer is yes, the page says Payment confirmed. When it takes longer, the page checks again by itself.

When it failed, it says so.

Sometimes a shopper pays and closes the browser too early. For this case Joomla has a scheduled task. Open System, then Scheduled Tasks, and find Reconcile hosted payments.

It is off after the installation, so switch it on. It asks Square about open payments every five minutes. What if the customer presses twice? First check the order number and the payment status.

This flow is designed to reuse the open payment for that order. Verify the payment record before starting another one.

**10:03 · Compare hosted gateways**

Three more gateways work like Square. First Razorpay. It needs a key ID, a key secret, your account ID and a webhook secret. The account ID starts with acc and an underscore.

If a value has the wrong form, Razorpay does not appear in the checkout. Authorize dot net uses a login ID, transaction key and signature key. Check the currency against your merchant account.

Configure the webhook so the shop can mark the order as paid. Before returning money, check the settlement status. You may need to void an unsettled payment instead. The third one is eWAY.

It needs only a key and a password. It has no webhook. So the scheduled task of the last chapter is a must here, for shoppers who close the browser too early.

One rule for all four payment pages. Do not change keys while payments are open. Each payment belongs to the keys it was made with. After a change the shop can no longer check it or give the money back.

So wait until open orders are finished.

**11:21 · Recap and practice**

You've seen the three steps at checkout, how to take a bank transfer order, and where to configure test payments. Remember the webhook. It's how a payment provider can report back to your shop.

Now try it. Switch on Direct Bank Transfer, write your own instructions and place an order. Then connect one gateway in test mode and pay with a test card. Go live only when both orders look right.

Orders are coming in. In the next episode you look after them: payment, shipping, invoices and refunds.

</details>
