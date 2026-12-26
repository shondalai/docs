---
title: "46. Run and verify scheduled work"
sidebar_label: "46. Run and verify scheduled work"
description: "Check the task log for expired attempts and verify that a queued message arrived."
hide_table_of_contents: true
---

Check the task log for expired attempts and verify that a queued message arrived.

<VideoPlayer id="CQ46" />

## Guides for this lesson

- [Integrating & Extending Community Quiz](../extending-community-quiz-using-plugin-events.md)
- [Customizing Email Notifications](../customizing-emails-sent-from-community-quiz.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Who closes the attempt?**

There are five minutes on the clock. Asha closes her browser without submitting. Who can finish that attempt now? In a practice site, record the start time and the learner’s current status before you leave the quiz.

**0:16 · Find the expiry task**

Check that the Community Quiz task plugin is enabled and an expiry task is scheduled in Joomla. The default grace period is sixty seconds. The batch starts at two hundred attempts. The actual run time depends on your scheduler.

**0:31 · Read the run log**

After the deadline and grace period, look for the next worker run. It checks eligible attempts again before submitting them. Compare the finalised and failed counts with the test learner’s actual record. A closed browser alone tells you very little.

**0:48 · Keep retention separate**

These retention windows belong to a different job. Normal cleanup checks whether a day has passed since the last claim. Leave Force off when inspecting a live system. Use a restored test copy to compare counts before and after cleanup.

**1:05 · Did the message arrive?**

Now follow a test email. The shared queue processor defaults to fifty messages per batch. A separate cleanup job defaults to thirty days. Compare the processor log with a test inbox. Can you show both the job running and the message arriving?

</details>
