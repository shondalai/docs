---
title: "25. Run the right background job"
sidebar_label: "25. Run the right background job"
description: "Identify the worker responsible for a queued invitation. Trace one message from a scheduled task to its delivery result."
hide_table_of_contents: true
---

Why is a message queued when the task says success? Identify the worker responsible for a queued invitation. Trace one message from a scheduled task to its delivery result.

Keep outgoing mail in a private test inbox.

<VideoPlayer id="SC25" />

## Practise on a test site

Map the jobs involved in a weekly summary. Record the task type, run time, work count and final outcome in a test inbox.

Download the <a href="/files/sociable/SC25-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Modules and Plugins](../sociable-modules-and-plugins.md)
- [Notification Settings](../getting-started-guide-for-sociable.md#notification-settings)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · The missing invitation**

Joomla says the task ran successfully. Ravi's invitation is still sitting in the queue. What would you check first? Look for the task type, even if someone gave the job a friendly title. A report scan can finish perfectly without touching a single email. Work on an isolated copy with mail captured locally.

Check that every queued item belongs to your experiment. Use a test address and a recognisable subject.

**00:38 · Find the worker**

In Joomla, open Scheduled Tasks. Look across the row for status, task type, last run and next run. Write down the run time before starting. Find Shondalai, Process Email Queue. That's the shared worker. The installer can create a missing job on a one minute schedule. Check the existing job before adding another.

An earlier schedule may have been preserved. The cleanup routine removes old queue entries, so leave it alone.

**01:19 · Two different plugins**

Open Joomla Plugins. Compare the Sociable task plugin with the shared Shondalai email queue plugin. Check their individual states. Our practice installation had the Sociable task plugin switched off. The shared mail job was listed. Seeing one tells us little about the other. On your test site, enable the required plugin before checking available tasks.

Compare the choices under New with the rows already scheduled. These lists serve different purposes.

**01:58 · Sort the four AI jobs**

Content screening reviews posts and comments awaiting a verdict. Report triage examines pending reports. Its recommendation still needs a human decision. What you missed prepares eligible members' summaries. The matching index refreshes information for member and group suggestions. Choose the job that owns the missing result. Zero requests the default. This version can impose a smaller limit.

It's not a pause button. For a connected test, check the account and credit budget first.

**02:37 · Try a quiet run**

In Sociable Settings, open the AI section. Keep the feature off for this exercise. Check that the screening routine is available in your practice scheduler. Run only that screening test job with screening disabled. Read the task log. This routine can report success after recording that nothing was done.

For an authorised connected run, compare screened, held and skipped items. Check the backlog too. A fresh timestamp tells you when the routine ran.

**03:15 · Follow one message**

Back in our mail test, queue an invitation to the local inbox. Check that it's waiting. A template test sends directly and bypasses this queue. If the invitation is still due, choose Run Task on Process Email Queue. Review the batch result, including sent, failed and cancelled counts.

Check for retries. Compare the queue before and after. Open the captured inbox and match the subject and recipient. Stop if the worker already handled it on schedule.

**03:53 · A weekly catch-up**

For a weekly club summary, sketch two jobs. Which one identifies eligible readers and prepares the digest? Which one processes queued mail? Check the digest's period, candidate and skip counts first. Then check a queued message and the captured inbox. Keep the practice run offline unless authorised. Write down the task type, run time, work count and final result.

Mark the first missing observation. That's where to resume your investigation.

</details>
