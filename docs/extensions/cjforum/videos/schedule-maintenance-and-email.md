---
title: "38. Schedule maintenance and email"
sidebar_label: "38. Schedule maintenance and email"
description: "Separate forum maintenance from email processing and verify what a completed task actually changed."
hide_table_of_contents: true
---

Separate forum maintenance from email processing and verify what a completed task actually changed.

<VideoPlayer id="CF38" />

<img src="/img/cjforum/videos/CF38.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can you account for one test message and the records affected by a maintenance run?

1. Isolate the queue and mailbox
2. Record eligible rows and logs
3. Match the received message

Reconcile attempted, sent, retrying and failed records with received messages. Keep disposable cleanup counts separate.

Download the <a href="/files/cjforum/CF38-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 17. Trace a notification](./trace-a-notification.md)
- [CjForum for Joomla · 28. Design a notification email](./design-a-notification-email.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Read beyond the date**

Joomla shows a recent run for the email queue. Does that mean Mira received her ride reminder? Open Scheduled Tasks under System. Find Process Email Queue. Compare the last and next run dates.

Check Execution History for that run. A timestamp alone can’t tell us how many messages went out.

**Separate the workers**

Choose New to inspect the available task types. We’ll leave the shared queue untouched during this walkthrough. Search for Shondalai. Process Email Queue handles pending messages. Other extensions can share this queue, so isolate the entire test site.

Cleanup Email Queue removes old records. It has a different purpose and its own schedule. Open cleanup and choose Manual Execution for rehearsal. Here’s a draft with fourteen days of retention.

Use disposable data and compare eligible rows before saving anything.

**Four forum routines**

Now find Task, CjForum in Plugins. It’s disabled here. Enabling it makes four forum routines available for scheduling on a configured test site. The scan checks content. The digest writes a narrative.

The embedding task indexes topics. Leave these three alone until your A I connection and usage are approved. Imagine a scan reports zero scored and zero failures. Read its readiness message. Screening could simply be off.

For temporary uploads, the cleanup age tops out at one day. Count files deleted, retained and failed. Check the space recovered.

**Prove delivery**

Only run the mail worker against an isolated test mailbox. Compare total, sent, retry and failure counts with the actual message.

**Your turn**

Queue one harmless practice email on a disposable site. Match its subject and recipient in the test mailbox. What evidence would you keep if the worker processed zero?

</details>
