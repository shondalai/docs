---
title: "15. Build the Joomla menu and the member workspace"
sidebar_label: "15. Build the Joomla menu and the member workspace"
description: "Create a hidden Joomla menu item for My account and test the workspace as a guest, an author and a moderator."
hide_table_of_contents: true
---

Create a hidden Joomla menu item for My account and test the workspace as a guest, an author and a moderator.

<VideoPlayer id="CS15" />

## Guides for this lesson

- [Community Surveys User Guide](../community-surveys-end-user-documentation.md)
- [Installing & Configuring Community Surveys](../installing-and-configuring-community-surveys.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

How do members manage a survey without administrator access?

**0:07 · Create a practice menu**

Open Menus, then Manage. Choose New so our member workspace stays separate from the site’s Main Menu.

**0:15 · Name the menu**

Enter Harbour Night members and a unique name without spaces. Save and close this new menu.

**0:22 · Leave it unlinked**

The new menu has no linked module. Open its Menu Items icon and leave Main Menu untouched.

**0:30 · Start a menu item**

Check the selected menu above the empty list. Choose New inside Harbour Night members.

**0:36 · Name the destination**

My workshop surveys will be our page title. Select a menu item type to tell Joomla what to open.

**0:44 · Find Community Surveys**

Expand Community Surveys in the picker. It offers different pages for visitors and for authors.

**0:50 · Choose between directories**

All categories lists categories. Browse surveys lists surveys and accepts a category filter. Let’s inspect Browse without saving it.

**1:02 · Check the category scope**

The category field shows Root here. A specific category can narrow browsing to its branch. Reopen Select.

**1:10 · Compare a direct link**

Single survey has a required survey field. Choose Select survey and search for Menu lab.

**1:17 · Confirm the selection**

Here is the selected Harbour Night survey. This would take visitors to one questionnaire. Reopen the type picker.

**1:24 · Separate visitors and authors**

Single category focuses on one category. The thank-you page follows participation. Survey form opens the builder. Choose that option next.

**1:35 · Inspect the builder route**

The link now ends in form. An authorised author can start building here. We want a list of existing surveys instead.

**1:43 · Choose My account**

Return to Community Surveys and pick My account. The signed-in member determines which controls are available.

**1:51 · Verify the account link**

The link now targets account. No survey picker is required. Confirm the separate menu on the right, then open Link Type.

**2:01 · Hide the navigation link**

Scroll down and switch Display in Menu to No. This hides a navigation entry. Access needs its own setting.

**2:10 · Restrict the item**

Return to Details and choose Registered under Access. Keep the item published and the default page unchanged. Save and close.

**2:20 · Check the saved row**

The row says Hidden, My account and Registered. Open the saved menu route in a signed-out browser to test the restriction.

**2:28 · Test as a guest**

Joomla asks us to log in first. The public Main Menu still shows only Home.

**2:34 · Verify the return page**

After signing in, My workshop surveys appears in the breadcrumb. The trainer has broad access, including the Responses tab.

**2:43 · Find the workshop**

Search for Menu lab. The trainer sees Edit and Delete. Other members can have much narrower access.

**2:51 · Compare an author**

Here is Mira’s account in a separate session. She can create surveys and edit her own Author lab.

**2:58 · Compare a moderator**

Earlier, Dev saw his Menu lab as Draft. His role permits changing its publication state, without giving him the builder.

**3:06 · Check the saved state**

Dev chose Live and reloaded the page. The new status persisted. There is still no Edit button.

**3:14 · Return as a visitor**

A signed-out visitor can now find Menu lab in Browse. The Begin button opens the questionnaire.

**3:21 · Test the summary boundary**

Open the thank-you route directly without submitting. The visitor sees a participation check and an invitation to take the survey.

**3:31 · Check report access separately**

The same guest gets an unavailable message on the consolidated results route. Verify sharing and results permissions separately from survey visibility.

**3:44 · Quick check**

Which menu item opens a member’s survey list?

**3:52 · Check your reasoning**

My account. My account lists accessible surveys while Survey form opens the builder for authorised users.

</details>
