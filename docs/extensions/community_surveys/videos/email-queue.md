---
title: "23. Trace a queued email"
sidebar_label: "23. Trace a queued email"
description: "Read the scheduler history, batch size and cleanup interval to see what a successful queue run proves."
hide_table_of_contents: true
---

Read the scheduler history, batch size and cleanup interval to see what a successful queue run proves.

<VideoPlayer id="CS23" />

## Guides for this lesson

- [Email Templates](../email-templates.md)
- [Settings Reference](../settings-reference.md)
- [Frequently Asked Questions](../community-surveys-faqs.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Does “sent” mean the email arrived?

**0:07 · Locate the processor**

A queued invitation can count as sent as soon as the mail service accepts it. To investigate what happens next, open Joomla’s System dashboard and choose Scheduled Tasks under Manage.

**0:21 · Identify the right job**

Find Shondalai Process Email Queue. It shares this screen with unrelated housekeeping tasks. Look for an enabled status and compare Last Run Date with Next Run Date.

**0:34 · Read the schedule**

Search for Shondalai. The two times here are a minute apart. That tells us the schedule, but says nothing about a particular invitation. Open Execution History without running the task.

**0:46 · Follow an execution**

A history row records a task run. Read across the first row for duration, last exit code and next execution. Even a successful run might have found no mail waiting.

**1:00 · Narrow the evidence**

Filter Options reveals two choices. Start with Task Type so a failure from some other Joomla task won’t distract us. Choose the Shondalai mail processor.

**1:12 · Separate jobs from messages**

The green badges show executed tasks. Their execution counts are counts of runs. A single run can process several messages, and an individual message can still need a retry.

**1:25 · Check failed runs**

Selecting Failed returns no matching results in this history. An invitation can also be cancelled during delivery checks, for example if its key has expired. A clean task history cannot prove receipt.

**1:40 · Compare task types**

Clear the filters, return to Scheduled Tasks and choose New. Search for Shondalai. Cleanup and processing are separate routines. We’ll inspect the blank forms without creating any tasks.

**1:55 · Check the batch limit**

The processor form starts with a batch size of fifty. That limits the emails considered in one run. This is a new task form, so cancel rather than adding a second processor.

**2:08 · Inspect cleanup separately**

The cleanup form measures days to keep, with thirty shown here. It removes old queue history for sent, failed and cancelled items. It won’t retry a pending message. Cancel this form too.

**2:21 · Find the Surveys plugin**

In System, open Plugins and search for survey. Task, Community Surveys is disabled here. Click the plugin name, leaving its status icon untouched.

**2:33 · Identify its responsibilities**

The description names integration retries, file cleanup, retention and optional screening. Those jobs are separate from email processing. Close the plugin without saving.

**2:48 · Verify the shared plugin**

Search for Email Queue. The shared plugin is enabled here. We verified the scheduler and its history. Confirming receipt would still require the actual message in an authorised test mailbox.

**3:03 · Quick check**

What does a green execution badge confirm?

**3:10 · Check your reasoning**

The task ran. A successful processor run can handle many messages or find none waiting.

</details>
