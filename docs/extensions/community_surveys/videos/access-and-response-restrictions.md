---
title: "38. Test a private link before and after submission"
sidebar_label: "38. Test a private link before and after submission"
description: "Open a private link in two browsers and see when a repeated email address can stop a second submission."
hide_table_of_contents: true
---

Open a private link in two browsers and see when a repeated email address can stop a second submission.

<VideoPlayer id="CS38" />

## Guides for this lesson

- [Survey Types Explained](../survey-types-explained.md)
- [Restricting users from taking the survey multiple times](../restricting-users-from-taking-the-survey-multiple-times.md)
- [Frequently Asked Questions](../community-surveys-faqs.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can a working private link still leave someone locked out?

**0:07 · Check the dates**

Our studio check-in says Live. Look just below it. This survey opens in February 2030, years after this rehearsal, and the time is shown in the Joomla site timezone.

**0:22 · Separate the access checks**

Public is selected under Access level. Private survey adds a separate check for the visitor. Unlisted keeps our practice survey out of public listings.

**0:33 · Compare two repeat checks**

By email address and By browser cookie are both checked. The window here is seven days. Think about what each check can know before anyone types an answer.

**0:45 · Use the private link**

In Share, I took the fullscreen link for this private survey. I’ve hidden the addresses and the key. Use a separate test browser and keep this link within your test group.

**0:56 · Read the second line**

The link works, yet the headline says closed. The line underneath says the survey hasn’t opened yet. Changing someone’s account permissions would leave that date in place.

**1:06 · Remove the future start**

I’ll clear Open from on this practice survey and let the change save. I’m leaving the closing date, access level and private setting alone.

**1:16 · Try a plain address**

I opened the survey without the key in a fresh browser. Survey not found is what this visitor sees. The record still exists.

**1:24 · Open the authorised link**

Here’s the private fullscreen link in a clean session. All three questions are on one page. I’ll choose Online and leave the required email empty for now.

**1:36 · Leave before submitting**

The contents list shows one of three answered. Down by the controls, the save confirmation has appeared. I’ll close the tab without submitting.

**1:47 · Inspect the partial**

In Responses, I chose Open day and opened the only row. Its status is Partial. The administrator can already see Online, even though this visitor hasn’t finished.

**1:59 · Resume in the same browser**

I opened the private link in a new tab in that same browser profile. Online is still selected. I’ll enter the fictional address on our practice ticket.

**2:08 · Submit with one blank**

The dots conceal our test address for this recording. Two of three questions have answers. The last one is optional, so let’s try Submit.

**2:21 · Confirm receipt**

The site confirms the response was recorded. We’ve moved from a saved visit to a completed one. What happens if I use the same link again?

**2:34 · Revisit after completion**

This time the browser sees an already answered message before it can display the questions. That same profile could return to unfinished work a moment ago.

**2:44 · Change the browser**

A fresh browser with the private link can start. I chose In person and entered the same test address in capital letters. Now I’ll submit.

**2:55 · Read the duplicate warning**

The warning names the email address. The server compares the first published email question at submission and ignores differences in letter case. The browser check alone couldn’t catch this repeat.

**3:08 · Reconcile the records**

Back in Responses, the status column shows one complete and one partial. The second visit did create a record. Count the completed rows when you report how many submissions got through.

**3:20 · Quick check**

Why did the second browser open the form but fail at Submit?

**3:30 · Check your reasoning**

It had the private link. The email check found an earlier completion. The second profile had no completion cookie, but changing the case of an address did not stop the email match.

</details>
