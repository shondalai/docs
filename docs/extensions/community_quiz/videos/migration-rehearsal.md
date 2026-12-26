---
title: "47. Rehearse a legacy migration"
sidebar_label: "47. Rehearse a legacy migration"
description: "Rehearse a migration on a restored copy and verify media, learning paths and one result."
hide_table_of_contents: true
---

Rehearse a migration on a restored copy and verify media, learning paths and one result.

<VideoPlayer id="CQ47" />

## Guides for this lesson

- [Installing and Configuring Community Quiz](../installing-and-configuring-community-quiz.md)
- [Integrating & Extending Community Quiz](../extending-community-quiz-using-plugin-events.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · What can a count miss?**

Suppose all sixty questions arrive, but the correct answer changes on just one. Would a record count catch it? Here’s the Migration screen with sample counts for three built-in sources. Your scan depends on the tables actually present.

**0:17 · Read the import order**

Choose Community Quiz version seven. Read from the top. Certificate templates and question banks come before questions. Quizzes and courses come before attempts and reviews. Pick one question with a known answer and record the original marks before you begin.

**0:34 · Listen to imported audio**

For A R I Quiz, the plan includes categories and completed attempts. If audio repair is available, preview the proposed replacements for already imported questions. On a restored copy, review each selection and compare playback with the original before accepting a change.

**0:53 · Find the learning paths**

Switch to Joomla Quiz Deluxe. Notice the question pool banks and the final learning paths phase. Choose an example with a known sequence. Check that a learner can still follow the intended path and open the correct quiz.

**1:08 · Rehearse on a restored copy**

Restore a current database and media backup to an isolated site. Only then confirm the backup. Keep the page open while batches run. Stop between batches if needed, inspect warnings and download the log. Check mapped records when resuming.

**1:24 · Prove one result**

Your challenge is to follow that original question into a fresh attempt. Compare the correct answer, score, media, category and access. If it awards a certificate, verify that too. Finally, practise restoring the original copy. Can you account for every difference?

</details>
