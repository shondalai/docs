---
title: "10. Digital products and licences"
sidebar_label: "10. Digital products and licences"
description: "Sell the Brew Guide, check what the buyer receives and explore software licences."
hide_table_of_contents: true
---

Sell the Brew Guide, check what the buyer receives and explore software licences.

<VideoPlayer id="EC10" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC10-practice.zip" download>practice pack (ZIP)</a>. Use the sample Brew Guide PDF to create a download. Check access as the buyer before and after a test refund.

## Guides for this lesson

- [Set up downloads and licensing](../downloads-plugin/index.md)
- [Check customer access to downloads](../downloads-plugin/customer-portal.md)
- [Manage licence keys and activations](../downloads-plugin/license-management.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Digital products and licences**

A PDF that took you a week should not be free for everybody who guesses its address. Today you sell a file that only the buyer can load.

Your shop already sells goods and plans. Now come files. First a coffee guide as a PDF, then software with licence keys. If you never sell software, the first three chapters are enough for you.

**0:33 · Sell a file**

File sales need a plugin. It came with EasyCommerce, but it is off. In Joomla, open System, then Plugins. Search for Downloads Manager and switch it on. Then load EasyCommerce again.

The menu now has a new entry: Licenses. Open Settings, then Downloads and Licensing. The prefix is the start of every licence key. Type the name of your shop. The field Maximum Activations on this page has no effect.

You set that number on each product later. Now the product. Open Brew Guide and set the Type to Digital. A digital product needs no delivery, and it can give files to the buyer.

Click Save Draft.

What about a printed book that also has a PDF? Keep its normal type, open the tab Advanced and tick Downloadable. That works for simple, variable, grouped and bundle products.

A subscription gives files only with a licence. That is chapter four.

**1:50 · Manage versions**

First, where do the files live? In the settings, look at Local Download Path. It names a folder of your website. Copy the PDF into this folder, with FTP or the file manager of your host.

EasyCommerce has no upload button for it. Now read the line below the path. Green means that nobody can open these files by their address. Red means that everybody can. This happens with the web server nginx.

The red box then shows a rule. Copy it and send it to your host. Back to Brew Guide. Open the tab Downloads and Licensing. A package is one thing the buyer can load. Edit the first one: type a name and choose Downloadable file.

Save the package.

Then click Add Version. The number is one point zero point zero. Watch the next field: it starts with Amazon S3. Change it to Local File System. As the file path, type the name of the file.

Save the version. And now save the product too, or your work is lost. Do not trust, test. Open a private window and type the address of your website, the folder and the file name.

You should see an error, not the PDF. If the PDF opens, stop selling and fix the folder first.

**3:22 · Test the download**

Arjun buys the guide. There is no delivery to choose, because it is a file. He pays twelve euros plus tax. As soon as the order is paid, the file is ready. He gets the email Download Ready with the name of the file and a link to his account.

Check that this email is switched on. Open Settings, then Emails, and look for Download Ready. After an update from an older shop, it is off. In his account he opens My Downloads.

There is the Brew Guide. He clicks Download, and the browser saves the PDF. If you add a new version, he finds it in the same place.

The shop checks each download again. The buyer must be signed in, and the order must be paid. Be careful with refunds. For a file without a licence, even a small partial refund closes the download.

A guest must first open an account and connect the order.

**4:30 · Issue licence keys**

Roast Log is software. Here each buyer should get a key. Open the product, then Downloads and Licensing, and switch on Enable Licensing. License Duration can stay empty: for a subscription, the licence ends with the paid period and moves on with each renewal.

The two plans differ in the number of websites. Under Variation Activation Limits, type one for the small plan and five for the large one. Then save the product. Only new orders get a key.

Arjun has bought the small plan. The key was made when the order was paid. It is not in an email. He finds it in his account under My Licenses, copies it, and sees which websites use it.

You see all keys under Licenses. Search a customer, or use the tabs for active, expiring and expired keys. Suspended and revoked keys are only in the tab All. The button Issue license makes no key.

It opens your orders. Click the row. Here you copy the key, change its end date or its limit, and see the websites. Arjun moved to a new website? Deactivate the old one, and the place is free again.

Revoke License blocks the key. You can undo it: edit the licence and set the status to Active.

**6:07 · Manage activations**

A licence follows the money. If you refund the whole order, the licence is revoked. After a partial refund it stays active. When a subscription renews, the licence gets a new end date.

When the subscription ends, the licence is suspended. A pause is special. The key works until the paid period is over. But the file leaves My Downloads at once. When the customer resumes the subscription, the licence is active and the download is back.

Good to know when a customer calls you. With a plan change, the customer keeps the same key and gets the new limit. Going down can be refused. Somebody uses three websites and wants the plan for one?

The shop says no, until two websites are free again.

Who loaded what? Open Reports, then Downloads and Licensing. The Activity Log lists each download with date, customer and file. The same list for one person is on the page of that customer.

Do you sell a Joomla extension? Then the sites of your customers can ask your shop for updates. They get the newest version that you marked as stable, and the download needs a valid key.

Your extension must contain the update address of your shop. Give this part to your developer, and test it on a second site first.

**7:40 · Recap and practice**

Your file has a safe folder, a version and a buyer who finds it in the account. Your software has a key, a limit and a licence that follows the subscription. Remember the test in the private window.

Try it yourself in test mode. Sell a PDF for a small price and load it as the signed-in buyer. Then refund the whole order and try the download again. It should be gone. In the next episode you read your numbers: what sells, what you earn, and what the bookkeeper needs.

</details>
