---
title: "21. Explain every point on a balance"
sidebar_label: "21. Explain every point on a balance"
description: "Read a points statement and compare two similar actions. Trace the award to a rule and document any manual adjustment."
hide_table_of_contents: true
---

Why did two similar actions earn different amounts? Read a points statement and compare two similar actions. Trace the award to a rule and document any manual adjustment.

<VideoPlayer id="SC21" />

## Practise on a test site

Try the same comment rule on two posts. Check the statement for the award and the date before comparing leaderboard positions.

Download the <a href="/files/sociable/SC21-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Setting Up the Points System](../setting-up-the-points-system-for-sociable.md)
- [Gamification](../overview.md#gamification)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · The two group puzzle**

Meera joins two photography groups. Each successful join is worth three points in our experiment. Why might she finish with only three extra points? Draw three columns. Put the action on the left, the actual change in the middle and the new balance on the right. Choose two public practice groups with open membership.

Use a member who owns neither group and has earned no join points today.

**00:31 · Read a real statement**

Open My Earnings and choose View points history. On this sample statement, read the signup row first. Its closing balance is ten. The next row records a daily login. Now the balance reads eleven. Despite the minus sign beside the amount here, the balance increased by one. Earned on this page covers the transactions loaded here.

Record Current Balance for your own experiment. Check for other activity during the test.

**01:06 · Two rules for one action**

In the administrator, inspect Activity Rules. Look at an event name, source and status. This side describes events for the activity stream. Look for Joined Group on your installation. An approved join can publish an activity and request points separately. Check the feed for the group name. Switch to Point Rules under Badges and Points.

Find Join Group. The package supplies a definition, but an installation may have fewer active rules.

**01:46 · Set the experiment**

On a disposable copy, edit the matching active rule. Set Points to three and Daily Limit to five. Save, reopen and check both values. In Settings, under Gamification, confirm Enable Points. The account needs a Sociable profile. If a rule is missing, investigate before trying a sync. The editor also offers Total Limit and Cooldown.

This award path checks the daily points ceiling. Test those other controls independently.

**02:22 · Where are the missing points?**

Join the first group as Meera and confirm membership. Suppose she started with eleven points. Three more should put her at fourteen. Now join the second group. Her daily allowance has two points left. Will she get two, three or nothing? The next full award would make six.

That exceeds five, so this rule skips the award. Compare both transaction histories and feed entries.

**02:55 · Adjust with a reason**

For an authorised manual award, open Gamification. Find the practice member, choose Manage and open Points. Check the Custom Points rule is published. Enter two points and give a reason, such as leading a walk. Choose Apply. Reload the history and record this as a separate adjustment. If you use Rewardify, check its event separately.

Sociable can announce an action to that integration even when local points are switched off.

**03:31 · Try a different rule**

Repeat with Post Comment on two different test posts. Set two points per comment and a daily ceiling of three. Predict the second award. Under those conditions, expect one full award for this rule. Look for other changes before explaining the final balance. Restore the original values. If you compare leaderboard positions, check the underlying dates.

Selecting This Week alone doesn't establish a weekly total in this version.

</details>
