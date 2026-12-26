---
title: "48. Rehearse a migration"
sidebar_label: "48. Rehearse a migration"
description: "Design a small, reversible migration rehearsal with known source counts, author identities and target IDs."
hide_table_of_contents: true
---

Design a small, reversible migration rehearsal with known source counts, author identities and target IDs.

<VideoPlayer id="CF48" />

<img src="/img/cjforum/videos/CF48.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can you account for one complete sample thread on an isolated clone?

1. Count authors, posts and files
2. Record source and target IDs
3. Open the thread and the file

Keep a source-to-target ledger with author, category, reply and file checks plus an independently tested restore.

Download the <a href="/files/cjforum/CF48-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 49. Check the four migration adapters](./check-the-four-migration-adapters.md)
- [CjForum for Joomla · 50. Rehearse redirects and recovery](./rehearse-redirects-and-recovery.md)
- [Migrating From Kunena](../migrating-from-kunena.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Count before you connect**

A migration shows one topic imported. That sounds perfect. But what if both of Arun’s replies are missing? Use our club thread as a model for your test data. Write down one topic, two replies, two authors and the intended category.

Add one small file you can recognise. Build that sample in a separate source forum. Restore your target backup to another copy first. Prove you can open the site and its files.

**Inspect the wizard**

In the CjForum administrator, open Migration under System. You’ll need administrative permission for this component. Select the matching source. I’ll use N G Forum to show where the connection details go.

We’re stopping before a real connection or import. Check the table prefix against your practice database. Enter credentials privately. The migration session stores configuration, so protect the database and its backups too.

Pause at Create Missing Users. The shared helper checks email first. Try one existing account and one missing author. Confirm the resulting names and groups, and test login separately.

**Plan the first batch**

On your clone, test the connection. Compare the source statistics with the inventory you wrote down. At Select Data, consider dependencies. Check how categories map before importing topics, then verify topic mappings before replies.

Record the new number alongside each original number. Check the actual destination category and open the attachment.

**Keep the evidence**

Migration History is empty here. In your trial, record successful, skipped and failed counts and inspect the logs before resuming. Cancelling work and deleting its history are different actions.

**Your turn**

Prepare one sample thread. Can a teammate identify both authors, find both replies and open the file on a restored clone? Keep every unanswered check on your list.

</details>
