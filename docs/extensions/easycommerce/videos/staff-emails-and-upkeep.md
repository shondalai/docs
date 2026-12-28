---
title: "12. Staff, emails and upkeep"
sidebar_label: "12. Staff, emails and upkeep"
description: "Give Leela the access she needs, prepare a second language and rehearse the launch checks."
hide_table_of_contents: true
---

Give Leela the access she needs, prepare a second language and rehearse the launch checks.

<VideoPlayer id="EC12" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC12-practice.zip" download>practice pack (ZIP)</a>. Restore a backup to a separate test site. Sign in as a staff member, check permissions and verify an order in the payment sandbox.

## Guides for this lesson

- [Configure email delivery and branding](../configuration/email-settings.md)
- [Offer the shop in another language](../configuration/multilingual-support.md)
- [Check the installation requirements](../getting-started/installation.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Staff, emails and upkeep**

Today your shop gets a helper, its own voice, a second language, and a safety net. At the end stands one list. When every line has a tick, you can open.

This is the last episode of the course. Fernhollow Coffee has products, payments, delivery, orders and reports. Until now the owner did everything alone. We start with Leela, the first member of staff.

**0:34 · Set staff permissions**

Never share your own login. Leela gets her own account, and a group decides what she may do. We need three steps: the group, the rights, and the account. Open Users, Groups, and click New.

The title is Shop staff, and the parent is Registered. Save it. Then open Access Levels, choose Special, and tick the new group there. Without this step, Leela would sign in and find no menu.

Next, the group needs the right to enter the administrator area. Open the Global Configuration, then the tab Permissions. Choose Shop staff, and set Administrator Login to Allowed.

Save it.

Now EasyCommerce itself. In the settings, the button Permissions opens the list. Choose Shop staff again. First comes Access Administration Interface. The next five belong together: all orders, all customers, and three kinds of reports.

If one is missing, the dashboard never finishes loading. Leela packs parcels, so she may update the status and add notes to an order. Refunds stay with the owner. Be careful with Create, Edit and Delete.

These three count for products, coupons, customers and tax rates together. We leave them out, and save. Five more rights belong to the settings: general, payments, shipping, tax and emails.

Each one opens only its own tab. All other tabs, the audit log, and the import of products need the full right, called Configure ACL and Options.

The last step is the account. Open Leela under Users, Manage. On the tab Assigned User Groups, tick Shop staff, and save. Leela signs in. The dashboard opens. The entries Settings and Audit log are gone from her menu.

Nearly everything else is still there, also things that she may not change. That is normal. The server checks every click. She opens a pending order of Maya, clicks Update Status, and chooses Processing. That works.

Now she tries to copy a product. The button is there, but the shop answers that she has no permission. So she cannot change your products by accident.

**3:16 · Customise shop emails**

Customers read your emails more often than your home page. All of them are in Settings, on the tab Emails. There are five groups. Every line is one email, with a switch, and buttons for the preview, for changes, and for a test.

The switch turns one email off. After that, click Save Changes. A few lines have no switch, for example Order Delivered. The shop does not send these emails yet, so leave their texts alone.

Start with the head of all emails. Open Header Customization, and type your shop name and a short line. Both stand next to your logo in every email. Then save. If you leave the fields empty, the logo stands alone.

Now the order confirmation. Click Edit. The text is on the left, and the live preview is on the right. First the subject. Type "Thank you for your order", and a comma. Then open Variables and choose Customer Name.

The shop puts in the real name later. The text on the left is HTML. Change only the words, and leave everything in angle brackets alone. Replace the last sentence with your own.

The preview follows at once. Click Save. Do not press Escape. It closes the window, and your text is gone. Click Send Test Email, the small paper plane, and type your own address.

The test uses invented sample data, so the products in it are not yours. Look at the subject, the logo and your new sentence.

Here's an example. Maya orders a mug. Check the subject for her name and the end of the email for your new sentence. To bring back the original wording, open the template and click Reset.

**5:17 · Add a language**

The language itself comes from Joomla. Install German, publish the content language, and turn on the Language Filter. Then add a home page and a shop page for each language, and show the Language Switcher.

Did German come after EasyCommerce? Then install the EasyCommerce package once more. First the category. Edit Brewing Gear, and set Content language to English. Save it. Then make a new category with a German name, and set it to German.

Under Language associations, choose Brewing Gear as the English partner. Now the product. Open the Stovetop Kettle and set its Content language to English too. Save and publish it.

Then go back to the product list and choose Duplicate. You get a copy with the same price and pictures, as a draft.

Give the copy its German name, address and short text. Set the language to German. On the right, change the category to the German one, because an English category is refused.

Last, choose the kettle as the English partner, and click Save & Publish. Remember that these are two products now. Each has its own stock and its own price. If you sell a German kettle, the English number does not change.

Here is the kettle in the shop. Click the language switch, and choose German. The German kettle opens, not only the home page. The buttons are German as well. The price stays in euros, because the shop has one main currency.

One step is left, the email. Your new English text counts for all languages, so German customers get it too. Edit the order confirmation again, and choose German at the top.

The built-in German text appears. Change the subject, and save. Now the language of the order decides.

**7:27 · Back up and update**

Before every update, make a backup. It has three parts: the database, the website folder, and the private folder with your invoices. That third one is normally outside the website folder, so many backups miss it.

EasyCommerce does not make backups. Use a tool for Joomla, or ask your host. Updates need your licence. Look at the foot of the menu. If the card says Manager unavailable, a plugin is still off.

Click the card, then Open Plugin Manager. Turn on the plugin called Shondalai, License Manager. It adds your licence to each download. Click the card again. There are two ways: sign in once with your Shondalai account, or paste the licence key.

Do this part in private. Afterwards the card says Active. This is the licence of your own shop, not the licences that you sell.

Now the update. Open System, then Update, Extensions, and click Check For Updates. Tick EasyCommerce, and click Update. Your products, orders, settings and changed emails stay.

Do it on a copy of your site first, then on the real one. After an update, look at the Scheduled Tasks. New tasks of EasyCommerce arrive switched off. If you sell subscriptions, turn on the one that reconciles overdue subscriptions.

It also makes the renewal orders for bank transfer, check and cash on delivery. Did you update from a version before one point seven? Then open your subscription products once.

Old trials, sign-up fees and lengths never worked. Now they do, so the update puts them aside as Not in use. Click Use these values only when new orders should be charged this way.

Otherwise click Delete these values.

Four more points for this update. Enter the allowed email addresses of coupons again, and the costs of local pickup and of delivery by weight. Unpaid orders with bank transfer now hold their stock for up to thirty-one days.

And add the new events to your webhooks at Stripe and PayPal. From now on, one page tells you who did what. Open Audit log. Choose Settings, and you see the changes of the owner.

Choose Orders, and you find Leela, who changed a status. Messages from Stripe and PayPal are here too.

**10:07 · Check before launch**

Stay in test mode while you practise. When you're ready to launch, open Payments, Gateways, and Configure under Stripe. Live Mode has separate fields for live keys. Keep those private.

Never paste production keys into your training site. Live mode needs its own webhook. Check the address in Webhooks and Events, configure the matching live endpoint in Stripe, and store the new signing secret privately.

For PayPal, check that the webhook ID belongs to the right environment. Here is the launch list, first part. Do the emails arrive, also outside your own company? Are the scheduled tasks on?

Does every country have delivery and tax? Are the live keys in, for each payment method that you offer?

Can shoppers open your terms and accept them at checkout? Complete the order and refund tests in your provider's sandbox. Review the launch checklist with your payment provider before taking real orders.

Make a final backup and record where you stored it.

**11:19 · Recap and practice**

Look at what you have built. A shop with products, delivery, tax and payments. Orders, subscriptions and downloads. A helper with the right permissions, emails in your own words, and a second language.

And you can read your numbers. Now try it in your own shop. Create one staff account. Change one email and send yourself a test. Then go through the launch list, line by line.

That was the course. There are a few extra videos, for example about the AI helpers and the mobile app. Thank you for watching, and good luck with your first order.

</details>
