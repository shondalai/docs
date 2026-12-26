---
title: "45. Handle files and retention responsibly"
sidebar_label: "45. Handle files and retention responsibly"
description: "Test who can open an uploaded answer and what remains after a removal request."
hide_table_of_contents: true
---

Test who can open an uploaded answer and what remains after a removal request.

<VideoPlayer id="CQ45" />

## Guides for this lesson

- [Integrating & Extending Community Quiz](../extending-community-quiz-using-plugin-events.md)
- [Installing and Configuring Community Quiz](../installing-and-configuring-community-quiz.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Who can reopen an answer?**

Asha uploads a practice document. Can another learner open her answer? Start under Storage. This example uses local disk with a twenty-five megabyte limit. Note the provider and base path. Keep credentials and private links out of the recording.

**0:17 · Check the question too**

For a file question, choose a harmless document that matches its allowed extensions. The server checks the active attempt, question and file before storing an answer. Test an allowed document and an excluded format on a practice copy.

**0:35 · Try two test accounts**

A local download link is tied to the viewer and is issued for fifteen minutes. Check that the learner can review their own sample and an unrelated account cannot reuse the same local link. Amazon S three uses temporary links and needs a separate test.

**0:53 · Read the three clocks**

Under Privacy and data, read each row. Here attempts have three years, audit logs seven years and tracked proctoring media ninety days. Leave these settings alone on a live site. Saving privacy values can trigger immediate cleanup.

**1:11 · Compare two removal paths**

On a disposable copy, review a Joomla Privacy export for a test learner. A privacy removal clears credential holder fields and revokes the credential. Deleting a Joomla user follows separate plugin choices, which default to keeping credentials.

**1:28 · Check what remains**

Your challenge is to account for one test file after cleanup. Verify the database record and the stored file separately. Removal can be queued for another try. If you also tested lesson notes, remember to inspect that browser’s local storage.

</details>
