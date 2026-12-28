---
title: "1. Open your shop"
sidebar_label: "1. Open your shop"
description: "Take Fernhollow Coffee from a clean Joomla site to a shop you can browse on a phone."
hide_table_of_contents: true
---

Take Fernhollow Coffee from a clean Joomla site to a shop you can browse on a phone.

<VideoPlayer id="EC01" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC01-practice.zip" download>practice pack (ZIP)</a>. Use the Fernhollow logo to set up a shop. Open the new Shop menu item on a phone and check that you can reach the catalogue.

## Guides for this lesson

- [Install EasyCommerce](../getting-started/installation.md)
- [Set up a new shop](../getting-started/quick-setup.md)
- [Read the dashboard](../backend-guide/dashboard.md)
- [Set the shop details and currency](../configuration/general-settings.md)
- [Configure email delivery and branding](../configuration/email-settings.md)
- [Create the shop menu](../getting-started/menu-setup.md)
- [Customise the storefront](../configuration/appearance-settings.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Open your shop**

How do you get from a blank Joomla site to this coffee shop? Start with one link in your main menu. Behind it, we'll give Fernhollow Coffee a name, a currency and a way to reach its customers.

Welcome to episode one of EasyCommerce for Joomla. We'll install the extension, explore the dashboard and enter the shop details. Then we'll check email delivery, add the menu links and see how the shop looks on a phone.

**0:35 · Install EasyCommerce**

First, check your site. EasyCommerce needs Joomla five or newer, and PHP eight point one or newer. Joomla six itself already asks for PHP eight point three. If your site is too old, the installer stops and tells you why.

In the Joomla administrator, open System. Under Install, choose Extensions. Now drag the EasyCommerce ZIP onto this field. Do not unpack it first. This one file brings everything.

Look for the message that EasyCommerce was installed successfully. Here's where to go next. Open EasyCommerce itself to find the shop settings. Payment methods such as Stripe and PayPal need separate setup.

We'll cover those in episode six.

A new shop starts quiet. Every payment method is off. So are the delivery services, the downloads and the features that use artificial intelligence. You switch on only what you need.

The task that sends the emails is already on. Now open Components, then EasyCommerce. This is the dashboard. It greets you by name, and the numbers are still zero. The Action Center says that nothing needs your attention right now.

There is no setup wizard, so here is the order that works. Enter your shop details. Add products. Create a delivery zone. Switch on one payment method. Put the shop in your menu.

We do the first and the last today.

**2:16 · Explore the dashboard**

The menu on the left has five groups. Overview is the dashboard. Catalog holds products, categories and reviews. Under Selling you find orders, subscriptions, customers and coupons.

Insights shows reports. And Configure has only one entry, the settings. As your shop gets busy, watch for numbers beside the menu entries. They can flag low stock, waiting orders or failed renewals.

Click the matching entry to investigate. The search box is at the top. First choose where to search, for example Products. Then type a word and press Enter. The matching list opens.

It searches one list at a time, not the whole shop.

On the right are four buttons. The first loads the page again. The bell opens the dashboard, and a dot means that something waits. The next one opens your website. The last one switches the administrator between light and dark.

Now open Settings. A row of tabs is at the top: General, Products, Tax, Orders and so on. Most tabs have a second list on the left. So you choose the tab first, then the part you want.

Change a value, and two buttons appear. Save Changes stores the changes of all tabs together. Reset throws them all away. Save often. After a long break your login can end, and unsaved text is lost.

**3:56 · Set up your shop**

Open Settings and stay on General. Under Store Details, type the name of your shop, your phone number, and an Admin Email. This address gets the emails for you and your staff, for example about new orders.

Separate several addresses with commas. Then the address. It appears on your invoices. Choose the country from the list. The country alone does not switch on tax or delivery.

That comes in episode five. Now the logo. Drop a PNG, JPG or WebP file onto this field, not larger than two megabytes. It is used on invoices, on receipts and in the emails of the shop.

It counts after you save.

A notice at the top of the shop is good for one short message. Switch it on, type your text, and save. Now load the shop page again. The blue bar is there. It stays until you switch it off.

Next, the currency. Choose it before you add products. The shop never converts a price. Our kettle costs thirty-nine dollars now, and after this change it costs thirty-nine euros.

Below, you decide where the symbol stands. The preview shows the result. Now open Orders and look for Number Prefix. Try the initials of Fernhollow Coffee. Watch the preview as you type.

Check the separator, date and counter before saving. This is the number your customer will quote when they call.

**5:30 · Test email delivery**

Your shop sends emails in two steps. First, an email goes into a queue. Then a scheduled task takes it out and sends it. If that task never runs, no customer gets an email.

So this check belongs to every new shop. In Joomla, open System, then Scheduled Tasks. This one sends the emails. It is called Process Email Queue, and it is already on. Below are eight tasks that begin with the word EasyCommerce.

They are all switched off. Something has to start these tasks. At first, Joomla does that when somebody visits your site. On a quiet night nothing happens, and the emails wait.

A real shop should use a cron job, a timer at your web host. Click Options to see both ways. Your host can help you with the timer.

For online payments, enable Reconcile hosted payments. It checks for payments left unfinished in the shop when someone closes a browser early. Other tasks handle subscriptions and the mobile app.

Use the Status icon to enable the tasks you need. Now the sender. In EasyCommerce, open Settings, General, Email. Type the name and the address that customers should see.

Your mail server must be allowed to send for this address. If you leave the fields empty, the shop uses the sender of Joomla. Test the sender first. Under Emails, find Order Confirmation and click Send Test Email.

On a practice site, use a local test mailbox. Send the message and check that it arrives. This test skips the queue. We still need to check the scheduled task.

Place a test order so there's a confirmation waiting. Return to Scheduled Tasks. Click Run Task beside Process Email Queue. Look for Completed, then check the test mailbox for that order number.

Those two checks tell you more than a test email alone.

**7:43 · Build the menu**

No visitor can find your shop yet. It needs a menu item, like every other page in Joomla. So open Menus, choose your main menu, and click New. Type the title that visitors will see.

We call it Shop. Next to Menu Item Type, click Select. Open the group EasyCommerce. You see five types here. Choose the first one you need: Shop. This form also has tabs with display options.

Leave them as they are, because they change nothing on the page that visitors see. We set the look in the next chapter. Click Save and Close. Now look at your website. Click Shop in the menu, and there are the products.

The address is short, because Joomla makes it from your menu item. Each product page adds its own number and name.

Add two more items in the same way. Cart helps shoppers who want to go back to their basket. My Account shows customers their orders. Visitors who are not signed in see the Joomla login first.

The checkout needs no menu item, the cart leads there.

**8:57 · Design the storefront**

A new shop has a ready-made headline that is not about you. Replace it. In EasyCommerce, open Settings, then Appearance. Type your own title and one sentence below it. Save and reload the shop.

Now visitors know where they are. Click Layout on the left. App-like storefront is on. Pages change without a full reload, so leave it on. Sticky Header is off. Switch it on, and this headline block stays at the top while a visitor scrolls.

Under Theme you choose the colours. Auto follows your Joomla template, or the browser of the visitor. If your website is always light, choose Light, and the shop fits every time.

The choice counts for shop, product, cart, checkout and account.

Two more choices are under Products. Shop Grid Columns says how many products stand side by side on a desktop. Three is a good start. Below, tick the product types that get a small badge.

We tick Variable for our House Beans, which come in several sizes. Then save. Now try it as a customer. Open the Stoneware Mug by clicking its name. Choose Add to Cart, then return to the shop.

Look in the corner for the cart button. One mug, sixteen euros. The button appears as soon as the basket has an item. Last check: open the shop on your phone. The cards move below each other, and the cart button stays in reach.

Many shoppers will see only this view. So look at it after every change.

**10:41 · Recap and practice**

Here it is again. You installed EasyCommerce and saw what is switched off. You entered the name, the currency and the order number. You checked the emails. And you put the shop in the menu with your own headline.

Now you. Install EasyCommerce on a copy of your site. Enter your name and your currency. Send yourself a test email. Then add a Shop menu item and open it. Your shop is open, but the shelf is nearly empty.

In episode two you create your first product, with a price, pictures and stock. See you there.

</details>
