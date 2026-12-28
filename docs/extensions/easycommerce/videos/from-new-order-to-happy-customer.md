---
title: "7. From new order to happy customer"
sidebar_label: "7. From new order to happy customer"
description: "Take Maya’s order by phone, send a payment link and check the invoice and delivery."
hide_table_of_contents: true
---

Take Maya’s order by phone, send a payment link and check the invoice and delivery.

<VideoPlayer id="EC07" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC07-practice.zip" download>practice pack (ZIP)</a>. Create a phone order for a fictional customer. Verify the invoice number, issue a test refund and check what happens to the stock count.

## Guides for this lesson

- [Find and manage orders](../backend-guide/orders.md)
- [Set up invoice numbers and delivery](../configuration/invoice-settings.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · From new order to happy customer**

Maya calls Fernhollow Coffee. She wants a pour over stand, and she'd like to pay online. Can you take the order by phone without taking her card details? We'll create an order and prepare a payment link.

Your shop can take orders now. In this episode you look after them. You find, correct and send orders, you give money back, and you hand out proper invoices.

**0:33 · Find an order**

All your orders are in one list, the newest on top. In each row you see the order, the invoice, the date and the customer. Then come the items, the payment, the total and the status.

The tabs sort the orders. Paid looks at the money. Processing, Pending and Cancelled look at the work. So one order can stand under Paid and under Processing. Completed orders have no tab.

You find them under All. The tiles above follow the tab. Careful with Gross: on the tab All it also counts orders that nobody has paid. Choose the tab Paid to see real money.

Net is what remains after refunds. A customer is on the phone? Type the last name, the email address or the order number. Use one name only. First name and last name together find nothing.

You can also filter by payment or by product. Open Product and choose the Stoneware Mug. A click on Total puts the largest order on top. For quick work, use the three dots in a row.

Mark processing changes the order at once, without a question. And Export at the top saves the orders of this tab as a file for your spreadsheet.

**2:03 · Correct order details**

Click a row, and the order opens. Beside the number are two badges. The first is the order status, it shows how far the work is. The second is the payment status, it shows if the money is there.

On the left are the items with quantity, price and tax. Below them is the total. When a refund or the payment fee is known, you also see Net Revenue. That is what stays with you.

On the right you see who bought, how they paid, and which invoice belongs to the order. Technical Details is for support cases. Keep it closed. Maya writes that her house number is wrong.

Click Edit Order Details, correct the shipping address, and save. If there is an invoice, the shop draws the PDF again. The invoice number stays the same.

You can correct names, addresses, the customer note and dates here. Items and prices stay as they were ordered.

**3:09 · Track and fulfil orders**

Maya bought the hand grinder and paid by bank transfer. The money is in your account. Click the three dots and choose Mark as Paid. This works at once, without a question.

The payment is now Paid, and the order moves to Processing. For every other step there is Update Status. The menu offers only the steps that are allowed now. One warning: Refunded in this menu sends no money back.

The real refund comes in chapter five. Some steps also write to the customer. Processing and Completed send a short email. Cancelled and Refunded have their own emails. On hold is silent.

You can change this in the settings, under Emails.

Now the parcel. In the card Shipments, click Add shipment. Type the carrier and the tracking number. The status is already Shipped. Below you see which items go into this parcel.

Lower the number when you send the rest later. Then click Save shipment. Maya gets an email with the tracking number, and she sees the parcel in her account. The order still says Processing.

So click Update Status, choose Completed, and confirm. Further down are the notes. Write what your team should know, and click Add. The shop writes here too, for example when money arrives.

Maya does not see these notes in her account. If she should know something, send her an email.

For an online payment, look at the card Payment. You see the method, the fee and the transaction number. Click the number to open the payment at your provider. One special case.

If your provider only reserves the money first, the order says Payment authorized. The customer has not paid yet. Capture payment takes the reserved amount. Cancel authorization releases the money and cancels the order.

**5:13 · Send a payment link**

In the orders list, click Create Order. Type two letters of Maya's name or more, and pick her from the list. Her saved address fills in. For a new caller, type the details into the same fields.

Next, the products. Type the first letters, and click the pour over stand. Plus and minus change the quantity. The price comes from your shop. Now the delivery. Click Calculate.

The shop shows the delivery prices for this address. Choose Standard delivery for six euros. Order Status decides about the money. Pending means not paid yet. The other two mean that you already have the full amount.

Maya pays later, so keep Pending. The note is only for your staff. And switch off Send customer notification. Maya gets a payment link in a moment, and one email is enough.

Check the summary. The shop works out the tax from the address. So fill in the country, and in some countries the state too. Then click Create Order. The new order opens.

Maya buys often, so she gets ten percent off. Open the three dots, and click Apply Discount. Choose Percentage, type ten, and confirm. Three euros sixty come off the stand.

You cannot take a discount back. Now click Send Payment Link. Maya gets an email with a private address for this order. It works for seven days. With Copy Payment Link you can put the same address into a chat message.

This is what Maya sees. She opens the link without signing in. She checks the summary, picks a payment method and pays. Then she lands on the thank you page. In your shop, the order now says Paid.

**7:07 · Refund or cancel**

Maya's mug arrived broken. In the three dots, choose Refund Order. Automatic sends the money back the way it came. Type sixteen euros for the mug, add a reason, and click Process Refund.

If you leave the amount empty, everything goes back. You want to give five euros more? Open Refund Order again. The window shows what you already paid back, and what is left.

This order was paid by bank transfer. The shop cannot send that money back. First, transfer the money in your bank. Then open Refund Order, choose Manual, and click Process Refund.

Manual only writes it down. Payment providers usually keep their fee, even after a refund. Tick Exclude processor fee, and the refund gets smaller by that amount. Check first what you promised your customer.

Sometimes a refund is not finished yet. Do not pay a second time. Click Check with the provider, and the shop asks again. Did you see in your account there that nothing was paid?

Then record a manual refund. The shop asks you to confirm this. An order that nobody paid needs no refund. Click Cancel Order in the three dots, and confirm. The reserved goods are free again, and the payment link stops.

A cancelled order cannot be opened again. And deleting? That works only without a payment and without an invoice, for example for an early test. One more thing about stock: a refund does not put sold goods back.

If the item is on your shelf again, raise the stock in the product.

**8:47 · Prepare invoices**

Open Settings and choose Invoices. By default, the shop prepares an invoice when an order arrives. To wait for payment, set Generation Trigger to When payment is confirmed.

During busy periods, check paid orders for missing invoice numbers. Below is Business Information. Fill in your company name, your tax number and your registration number.

The last field holds your terms. Which of these details are printed depends on the design. On the page Numbering you choose how the number looks. The box at the top shows your next number.

Pick another format, and it changes at once. If you come from another system, enter your next number at Starting Number.

Templates has three designs. Preview shows them with sample data. Choose Detailed, because only this design prints your terms too. With Customize you change its colours. Choose a colour from your shop, and save.

New invoices use this design. An invoice that already exists keeps its old one. The page Delivery is about the email. In a new shop, Auto-Email Invoice is on. The shop emails the PDF once, as soon as the invoice is made.

Leave the second switch alone, it has no effect. Then click Save Changes. Let's try the new design on a test order. Confirm that payment has arrived before marking it as paid.

In Invoice Details, choose Download Invoice PDF. Check the number, business details and colour. Then check your test mailbox for the attachment.

Does your bookkeeper need many invoices? Tick the orders in the list, and click Invoices. You get one PDF with all of them, up to one hundred at a time.

**10:48 · Recap and practice**

Now you can find every order, and you know the difference between the work and the money. You can create an order, send a payment link, refund, cancel, and hand out invoices with your own design.

Try it yourself. Create an order for a friend, and give ten percent off. Send the payment link, pay it in test mode, and refund it afterwards. In the next episode you get to know your customers.

You answer their reviews, and you make your first coupon. See you there.

</details>
