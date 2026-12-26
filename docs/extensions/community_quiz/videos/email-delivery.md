---
title: "30. Follow one email all the way to delivery"
sidebar_label: "30. Follow one email all the way to delivery"
description: "Follow a result message from its event and template through the queue to delivery."
hide_table_of_contents: true
---

Follow a result message from its event and template through the queue to delivery.

<VideoPlayer id="CQ30" />

## Guides for this lesson

- [Customizing Email Notifications](../customizing-emails-sent-from-community-quiz.md)
- [Installing and Configuring Community Quiz](../installing-and-configuring-community-quiz.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · The preview looks right. Did it arrive?**

This preview says the learner’s result is ready. Has an email actually arrived? Start with a local mail catcher and a fictional registered learner. We will follow one result from the template to the conditions that determine delivery.

**0:14 · Choose the result event**

Choose the Results group, then Result available. Check that it is enabled. The subject here includes the exam name. Choose a placeholder from the list, try it in the subject or body, and compare the HTML and plain text versions.

**0:29 · Recognise the sender**

Open Header, footer and sender. Set a recognisable sender name and a reply address for your test. Check the logo and colour. Save your template override and reopen the preview. On a disposable copy, reset it and compare the original wording.

**0:46 · Separate administrator copies**

The administrator result notification has its own recipients. It is off here. You can choose passed, failed or all attempts. Use only your local test addresses. The general administrator alert address above serves a different purpose.

**1:01 · Follow the learner result**

Use a graded attempt with a numeric result from your registered learner. A preview does not qualify. The recipient must match the learner account. A future release can delay the message, and a missing queue can prevent it from being sent.

**1:14 · Find the first missing step**

Search the local mail catcher for the expected recipient and exam title. Compare the result link with the practice attempt. If you find only a queue entry, check the release time and queue processing. A queued message alone cannot confirm arrival.

**1:29 · Check the bell separately**

The learner bell uses a separate feed. Try a recently released, manually graded result while signed in. Check the notification without assuming that every automatic result email has a matching bell entry. Can you prove each outcome independently?

</details>
