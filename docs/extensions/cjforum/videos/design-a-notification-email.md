---
title: "28. Design a notification email"
sidebar_label: "28. Design a notification email"
description: "Design a recognisable reply message and verify its links and delivery through an isolated mail catcher."
hide_table_of_contents: true
---

Design a recognisable reply message and verify its links and delivery through an isolated mail catcher.

<VideoPlayer id="CF28" />

<img src="/img/cjforum/videos/CF28.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Does the club message take the intended rider to the exact reply?

1. Draft the club header and footer
2. Preview a Topic Reply message
3. Check a captured event email

Use only a test mailbox and isolated mail transport. Confirm actual recipient, subject, heading and destination before recording delivery as successful.

Download the <a href="/files/cjforum/CF28-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 17. Trace a notification](./trace-a-notification.md)
- [CjForum for Joomla · 47. Translate notification templates](./translate-notification-templates.md)
- [Tags which can be used in CjForum email templates](../tags-which-can-be-used-in-cjforum-email-templates.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**A reply lands**

Mira's phone lights up. Arun has answered her question. Can she recognise the club, read the meeting point and get straight back to the reply?

**Give the club a voice**

In Settings, open Email Branding. Try Spoke Club for the header title, then add Notes from the Sunday ride underneath. Choose a brand colour and check the header logo address. Make sure the heading still reads clearly if images are blocked.

In Footer Text, type Ride safely with, then add the site name placeholder shown here. The renderer replaces it with your site name. Save branding on your test copy before checking the result.

The shared base wraps the message body. This build ships nine message files alongside that base.

**Edit one message**

Open Email Templates, search for Topic Reply, check its active status and choose Edit. Keep a copy of the original markup. Click a placeholder to insert it at your cursor. Topic title gives Mira the context she needs.

Keep the reply address in the link destination. The reply sender builds the subject separately, using the actor's name and the topic title.

**Follow the message**

Choose Preview and inspect the sample reply. Read it once at desktop width, then switch to Mobile. Can you spot who replied and what they said? Sample values let you check the design before sending.

Use Send Test Email only with a local mail catcher. That test can send an unsaved draft immediately. Trigger a separate subscribed reply to check queued delivery. Ordinary flags on topics and replies use a separate message helper.

Editing a report template won't cover every alert.

**Your turn**

Capture a reply in your test inbox. Check the recipient, subject and link to the exact reply. Until it arrives, leave delivery unverified.

</details>
