---
title: "22. Award a badge you can explain"
sidebar_label: "22. Award a badge you can explain"
description: "Design a Walk Host badge. Compare a manual award with an automatic threshold and inspect a member who falls just short."
hide_table_of_contents: true
---

Can a member just below the threshold earn this badge? Design a Walk Host badge. Compare a manual award with an automatic threshold and inspect a member who falls just short.

<VideoPlayer id="SC22" />

## Practise on a test site

Award a practice steward badge. Plan an automatic version using points and followers, then record which action triggers a check.

Download the <a href="/files/sociable/SC22-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Setting Up the Badge System](../setting-up-the-badge-system-for-sociable.md)
- [Setting Up the Points System](../setting-up-the-points-system-for-sociable.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · A point short**

Ravi ends Sunday with ninety nine points. Meera has a hundred. Should they both have the Century Club badge? The supplied Century Club definition says at least a hundred points. We're going to test the boundary, including the person who should miss out. First, give a volunteer a badge by hand.

Then we'll test an automatic milestone. Those two routes answer different questions.

**00:34 · A badge for helping**

In Settings, open Gamification and check Enable Badges. Keep points enabled too, for the milestone test. Use practice accounts and local mail capture. Read Badge Tiers from left to right. The badge form uses that order. A higher tier describes a level, without setting a points threshold. If you've renamed a tier, remember its position.

Later, compare the saved badge with the member's own tier display. They can draw on different labels.

**01:19 · Design Walk Host**

In Badges and Points, choose Create Badge. Name it Walk Host. Describe the job, choose a colour and icon, and select a tier. Leave the points reward at zero for this test. Clear Auto-award and keep the badge active. Save and check the entry in the list. Explore Assignment Rules separately.

Try Total Points with a greater than or equal condition. Compare the operators offered for a different field.

**01:56 · Give it, then take it back**

Under Gamification, find your volunteer. Choose Manage, then Badges. Under Award New Badge, select Walk Host and enter a reason. Choose Award Badge and refresh the account. Ask the volunteer to look under My Earnings. Compare the name, tier and badge count. Back under Earned Badges, hover over the award to find Revoke badge.

Remove only your practice award. Reload and check the count again.

**02:34 · Test the century**

Now find the published Century Club rule on your test copy. If it's missing, pause here. A supplied definition can be absent from the active list. Prepare two members without this badge. Start Ravi at ninety eight points and Meera at ninety nine. Record their actual balances immediately before testing.

Give each the same eligible action, worth one point. Try an approved group join under a verified one point rule. Check the transaction before checking badges.

**03:13 · Check the near miss**

Reopen My Earnings separately for each member. At ninety nine, expect no Century Club. At a hundred, expect one. Record any difference. Why test both? The badge trigger looks for conditions under a different field name from the one used during rule synchronisation. A saved condition can be missed.

Look at All Earned Badges as well as the total. The badge award itself doesn't deposit bonus points. Check points history before promising a bonus.

**03:50 · A new assignment**

Create a manual badge for an exhibition steward. Give it to one practice member and keep a second member as a control. Sketch an automatic version requiring both points and followers. With an AND condition, both checks must pass. With OR, one could suffice. Record the intended rule, the action that triggers it and the actual awards.

Include a person who met only one condition. That's the revealing case.

</details>
