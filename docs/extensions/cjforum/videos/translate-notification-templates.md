---
title: "47. Translate notification templates"
sidebar_label: "47. Translate notification templates"
description: "Review a French Topic Reply template and protect the variables that populate each email."
hide_table_of_contents: true
---

Review a French Topic Reply template and protect the variables that populate each email.

<VideoPlayer id="CF47" />

<img src="/img/cjforum/videos/CF47.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Will the translated link still work?

1. Match subject variables
2. Check the reply URL token
3. Test delivery separately

A reviewed language proposal with field-by-field token checks and a separate delivery test.

Download the <a href="/files/cjforum/CF47-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 28. Design a notification email](./design-a-notification-email.md)
- [CjForum for Joomla · 38. Schedule maintenance and email](./schedule-maintenance-and-email.md)
- [Tags which can be used in CjForum email templates](../tags-which-can-be-used-in-cjforum-email-templates.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**One message in French**

A French speaking rider gets a beautiful notification. There’s just one problem. The link to the reply is gone. Let’s prevent that before we save a translation.

**Declare a target**

Under A I, enable Email template translation. Enter the language tags you want to offer. Our practice site uses the French tag for France. Open Email Templates and find Topic Reply.

This is the notification for subscribers when somebody answers the topic. Use the translation action on that row. Make a copy of your original subject and body first so you can compare them with the proposal.

**Translate a copy**

Check the target language in the dialogue. We’re using French. If your target is missing, revisit the saved language list. Choose Translate when you’re ready to use credits. Wait for a proposal before deciding whether to save.

Our preview now has a French subject. Does it describe a reply to a topic? Ask somebody fluent to review the wording as well.

**Protect the placeholders**

Look inside the H T M L. Words around the braces have changed. Recipient name and actor name still have their original spelling. Here are three actual tokens in our translated body.

One addresses the reader. Another names the topic. The last one supplies the link to the reply. Compare the subject and body separately. Moving a variable between them can break validation even when the overall count looks right.

Only save the language variant after review. We’re stopping at the preview with the original intact.

**Verify delivery separately**

For delivery, use a test subscriber with the matching language. Capture the message in a safe test mailbox and follow the resolved link to the correct reply.

**Your turn**

Choose a notification and inventory its variables. Can you account for each one in the same field before and after translation?

</details>
