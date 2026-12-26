---
title: "16. Place a survey module in a Joomla article"
sidebar_label: "16. Place a survey module in a Joomla article"
description: "Place a Survey Form module in a restricted article and trace the article, module and survey IDs."
hide_table_of_contents: true
---

Place a Survey Form module in a restricted article and trace the article, module and survey IDs.

<VideoPlayer id="CS16" />

## Guides for this lesson

- [Display Surveys in Joomla Articles](../display-surveys-in-joomla-articles.md)
- [Community Surveys User Guide](../community-surveys-end-user-documentation.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can a public survey sit inside a restricted article?

**0:07 · Remember the direct survey**

Here’s the public Harbour Night survey on its own page. Remember the first question about attendance. We’ll look for that same question inside a restricted Joomla article.

**0:19 · Create a separate module**

Open Content, then Site Modules. These four installed survey modules have no position here. Choose New to create a separate instance for our workshop article.

**0:32 · Choose Survey Form**

Type survey to narrow the choices. Aggregate Report displays results, Categories groups surveys and Surveys lists them. Choose Survey Form to let visitors answer one survey.

**0:48 · Connect the existing survey**

Give this module the name Harbour workshop feedback. Enter five in Survey ID to reference the existing public survey. Leave the private share key blank.

**1:00 · Hide the module heading**

Hide the Joomla module title. Now open Position, type the unique name harbour-lab-16 and press Enter. We want to avoid a common template position like the sidebar.

**1:16 · Restrict the module**

The module is published in our custom position. Set Access to Special for this exercise. That limits who can see this placement while leaving survey five unchanged.

**1:25 · Read the menu assignment**

Menu Assignment says On all pages. That makes this module eligible across routes where it’s requested. Our template doesn’t ordinarily display the custom position. Open Advanced.

**1:38 · Keep caching off**

Check that Caching reads No caching. Private survey access can depend on a visitor’s session, so keep the form module’s default here. Return to Module.

**1:49 · Avoid a second title**

Display survey title controls an additional heading in the module. Switch it off because our form already carries its own title. Choose Save and Close.

**2:00 · Note the module ID**

Find the tick beside Harbour workshop feedback. This module is number one hundred and fourteen on our site. The survey inside it is still number five.

**2:11 · Create the article**

Open Content and then Articles. Choose New to give our workshop notes their own page.

**2:19 · Match the audience**

Name the article and set its access to Special as well. Keep Featured off. Write an invitation, put the cursor on a new line and open CMS Content.

**2:32 · Insert a module**

Select Module in Joomla’s editor menu. This route uses Joomla’s module loader, so the next choice is the module we just saved.

**2:42 · Pick the published row**

Look for Harbour workshop feedback with the tick and our custom position. Choose its title. The older Survey Form entry higher up is a different module.

**2:54 · Check the inserted reference**

Joomla inserted a loadmoduleid tag with one hundred and fourteen. That number identifies the module. Leave the braces intact and choose Save and Close.

**3:08 · Verify the third number**

The article is published with Special access and has its own ID, one. Let’s visit its address as a guest first, then as our signed-in trainer.

**3:20 · Read the refusal**

The guest receives a permission message before the article opens. This is the article’s access check. The public survey still has its own direct page.

**3:31 · Open the authorised page**

After signing in with the right access, we can see Harbour workshop notes, the invitation and the Harbour Night survey together. Scroll down to check the form itself.

**3:43 · Confirm the same form**

There’s the attendance question from the direct page. The article loads the module and the module points to the survey. Check each layer separately if a placement goes missing.

**3:53 · Quick check**

Which number belongs in Joomla’s loadmoduleid tag?

**4:02 · Check your reasoning**

The module ID. The article references a module, and its Survey ID field points to the existing survey.

</details>
