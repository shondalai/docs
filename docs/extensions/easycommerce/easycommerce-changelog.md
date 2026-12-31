---
sidebar_position: 100
---

# EasyCommerce Changelog

All notable changes to EasyCommerce will be documented in this file.

## [1.7.2] - 2026-12-31

### 🚀 Added
- Add commands to check and publish a missing downloads entry
- Remind customers a second time shortly before a renewal

### 🐛 Fixed
- Keep trying when PayPal or Stripe does not confirm a cancellation
- Show five renewal notes as sentences and not as technical names

## [1.7.1] - 2026-12-31

### 🚀 Added
- Email the shop when PayPal or Stripe takes a payment that belongs to no subscription
- Tell customers before a subscription renews, after each payment and when access ends
- Ship the extra payment gateways in the package for manual installation
- Load the dashboard and the shop from one shared Vite server during development
- Simplify subscription statuses and let admins choose when cancellations take effect

### 🐛 Fixed
- Keep automatic renewal off for customers who turned it off in WooCommerce
- Keep every order and its invoice when several orders arrive at the same moment

## [1.7.0] - 2026-12-26

### ⚠️ Read this before you update
- Free trials, sign-up fees, the length of a subscription and Sold Individually had no effect until now. They work since this version. Running shops keep charging what they charge today: the update switches stored values off once and the product form shows them as "Not in use". Open the product and click "Use these values" when you want them.
- Enter these values again, because older versions never stored or never used them: Authorized Emails of a coupon, Cost per kg of a weight based method, and the cost of Local Pickup.
- Orders with bank transfer, check or cash on delivery now hold their stock and coupons for up to 31 days until they are paid or cancelled. It was 30 minutes before.
- The switches Enable Checkout, Bank Transfer, Check and Cash on Delivery work now. The update sets them to what your shop offered before.
- Automatic invoice mails, the Download Ready mail and Meaning-based Search never worked. They are ready now, and the update leaves them off. Switch them on when you want them.
- The scheduled tasks of the shop are switched off after an installation. Renewal orders for offline payment methods need the task "EasyCommerce: Reconcile overdue subscriptions". Publish it under System > Scheduled Tasks.
- The sender from Settings > General is used for shop mails only when you switch on "Use this sender for the mails of the shop".
- Download files are no longer open to the public. On nginx add this rule: `location ^~ /media/easycommerce/downloads/ { deny all; }`
- Stripe: add the events `payment_intent.amount_capturable_updated`, `payment_intent.canceled` and `setup_intent.succeeded` to your webhook endpoint.
- PayPal: add the event `PAYMENT.AUTHORIZATION.VOIDED` to your webhook.
- The options of the tax screen work since this version. The update sets them to what your shop did before, and it switches Compound and Apply to Shipping off for the rates you have. A country no longer pays the rates of another country in the same zone. A total can differ by one cent, and in countries with state taxes the customer has to choose a state.
- Digital products: the update feed now offers the versions you added in the product. Check that the newest stable version is the one your customers should get.
- Orders placed without signing in no longer go to an account by themselves when the email is the same, because Joomla does not check a changed account email. Customers add them on My Account > Orders with a code sent to their mailbox. Orders that are in an account today stay there.

### 🚀 Added
- Links to the EasyCommerce mobile app for Android and iOS on the dashboard
- A screen to add shipments and tracking numbers to an order
- Capture and release of authorized Stripe and PayPal payments in the order view
- Choice of the carrier in a shipping zone, so DHL, FedEx, UPS and Manual Shipping give prices
- Purchase price field for products and variations, used by the profit reports
- Sign-up fees, free trials and a fixed number of payments for subscriptions
- Renewal orders for subscriptions paid with bank transfer, check or cash on delivery
- Payment link for customers whose renewal has failed
- Link to the subscription recovery screen
- Offline payment methods in Create Order
- Tax Class field for products with variations

### 🐛 Fixed
- Shoppers see the thank you page after paying with Stripe, PayPal and other gateways
- Customers who bought as a guest before can order after they have registered, and these orders show in their account at once
- Guest purchases can be added to an account that already has orders, after a code from the mailbox was entered
- A guest order can no longer end up in the account of somebody else
- Stripe and PayPal payments work on servers whose PHP has no certificate list, which is common on Windows
- The product picture is shown in the cart and the checkout on every address of the shop
- The payment provider gets the real reason when the shop refuses its message, for example a wrong signing secret
- Shoppers no longer read technical errors when a payment provider cannot be reached or refuses a card
- A PayPal payment link still works when it is opened again the next day
- Purchases of a deleted account can be claimed after a new registration with the same email
- Imported WooCommerce orders without an account go to a guest customer and never to an account
- The product page no longer shows invented reviews and sample texts
- Meta title, description and keywords of a product are used on its page
- All fields of a product are kept on the first save, and emptied fields stay empty
- Opening a product no longer saves it by itself, and drafts can be published after an auto-save
- Duplicate opens a copy of the product
- Stock of variations is stored as the form shows it, and a sale price of 0 is charged as free
- Shoppers see why a coupon is refused
- The checkout lists the shipping prices that the order really gets
- Postcodes with a star work in shipping zones
- The tax settings Compound, Apply to Shipping, Postcode, Priority and Prices Include Tax have an effect
- Manual refunds work after a gateway refund has failed, and Authorize.Net refunds are completed
- The cart is emptied after a cash on delivery order
- Customised invoice designs are used for real invoices, and an invoice shows its payment
- The audit log records changes to orders, customers, coupons and settings on all pages
- Order counts of customers are updated by every order
- Subscriptions waiting for their cancellation are ended on servers with MySQL 8
- Links in mails work when the tasks run from the command line
- Renewal reminders are sent once for each payment, and they reach customers without an account
- About 230 messages show their text instead of a technical name, also in the FedEx settings
- The button in the invoice mail opens the order
- Links with filters, the Shop link and a change of category set the filters of the open page
- Refunds made at Stripe are found by the stored invoice on servers with MySQL 8
- The shop page no longer keeps the browser busy after a move back to the shop
- Mails show the currency of the order, and shop notices go to the Admin Email
- Staff with the settings rights can open the settings page
- Payment and shipping plugins that are switched on or off in the settings change at once, also when the Joomla cache is on
- Reports show profit without tax and shipping money, complete exports and correct PDF totals
- The update feed offers versions added in the product
- Subscriptions made by hand use the currency of the shop, and Square subscriptions can be cancelled
- The WooCommerce migration takes over all categories, reviews, images and option values, and uses the table prefix of the form
- Undoing a migration keeps users and products that were there before
- Account pages have addresses that work after a reload and in bookmarks
- Shop pages load faster, because the PDF service is asked only when a PDF is made

## [1.6.0] - 2026-12-15

### 🐛 Fixed
- Hid empty bundle sections from shoppers
- Improved translations, review insights and AI credit formatting
- Removed EasyCommerce extensions and scheduled tasks safely on uninstall
- Preserved store data and custom schedules during reinstallation
- Corrected shipment tracking, delivery notifications and shipping reports
- Improved product filtering, sales sorting and exports
- Made stock availability and backorder rules consistent
- Corrected customer spending, project balances and coupon reports
- Improved order and subscription email accuracy
- Corrected receipts, invoices and packing slips
- Showed accurate payment statuses and refund details in orders
- Prevented duplicate subscription renewals and clarified billing pause status
- Fixed default text flashing for a second on the home page
- Fixed automatic refunds for renewal orders
- Enabled EasyCommerce task plugins automatically during package updates
- Removed language query parameters from storefront URLs on single-language sites

## [1.5.4] - 2026-12-08

### 🚀 Added
- Displayed the actual message from payment processor errors

### 🐛 Fixed
- Resolved failure to initiate refunds with the automatic refund method
- Fixed failed reconciliation of renewal orders for migrated subscriptions
- Made PHP tests order-independent and updated guest purchase and catalog visibility tests
- Clarified license activation results and removed unsupported permission options
- Aligned payment and shipping settings with options that providers support
- Corrected translated labels, item counts and copy confirmations
- Showed actual product prices and billing periods and removed unsupported storefront claims
- Distinguished queued renewal reminders from skipped notifications
- Showed recorded payment dates, refund details and download limits in customer documents
- Reported shipping margins accurately and flagged missing carrier costs
- Showed clear payment and plan-change outcomes so customers know whether to pay again
- Allowed searching orders by profile and billing emails

## [1.5.3] - 2026-11-30

### 🐛 Fixed
- Clarified email notification and refund handling in both order cancellation dialogs
- Aligned subscription status labels, filters and counts across admin and customer accounts
- Showed return policies and invoice terms only when the merchant provides them
- Used the configured shipping rate and removed the hard-coded free-shipping offer
- Corrected the language strings shown on the frontend
- Fixed localization issues and kept customer spending totals accurate after currency changes

## [1.5.2] - 2026-11-29

### 🚀 Added
- Added German language files

### 🐛 Fixed
- Used the store's selected currency throughout the storefront and admin

## [1.5.1] - 2026-11-25

### 🐛 Fixed
- Fixed PayPal subscription coupons so only the first payment is discounted and retries preserve paid access

## [1.5.0] - 2026-11-21

### 🚀 Added
- Added per-currency product prices with store currency and gateway fallback
- Added configurable USD-to-INR Razorpay payments with refunds and fee reporting
- Added country restrictions for payment and shipping methods
- Added language associations for products and categories to link translated pages
- Added translation support with English fallback and Joomla language overrides
- Added Joomla language support for products, categories and storefront navigation
- Added setting to change frontend color theme

### 🐛 Fixed
- Fixed migrated subscriptions not triggering expiry emails
- Fixed imported subscriptions not cancelling after expiry
- Fixed Screenshots & Demos block content tab not showing
- Kept cart contents unchanged when switching languages
- Preserved language across checkout, renewals, emails, invoices and payment returns
- Fixed product hero thumbnails to show every gallery image

## [1.4.0] - 2026-10-27

### 🚀 Added
- Captured gateway fees on Stripe renewals, including delayed fees
- Showed gateway fees and net sales on sales report and sales overview
- Added Bugfix and Security release labels to version settings, shop cards, and My Downloads

### 🐛 Fixed
- Corrected payment gateway fee currency detection and recording
- Safely reconciled overdue subscriptions and validated linked Stripe renewal orders
- Fixed overdue subscription handling
- Fixed AI assistant order date filtering and prevented incorrect payment status claims
- Fixed logout failure on the account page

## [1.3.7] - 2026-10-16

### 🚀 Added
- Allowed customers to download digital products without enabling software licensing
- Claimed purchases made as guest with same email

## [1.3.6] - 2026-10-16

### 🚀 Added
- Used Shondalai email queue service for sending emails

### 🐛 Fixed
- Guest checkout failing

## [1.3.5] - 2026-10-13

### 🚀 Added
- Added Required and Hidden checkboxes for checkout fields, making hidden fields optional
- Automatically selected the only payment method

### 🐛 Fixed
- Fixed unable to download files when stored in local path
- Fixed coupon limits and expiry dates not saving, and enforced percentage discount caps
- Fixed some coupon settings being cleared after save
- Fixed wrong message shown when backend cannot delete invoiced orders

## [1.3.4] - 2026-10-11

### 🚀 Added
- Enhanced dashboard user experience
- Added logging functionality to licensing plugin with configurable log levels
- Enhanced licensing plugin with API endpoint validation and security headers

### 🐛 Fixed
- Fixed digital products being wrongly identified as variable subscription and blocking checkout
- Hid SKU and stock for digital products
- Showed shop page when no menu configuration was found
- Fixed boot issue when core library is missing
- Closed the recovery channel automatically for recovered subscriptions

## [1.3.3] - 2026-10-05

### 🚀 Added
- Add sortable created date column on admin products listing page
- Adding custom html section support in product layouts
- Improved orders and subscription screens on mobile app
- Allow partial refund on mobile app

### 🐛 Fixed
- Stripe currency handling with UGX and ISK

## [1.3.2] - 2026-09-27

### 🚀 Added
- Add AI credit balances to all component admin dashboards
- Enhanced pagination support on admin dashboard lists

### 🐛 Fixed
- Fix minor security issues in access controls, checkout, AI limits, and payment handling
- Store notice is not displaying
- Adding missing language strings in menu config

## [1.3.1] - 2026-09-20

### 🐛 Fixed
- Empty details sent in renewal failed notification
- Database false positive errors

## [1.3.0] - 2026-09-19

### 🚀 Added
- Subscription updates and downgrades
- Add support to void duplicate orders (Stripe only)
- New AI Service - Storefront assistant
- New AI Service - Import clean-up
- New AI Service - Weekly store read-out
- New AI Service - Support reply drafts
- New AI Service - Meaning-based search and similar products
- New AI Service - Review summaries and screening
- New AI Service - Product copy in one click
- Adding AuthorizeNet payment plugin
- Adding Razorpay payment plugin
- Adding eWay payment plugin
- Adding square payment plugin

## [1.2.2] - 2026-09-12

### 🚀 Added
- Add an option to hide search bar on home page
- Enhanced push notifications from EC mobile

### 🐛 Fixed
- Duplicate push notification sent when new subscription order recieved
- Error showing when refreshing cart page

## [1.2.1] - 2026-08-28

### 🚀 Added
- Stripe payment did not activate previously failed order
- Mobile API v2 is added
- Added page-size selector on orders page
- Added production selection modal in single product menu
- Allow bundling child products in variable subscriptions

### 🐛 Fixed
- Migrated orders are not accepting renewals when payment method is changed
- Fixes for auto dark mode rendering
- Related products layout block is not working
- Export products should export only selected products
- Do not show bundle products with visibility not set to public
- Show correct validation message when mixing products in cart
- Product Reviews section in product layout does not show the form
- Fixed issue with subscription renewal URLs not showing form
- Harden security and authorization checks
- Fixed product layout issues

## [1.1.5] - 2026-08-15

### 🚀 Added
- Mobile API v2 is added
- Added page-size selector on orders page
- Added production selection modal in single product menu
- Allow bundling child products in variable subscriptions
- Add full-product portability: lossless export/import bundles
- Add full-product portability: lossless export/import bundles
- re-pointed to the new ids on import.
- Wired through the existing Products list Export/Import buttons via new
- Add multipackage download support

### 🐛 Fixed
- Export products should export only selected products
- Do not show bundle products with visibility not set to public
- Show correct validation message when mixing products in cart
- Product Reviews section in product layout does not show the form
- Fixed issue with subscription renewal URLs not showing form
- Harden security and authorization checks
- Fixed product layout issues
- the target resolves or creates them by natural key, and cross-product
- Shop search icon no longer overlays the template mega menu
- Category page is redirected to the shop page

## [1.1.3] - 2026-07-28

### 🚀 Added
- Added page-size selector to orders page

### 🐛 Fixed
- Displayed correct validation message when mixing products in cart
- Displayed product reviews form in product layout

## [1.1.2] - 2026-07-18

### 🐛 Fixed
- Resolved issue where subscription renewal URLs did not display the form

## [1.1.1] - 2026-07-16

### 🐛 Fixed
- Hardened security and authorization checks

## [1.1.0] - 2026-07-14

### 🚀 Added
- Enabled production selection modal in single product menu
- Allowed bundling child products in variable subscriptions
- Enabled full-product portability for lossless export/import bundles
- Enabled full-product portability for lossless export/import bundles
- Re-pointed to new IDs on import
- Routed Products list Export/Import buttons via new process
- Enabled multipackage download support
- Supported subdirectory Joomla installs
- Enabled demo category featured images
- Made storefront SPA native to the component
- Enabled load to skip checkout view's server-side redirect with `spa_storefront`
- Added named `z-overlay` (10000) for all required surfaces
- Enabled skeleton loader for product page
- Enabled skeleton loader for product grids
- Allowed host chrome to route storefront through SPA
- Added host-navigation contract for chrome outside React tree
- Enabled client-side checkout flow and fixed storefront "Home" breadcrumb
- Enabled clean-URL BrowserRouter storefront SPA with flag
- Enabled add-to-cart/buy-now controls and separate pricing-purchase card
- Supported EasyCommerce Store Manager mobile app

### 🐛 Fixed
- Resolved product layout issues
- Ensured target resolves or creates by natural key and cross-product
- Prevented shop search icon from overlaying template mega menu
- Redirected category page to shop page
- Resolved issue with multi-level nested categories display
- Enabled toggle under Layout and Appearance tab for unresolved cases
- Improved floating cart button contrast in dark mode
- Corrected foreground reading for both light and dark modes
- Ensured modal overlays render above site header
- Made checkout controls follow active template theme
- Resolved token-backed utilities everywhere and retained `!`
- StoreRoot rendered SEF views from resolved storefront
- Routed Shopping / Go Home through storefront resolver in browser
- Corrected storefront "Home" breadcrumb to use shop route as home URL
- StoreRoot resolved active view from history state on client navigation
- Addressed issues from SPA fetch path rendering views
- Removed duplicate pricing block from default product layout
- Returned 404-not-500 for missing items and improved category menu picker
- Prevented Stripe plugin from applying discount on final checkout
- Fixed failing subscription renewal reminder task

## [1.0.9] - 2026-07-07

### 🚀 Added
- Added mobile app pairing card to admin settings
- Displayed one-time token and QR pairing code in admin settings
- Added mobile app companion API with bearer token authentication
- Allowed generating invoice only for paid orders
- Removed Joomla toolbar in admin and moved permissions button to settings page

### 🐛 Fixed
- Fixed issue with page returned from cancelled payment in PayPal

## [1.0.8] - 2026-06-28

### 🚀 Added
- Supported listing of free products
- Supported 1x1, 4x3, 16x9 layouts for product hero image frame
- Enabled export and import of product layouts

### 🐛 Fixed
- Resolved error in product view menu item form
- Stretched wide feature images to fit store product listing thumbnails
- Fixed UI issues in several product layout blocks
- Allowed manual discount application from admin
- Prevented select media modal header from being clipped by Joomla toolbar

## [1.0.7] - 2026-06-27

### 🚀 Added
- Added Rewardify adapter plugin

### 🐛 Fixed
- Handled invoice events from Stripe
- Fixed plugins manifest not showing on account page after payment until refresh
- Recovered payment succeeded event from migrated custom subscription orders

## [1.0.6] - 2026-06-03

### 🚀 Added
- Enhanced AI services using new AI assistant

### 🐛 Fixed
- Language selector styling is distorted in the translation modal
- Stripe payment is not recorded when autorenewed the order
- Downloads shows as expired after a trial subscription is activated manually
- Refunded orders are not consired in the consolidated sales report

## [1.0.5] - 2026-06-01

### 🚀 Added
- Show customer downloads on customer details page
- Add support to attach an order to a subscription
- Show plugin integration title on the header instead of body
- Show production variation on orders/subscriptions
- Add subscription details to activation details modal
- Add global refresh button to refresh admin pages
- Improve new subscription modal UX

### 🐛 Fixed
- Subscription with failed order showing as active
- Subscription paid with paypal is marked as renewal
- Subscription shows pending activation when there exists a previous pending order
- Invalid urls in the order confirmation emails

## [1.0.4] - 2026-05-29

### 🚀 Added
- Automatically create required scheduled tasks when installing first time
- Generate product thumbnails when uploading product image

### 🐛 Fixed
- Support all webhook events from PayPal
- All time filter is applied as YTD filter
- Export report is not creating jobs to download selected report
- Search box on admin toolbar do not show search results
- Subscription pause/cancel toggles not  enforced

## [1.0.3] - 2026-05-27

### 🐛 Fixed
- Downloads page shows empty results

## [1.0.2] - 2026-05-27

### 🚀 Added
- Improve admin user experience
- Use rich text editor for editing product layout blocks

### 🐛 Fixed
- Country dropdown in checkout is not selectable
- Adding missing language strings
- Edit license window do not show when clicking view button
- Do not fail subscription when next subscription id number exists
- Duplicate license key created for new orders using PayPal

## [1.0.1] - 2026-05-24

### 🚀 Added
- Initial release