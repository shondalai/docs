---
title: "3. Give an author the right amount of access"
sidebar_label: "3. Give an author the right amount of access"
description: "Give an author permission to publish her own draft and compare what she can do with a colleague’s survey."
hide_table_of_contents: true
---

Give an author permission to publish her own draft and compare what she can do with a colleague’s survey.

<VideoPlayer id="CS03" />

## Guides for this lesson

- [Installing & Configuring Community Surveys](../installing-and-configuring-community-surveys.md)
- [Frequently Asked Questions](../community-surveys-faqs.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

She can edit. Why can’t she publish?

**0:07 · Meet the survey owner**

Mira has a draft called Harbour Night, Author lab. From the site’s My account page she can choose Edit. A second survey belongs to Dev. His draft doesn’t appear here, even though both authors use the same site.

**0:27 · Look beside Preview**

Mira can reach her questions. Look at the top right, beside Preview. There’s no Publish button. Before changing her group, decide whether she should publish every survey or just the surveys she owns.

**0:42 · Try a colleague’s draft**

I opened Dev’s builder address in Mira’s session. The page stayed on Loading builder. The training server refused the survey request with a 403. The loading message alone wouldn’t have told us why.

**0:56 · Open component permissions**

Back as the administrator, open Community Surveys settings and choose Permissions. Confirm the component name at the top. We’ll use two teaching groups under Registered, called Workshop authors and Workshop moderators.

**1:11 · Read the calculated result**

Select Workshop authors. Read across the Create and Edit Own rows. Each has a green Allowed result. Compare Edit. Its inherited value gives Mira no general editing permission here.

**1:25 · Find the narrowest grant**

Edit State and Change State Own both show Not Allowed. We’re changing only the second row. That lets us test publication of an existing survey that belongs to Mira. Leave Edit State alone.

**1:40 · Check Change State Own**

Choose Allowed and wait for the calculated setting to turn green. The general row above it is still red. A grant at the component level applies to this whole group, so check who else belongs to it.

**1:53 · Sign back in as Mira**

In a fresh session, open the same survey again. Now Publish appears beside Preview. We’re using the same owner and record. The changed group permission is what we came back to test.

**2:05 · Publish this draft**

Click Publish. The control now offers Unpublish. Keep going for one more check. The editor shows the immediate result, but we also want to see what a new page reads from the server.

**2:20 · Verify it after a reload**

Open My account again. Author lab is Live. It’s still Mira’s only row. Publishing our own work hasn’t given us the other author’s draft.

**2:32 · Separate reporting from publishing**

In the administrator permissions table, find View Results and Export Data. Both still show Not Allowed for this group. A request for a response file needs its own review. Don’t grant data access just to fix a missing Publish button.

**2:49 · Quick check**

Which grant let Mira publish her existing draft?

**2:57 · Check your reasoning**

Change State Own. Edit Own lets Mira revise her questions. Change State Own gave her the publishing action on her own draft.

</details>
