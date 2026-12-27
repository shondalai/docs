---
title: "5. Shipping and tax"
sidebar_label: "5. Shipping and tax"
description: "Compare the same basket in Galway and Berlin. See where every cent of the total comes from."
hide_table_of_contents: true
---

Compare the same basket in Galway and Berlin. See where every cent of the total comes from.

<VideoPlayer id="EC05" />

## Practise on a test site

Download the <a href="/files/easycommerce/EC05-practice.zip" download>practice pack (ZIP)</a>. Compare the Galway and Berlin totals with the worksheet. Which charges account for the €6.92 difference? The rates in this shop are examples.

## Guides for this lesson

- [Set up delivery zones](../configuration/shipping-settings.md)
- [Set manual delivery rates](../shipping-plugins/manual-shipping.md)
- [Configure tax](../configuration/tax-settings.md)
- [Compare shipping plugins](../shipping-plugins/index.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Shipping and tax**

Arjun lives in Berlin. He wants a coffee stand and a mug. What will he pay after delivery and tax? We'll build the example in a practice shop. The rates here are sample figures.

Use the rates that apply to your own business.

This is episode five of the EasyCommerce course. Your products are ready. Now the shop has to know where you deliver, what that costs, and which tax belongs to which country.

We start with delivery, then we add tax.

**0:37 · Create a shipping zone**

Look at a new shop without delivery settings. The shopper has typed a complete address. But the shop finds no delivery method, so the order stops here. A product that goes by post needs a delivery zone first.

Start with the product. Open its Shipping tab and type the weight. Weigh the product with its box, because that is what you send. Length, width and height matter only when a carrier works out the price.

Some products are never sent, such as our online course. There you tick Virtual. The weight and the size disappear, and the checkout asks for no delivery method. A product of the type Digital needs no tick.

It is never sent. The units come from Settings, Products, Measurements. Choose them before you fill in products. The shop does not convert numbers that are already saved.

Now make the zone. A zone is a place with its own delivery prices. Go to Shipping, then Zones, and click Add Zone. Name it Ireland. On the page Locations, choose the country Ireland and click the plus button.

A place counts only after you click plus. On the page Methods you add the prices. Flat rate is one fixed price for the whole order. Type the title first, because the shopper reads it and you cannot change it later.

Click plus, and set the cost to six euros. Add a second method: Free shipping. The minimum order amount is already fifty. Now click Save Zone, because nothing is stored before that.

Below fifty euros the shopper sees only the paid method. From fifty euros both stand in the list, and the shopper chooses.

Germany works the same way: a zone, the country, and a flat rate of nine euros. The shop reads your zones from top to bottom and takes the first one that fits. You cannot move zones later.

So make the smallest area first, and a zone for everywhere else last. A place can also be a state or a postcode, and a postcode can end with a star. Be careful: a postcode is not tied to a country.

The same pattern would also match an address abroad.

**3:05 · Set delivery rates**

One fixed price is not always fair. A single spoon and ten bags of coffee do not cost the same to send. So a zone can also look at the order value, the number of items or the weight.

Table rate is a list of steps. Choose Order Price, then add one row for each step. Up to thirty euros delivery costs eight. From thirty to sixty it costs five. From sixty it costs three.

An empty maximum means no limit. Start each row where the last one ends, so no gap is left. The same table can count something else. Choose Weight, and your rows are kilograms.

Choose Item Count, and your rows are pieces.

Weight based needs no rows. You type a base cost and a cost per kilogram. Here that is five euros plus two euros for each kilogram. Our cart weighs one point two five kilograms.

So delivery costs seven euros and fifty cents. This works only when your products have a weight. Some customers like to come to your door. Add Local pickup and put your address into the title, because there is no other place for it.

The cost can stay at zero, or you type a small fee. Then save the zone. Check it as a shopper. The cart holds the stand and the mug, for fifty-two euros. The table gives five euros.

The weight gives seven fifty. Pickup is free.

Five choices are too many. Every method has its own switch. Turn off what you only wanted to try, and save. We keep standard delivery and free delivery.

**4:59 · Configure tax**

Tax needs four small pieces. A class tells which kind of product it is. A zone tells in which countries you charge tax. A rate joins both with a percentage. And each product gets its class.

Ask your tax adviser which rates you need. Go to Settings, then Tax. Look at the options first. Enable Taxes is on. Prices Include Tax is the most important choice. Leave it off when you type prices without tax, as we do here.

Turn it on when your prices already contain the tax. Delivery prices follow the same choice. Two more fields matter. Tax is worked out for the address where you deliver. You can choose the billing address or your own shop address instead.

And you decide whether prices are shown with or without tax.

Click Classes, type Standard and click Add. If you sell books or food with a lower tax, make a second class for them. Next, Zones. Type Ireland and click Add Zone. A zone without a country does nothing, so open the line, choose Ireland and click plus.

The country is saved at once. Do the same for Germany. One zone may hold several countries, but put each country into one zone only. Now the rate. Click Rates, then Add Rate.

Choose Ireland and the class Standard. Type twenty-three, and VAT as the tax name. Shoppers read this name in the cart and on the invoice. Apply to shipping is on at the start.

Then the delivery price is taxed too. We turn it off for this example. Ask your adviser what is right for you.

Add a second rate for Germany: nineteen percent, with the name MwSt. Now each customer pays only the rate of their own country. The last piece is on the product. Open the tab Pricing and choose Standard as the Tax Class.

A product without a class is sold without tax, so do this for each one. A product with variations has the same field, and it counts for all its variations.

**7:26 · Check the totals**

Never trust settings that you have not tested. Put a stand and a mug into the cart. That is fifty-two euros. First, an address in Ireland. Choose free delivery. Twenty-three percent of fifty-two is eleven ninety-six.

The total is sixty-three ninety-six, exactly as expected. The payment part is still empty. That is the next episode. Now Germany. Click Back and type Arjun's address in Berlin.

Delivery changes to nine euros, and the tax row now says MwSt. Nineteen percent of fifty-two is nine eighty-eight. The nine euros for delivery are not taxed, because we turned that off.

The total is seventy eighty-eight. The third address is in the United States. We have no zone for it. The checkout says that no delivery method is available, and the order cannot go on.

That is what you want when you do not deliver there.

Many shops show prices with the tax inside. For that, change three options on the tax page. Turn on Prices Include Tax, and show prices including tax in the shop and in the cart.

Save. The same order in Ireland now costs fifty-two euros. A small row says Includes VAT, nine euros seventy-two. We switch it back for this course. One more rule for later.

A coupon comes off first, and the tax is worked out on the rest. Ten percent off fifty-two euros leaves forty-six eighty. The tax is then ten seventy-six. You make coupons in episode eight.

**9:07 · Add carrier quotes**

A shipping plugin can give prices to a zone. Four come with EasyCommerce: Manual Shipping, DHL Express, FedEx and UPS. We begin with Manual Shipping, because it needs no account.

Switch it on and click Configure. Give the first price a name, a cost and a delivery time. Then open Express Shipping, tick it, and do the same. The delivery time is only a text for the shopper.

Click Save. The plugin alone changes nothing. It has to be in a zone. Open the zone Germany, page Methods. Your plugin now stands at the end of the list. Choose it, click plus and save the zone.

Back in the checkout with the Berlin address, the shopper sees both prices of the plugin, with the delivery time below. One method in the zone can bring several lines.

A carrier such as DHL works the same way, but it needs your account. Its window has the account data, your sender address, the services you want to offer, and a standard parcel size.

The country code starts with U S, so change it to your own. Never show your keys to anybody. Then add DHL to a zone in the same way. Keep one rule in mind. If the carrier does not answer, or answers in another currency than your shop, its price is left out.

The other methods stay. So always keep one method of your own in the zone.

**10:51 · Recap and practice**

You made a zone for each country and gave it delivery methods. You added a tax class, a tax zone and a rate, and you put the class on the product. Then you checked the totals with real addresses.

Now it is your turn. Make one zone for your country with two methods. Add your tax rate. Then type your own address into the checkout and compare the total with your calculator.

Your shop knows what an order costs. In the next episode you take the money: with bank transfer, PayPal, Stripe and Square.

</details>
