---
title: "41. Reward progress without exposing names"
sidebar_label: "41. Reward progress without exposing names"
description: "Test when a leaderboard appears and check how names, points and rewards are handled."
hide_table_of_contents: true
---

Test when a leaderboard appears and check how names, points and rewards are handled.

<VideoPlayer id="CQ41" />

## Guides for this lesson

- [Modules](../community-quiz-modules.md)
- [Integrating & Extending Community Quiz](../extending-community-quiz-using-plugin-events.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Two results, no rankings**

Two volunteers have a result, yet nobody appears on the leaderboard. Before you start investigating marks, read the message on the page. How many people does this board need before it will show a ranking?

**0:14 · Check names and numbers**

Open Leaderboards in Settings. This site needs three participants and shows first names with initials. For our next example, choose Anonymous on a test copy. A single name can still be recognisable when you use initials.

**0:29 · Add the third learner**

With three eligible learners, the podium appears. Asha sees her own name. The other learners have anonymous labels, without profile links. Switch to another test account and check the same board from that person’s point of view.

**0:44 · Keep the comparison fair**

Compare the last seven days, the last thirty days and all time. Try a single quiz from your completed assessments. The overall board adds scaled scores, while a quiz uses percentages. Equal values share a rank. Check that with two matching scores.

**1:02 · Where did the reward go?**

A leaderboard score and a community reward are separate results. With a connected test adapter, compare the submission event with the pass event, then inspect the receiving account. A preview is a poor test because Rewardify skips preview attempts.

**1:18 · Test the reverse journey**

Try a test redemption for a course and verify the learner’s grant and seat. Then compare a group rule for passing a quiz with one for revoked access. Sign in again after each event. Which group memberships actually changed?

</details>
