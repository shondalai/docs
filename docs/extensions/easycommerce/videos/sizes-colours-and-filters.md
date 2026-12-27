---
title: "3. Sizes, colours and filters"
sidebar_label: "3. Sizes, colours and filters"
description: "Turn one coffee into six options. Set a price and stock for each one, then find it through a filter."
hide_table_of_contents: true
---

Turn one coffee into six options. Set a price and stock for each one, then find it through a filter.

<VideoPlayer id="EC03" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC03-practice.zip" download>practice pack (ZIP)</a>. Use the House Beans photo and worksheet to create six variations. Choose a grind in the shop, then clear the filter and count the options again.

## Guides for this lesson

- [Manage products and variations](../backend-guide/products.md)
- [Set up inventory and product display](../configuration/product-settings.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Sizes, colours and filters**

One coffee, three bag sizes, two grinds. That makes six versions, each with its own price and stock. Your shopper clicks twice and sees what it costs.

Until now, each of your products came in one version. Now you add sizes and grinds. Then you set up filters and copy your products to a second shop.

**0:32 · Create attributes**

House Beans is still a draft with one price. You want to sell it in three sizes and two grinds. Open it and change the type from Simple to Variable. An option is called an attribute here.

Size is an attribute, and two hundred and fifty grams is one of its values. Set up the attributes first. Open the tab Attributes. EasyCommerce already has an attribute called size, but without values.

Type size into the name box, and pick it from the list that opens. Now give it values. Type two hundred and fifty grams and press Enter. Add the other two sizes in the same way.

Your shopper will read these words on the buttons.

Grind does not exist yet, so you create it. Empty the name box and type Grind. Add the values Whole beans and Filter. Then click Add Attribute. Tick Used for variations for Grind.

Check that it's selected for size as well. Stick to attributes used for variations on this product. An extra choice with no matching version can leave the customer unable to buy.

Save the product. One warning. An attribute belongs to the whole shop. When you change its two check boxes here, they change for every product that uses it.

**2:01 · Generate variations**

You do not have to build the versions by hand. Open the tab Variations and click Generate from Attributes. Three sizes times two grinds makes six. Generate the combinations once.

Before you click again, count the rows. You want six different combinations. If you see a duplicate, check both rows before removing one. Each new version starts with price zero and stock zero.

Open the first one and fill it in. It needs its own SKU, the regular price, and the cost price, which is what you pay. Then the stock and the weight for the delivery. Now do the same for the other five.

We leave the last one without stock, so you can see a sold out version. Never leave a price at zero, or that version is free.

With Add Variation you add one by hand. The two small icons copy a version or delete it. A copy has no SKU, so type a new one. Delete does not ask you first. Is one version on sale?

Type the lower price into Sale Price. To end the sale, empty the box and save. Click Save & Publish, and then Preview. The page shows a range of prices, until the shopper has chosen a size and a grind.

Click five hundred grams and Whole beans, and the price is seventeen euros. Now try one kilogram and Filter. It has no stock, so nobody can order it. The large picture stays the same for every version.

A picture of its own shows only in the cart and in the order review. Its address goes into Image URL.

**3:50 · Set up filters**

With thirty products, nobody wants to scroll. Filters narrow the list. You find them in the settings, in the group Store. The switch at the top is on. Six filters are there from the start.

Tags shows only an empty heading in the shop at the moment, so switch it off. Now add your own attributes. Click Add Attribute Filter, choose size, and click Add. Do the same for Roast, which our other coffees have.

The name size starts with a small letter. Open its row and type Size into the field Custom Label. This is the heading that your shoppers read. The order here is the order in the shop.

Drag Roast and Size up, below Price. Then click Save Changes.

Look at the result in the shop. Roast offers light, medium and dark, and each value shows how many products it has.

**4:52 · Shop by filter**

Now be your own shopper. Type mug into the search box and press Enter. The search looks at the name, the SKU and the short description. Clear the search and click the category Coffee.

You see six coffees. Three of them are in Single Origin, which lies inside Coffee. Under Roast, tick Medium. Two coffees are left. Tick Light as well, and there are three.

Two values of one filter mean one or the other. Two different filters mean both. Type eleven into Max and press Enter. Only the decaf is left. For a product with versions, the lowest price counts.

All chosen filters stand above the list. Click the X on Light, and it is gone. For price and rating, that X does nothing yet. Use Clear price filter, or Clear all.

Stars show products from this rating up. In Stock Only leaves out what is sold out. On Sale shows your offers. And you can sort the list, for example by price. The address of the page has kept your filter.

Copy it into a menu item, a banner or an email. Whoever opens it sees your three offers.

**6:24 · Pair and bundle products**

Somebody looks at your oak stand. They also need a dripper and papers. Open the Pour Over Stand and go to the tab Linked. An up-sell is something to buy instead. Here it is the starter set.

A cross-sell is something to buy in addition, like the dripper and the papers. Search for each one and click it. In the shop, all three stand under You May Also Like. We prepared this page with a section called Related Products.

In the next episode you add it yourself. The starter set is a bundle, one product that contains several others. One by one, the parts cost sixty-seven euros. The set costs sixty-two.

You choose the parts here too.

The shop page does not list the parts, so name them in your description. The stock of the parts does not go down either. So the set needs its own stock number. There is also the type Grouped.

The shop page does not show its products yet. So wait with this type and use Related Products.

**7:38 · Move and index products**

You want the same products in another shop. Go to Products and click Export. The file holds all products, or only those that you ticked. The file is made for moving and saving products, not for a spreadsheet.

Pictures that you uploaded in the editor are not inside. On the second site, click Import and choose the file. Then read the result: created, updated and skipped. If something went wrong, it also says how many failed.

Take care in a shop that already has products. With the same SKU or alias, your product is overwritten without a question. Make a backup first. The search of your Joomla site does not know your products yet.

Open the plugins and look for easycommerce. Switch on the plugin called Finder, EasyCommerce.

Then open Smart Search and click Index. Now search your site for hazelnut. House Beans is found, because this search also reads the descriptions. The index does not notice when you change a product in EasyCommerce.

Run it again after changes.

**8:57 · Recap and practice**

You can now sell one product in several versions, each with its own price and stock. Your shoppers can filter, and you can move products to another shop. Now it is your turn.

Turn one product into a variable one with two options. Generate the versions once, then filter by one of them in the shop. In the next episode you design the page around the product, with ready sections for pictures, facts and answers.

See you there.

</details>
