---
title: "2. Your first products"
sidebar_label: "2. Your first products"
description: "List a kettle at Fernhollow Coffee, set a sale price and see how a paid order changes stock."
hide_table_of_contents: true
---

List a kettle at Fernhollow Coffee, set a sale price and see how a paid order changes stock.

<VideoPlayer id="EC02" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC02-practice.zip" download>practice pack (ZIP)</a>. Open **Start here.txt** in the extracted folder. Add the kettle and mug photos, set the sale price to €39 and check stock after a test order.

## Guides for this lesson

- [Manage products and variations](../backend-guide/products.md)
- [Set up inventory and product display](../configuration/product-settings.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Your first products**

Would you pay forty-eight euros for this kettle? What if it cost thirty-nine? Before you decide, look at that slim spout. A picture of the kettle pouring tells you why it matters.

Welcome to episode two of EasyCommerce for Joomla. Our shop is Fernhollow Coffee. You'll take this kettle from a blank form to a product a customer can buy. Then we'll count mugs, organise the coffee, and find a single item in a busy shop.

**0:37 · Create and publish a product**

Open Products and click Add Product. On General, type Stovetop Kettle in Name. Watch the Slug fill in below. That's the last part of the web address. Leave Type on Simple.

There's only one version of this kettle. In Short Description, give shoppers one reason to look closer. A slim spout gives you a slow, steady pour. That sentence fits on the shop card.

Use Description for the next question a customer might ask. How much water does it hold? One litre, enough for two large cups. Now open Pricing. Enter forty-eight under Regular Price.

Check this before you publish. A price of zero shows up as free.

What happens if you miss a required field? Here, the name is empty. Click Save Draft, and the red message tells you what to fix. Put the name back. Click Save Draft again.

A draft stays private while you work. After that first save, watch Auto-save. It stores your edits three seconds after you stop typing. A draft stays a draft. But if the product is already published, customers can see the change after those three seconds.

I'll switch it off so we can check each edit first. Ready to go live? Click Save & Publish. Now use Preview to open the product page in a new tab. A draft has no public page to preview.

Here's the shopper's view. Choose a quantity. Add to Cart leaves you free to keep shopping. Buy Now takes you straight to checkout. Our kettle still needs a picture. First, we'll give it a sale price.

**2:24 · Set a sale price**

Here's the trick to showing a discount. On Pricing, leave Regular Price at forty-eight. Type thirty-nine into Sale Price, then click Save & Publish. Look at the card in the shop.

The old price is crossed out beside the new one. To see how much you save, click the name of the kettle. Open the kettle. The shopper saves nine euros. That's eighteen point seven five percent of forty-eight.

The badge rounds it to nineteen percent off. Back on Pricing, find Cost Price. Fernhollow pays twenty-two euros for each kettle. That figure stays private. Your profit reports use it, so enter it when you add the product.

What if a customer wants to pay in pounds? Under Select currency, choose British pounds. Click Add currency price. Enter a fixed price of forty-two pounds. There's no automatic conversion.

For checkout in pounds, every item in the cart needs a price in pounds. You also need a payment method that accepts them. To end the sale, clear Sale Price and save. Leave the box empty.

The kettle goes back to forty-eight euros. There's no end date, so you choose when to do this. For our shop, put thirty-nine back and save again.

**3:55 · Add product photos**

Pick three views that answer different questions. What does the kettle look like? How does the handle fit? How does it pour? Give each file a clear name. The small pictures use that name as alternative text.

For your own photos, aim for squares about twelve hundred pixels wide. Open Media on the kettle. Drag the three pictures into the upload area. Check the row of pictures below.

The first one becomes the primary image on the shop card. Save the product now. Prefer the pouring shot? Move the pointer over it and click Primary. Save the product again.

Here's the sequence we used. Upload, save, choose, save. Now check the picture on your shop card.

Refresh the product page. The primary photo now fills the large square. Click a small picture to see another angle. A customer can inspect the kettle without leaving the page.

You can use the same picture again. Click Browse Media and look for its thumbnail. This library shows the files you uploaded yourself. Choose the picture you want to reuse.

There's an important difference between Remove and Delete. Remove takes a picture off one product. The file stays in the library. Delete in the library erases the file for good.

You get no warning if another product uses it. Check first, or you'll leave a broken picture.

**5:30 · Track stock**

We have five stoneware mugs. Open the mug and choose Inventory. The SKU is your own code for this product. Tick Track inventory for this product. Enter five in Stock Quantity.

Leave Stock Status on In Stock, and save. Our shop card now shows five in stock. Compare that with the enamel camping mug. It's sold out. A customer can't add it to the cart.

When should you order more? Open Settings, then Products, and find Inventory. Change Low Stock Threshold from two to five. Save Changes. That number applies across the shop.

A paid order that leaves one to five mugs triggers a low stock email. Zero is already sold out.

Imagine Maya orders one mug by bank transfer. While her payment is pending, the stock count stays at five. Once the money arrives, open her order. Click the three dots and choose Mark as Paid.

Now subtract one. Four mugs remain. Payment is the moment the count changes. Could another shopper buy that last mug while Maya pays? A cart alone holds nothing. A placed order holds the item for her.

For online payment, the hold lasts thirty minutes. For bank transfer or cash on delivery, it can last up to thirty-one days. When a delivery arrives, enter the new quantity.

Check Stock Status as well. If the product sold out, set it back to In Stock. To take orders beyond the quantity you have, tick Accept orders above available stock. Want to limit each order to one?

On Advanced, tick Sold Individually. We'll leave it off for the mugs.

**7:22 · Organise categories**

Think of categories as shelves. Open Categories to see the tree on the left. Select Coffee. On the right, you'll find its description and products. Three coffees come from a single region each.

Give them their own shelf. Click New category. Name it Single Origin. Choose Coffee as the parent. Add one plain sentence for shoppers to read, then save the category. To move a shelf, turn on Reorder.

Drag a category above or below another one. Drop it in the middle to make it a subcategory. Each move saves immediately. Click Reorder again when you're done.

Now open Ethiopia Sidama. Select Taxonomy on the right. Click Add Category and choose Single Origin. You can remove Coffee here, because Single Origin already belongs to it.

For a tag, type filter coffee and press Enter. Save, then assign the other two coffees. Check Single Origin in the shop. Here's your sentence, a search box, and all three coffees.

Open Coffee and you'll find them here too. A parent category includes products from its subcategories. For a direct link in your Joomla menu, choose Category View.

**8:51 · Manage the product list**

With thirty products, scrolling takes time. On Products, choose Bundle to see only bundles. Go back to All. Search for mug. The search checks product names and SKU codes.

Click Clear all to bring everything back. Use Low stock to plan your next order. This filter leaves out sold out items. Clear the filter and choose Cups and Mugs under Category.

Click Price to sort that list. The default order puts the best sellers from the last thirty days first. Open the three dots on a product row. Choose Unpublish to take it off the shelf and keep its details.

You can publish it again later. Mark as featured adds a badge to the product page.

Suppose we want the same mug in blue. Open the mug's menu and choose Duplicate. The copy starts as a draft with no SKU. Give it a new name, Stoneware Mug, Blue. On Inventory, enter a new code for the blue mug.

Then save the draft. Select a row and look at the bar below. You can delete several products together. You can't use this bar to publish them or change their prices. Be careful with Delete All.

There's no bin to recover them from. If you've sold the product before, use Unpublish instead. One last check before you publish. Find Visibility under Summary. Public includes lists and search.

Catalog keeps the product in lists only. Search does the reverse. Both still allow a direct link. Hidden blocks even that link. For most products, choose Public.

**10:44 · Recap and practice**

Start with a draft. Check your regular price before you add a sale. Save your uploads before you choose a primary picture. For stock, remember Maya's mug. The order holds it, and payment changes the count.

Categories help customers find it again. Now try it on a test shop. Create one product with three pictures. Put it on sale. Track two pieces in stock. Then open the shop as a visitor.

Can you see the saving and the stock count? One kettle has one price. But our coffee comes in three sizes and two grinds. In episode three, you'll give each version its own price and stock, and help shoppers find the right bag.

</details>
