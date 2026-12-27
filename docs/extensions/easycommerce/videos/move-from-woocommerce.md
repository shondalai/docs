---
title: "Extra 3. Move from WooCommerce"
sidebar_label: "Extra 3. Move from WooCommerce"
description: "Rehearse a WooCommerce move on copies and compare sample records before a switch."
hide_table_of_contents: true
---

Rehearse a WooCommerce move on copies and compare sample records before a switch.

<VideoPlayer id="ECS3" />

## Practise on a test site

Download the <a href="/files/easycommerce/ECS3-practice.zip" download>practice pack (ZIP)</a>. Use copies of both shops. Compare the sample orders and variations with the worksheet, then test a restore. The video shows a rehearsal with sample data.

## Guides for this lesson

- [Explore migration adapters for developers](../developer/automation-and-integrations.md)
- [Check customers after migration](../backend-guide/customers.md)
- [Verify imported orders](../backend-guide/orders.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Move from WooCommerce**

You open your new Joomla shop. It says the migration is complete. But can Maya find her old order? Can she still pick her favourite grind? Two small checks can tell you more than a progress bar.

We'll walk through a practice migration from WooCommerce to EasyCommerce. We'll use example records, including a failed review. That gives you a chance to spot what went wrong before you ever move a live shop.

**0:35 · Prepare two copies**

Start with a separate Joomla test site and a copy of your old shop. Take a backup of both. Keep real payments and outgoing email disabled. Sign in as a site administrator.

Open Migration in EasyCommerce. You'll see your previous jobs here. Choose New Migration. Choose WooCommerce as the source, then Continue. Look at the steps across the top.

First we connect the shops. Then we choose which records to copy and how to process them. Have your count of products, customers and orders ready for comparison. EasyCommerce reads the WordPress database.

Ask your host for read access to the copy. Enter the host, port, database name and credentials privately. Check the table prefix against your copy. Enter its WordPress site address and click Test Connection.

Look for Connection Verified before you continue.

**1:41 · Choose data and options**

In Select Data, think about which records belong together. Products may need categories, variations and reviews. Orders need customers and the products they bought. Check the optional plugins too.

If subscriptions or licences are missing here, investigate before you go further. Batch Size sets how many records the job handles at a time. Copy Pictures needs access to the old images.

Check how you want to handle invoice numbers. For this rehearsal, leave Create Subscriptions on Payment Gateway off. That option can affect real billing. Read the Migration Summary back to yourself.

Is this the right source? Do you have all the data you wanted? If something is missing, use Back. When you're satisfied, choose Start Migration. That prepares the job. There's one more button to look for.

**2:39 · Follow the job**

Notice the status on the job page. A pending job is ready to run. Click Start here to begin processing. Keep the page open while it works. On a large shop, stay with it for the first batches.

Watch Overall Progress and the count for each kind of record. Need a break? Choose Pause and wait for the current batch to finish. Check the status, then use Resume to continue.

Cancel ends the job. It won't put the destination back the way it was. Open Migration Logs and look at Failed. In this example, a review has no matching product. Write down the source number.

Find the product on the old site and compare it with the new catalogue. Correct the cause before you try another run on a fresh copy.

**3:34 · Check the results**

Let's spot check the Stovetop Kettle. Find it in Products. Compare its name, pictures, price, stock and categories. Open the shop as a customer. For a product with variations, pick a size and a grind.

Check that the price follows your choice. Next find Maya's order. Compare the date, items, customer and final total. Try a guest order too. Check refunds and invoice numbers against the old records.

For new customer accounts, plan how people will reset their passwords before you invite them back. A digital product needs a working file. Test it from the buyer's account.

For a subscription, check the next payment date and which service will collect it. Make sure only one system will bill the customer. For software, compare the licence key, end date and activations.

If the counts disagree, stop and resolve the differences. Rollback can remove imported records. It isn't a full restore. Practise restoring your backup. When you plan the final move, allow for orders placed since the rehearsal.

Agree a cut off time, and compare the totals again.

**5:07 · Recap and practice**

You now have four checks for the move. Use separate copies. Review what belongs together. Read the failed records. And try the new shop as one of your customers. Try a small rehearsal.

Pick two products, a customer order and a guest order. Write down what you expect before the move. Then open those same records on the test site and compare them. Once you know your shop is ready, how do you keep an eye on it when you're away?

In the next extra lesson we'll link a phone.

</details>
