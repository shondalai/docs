---
title: "22. Trace activity, points and rewards"
sidebar_label: "22. Trace activity, points and rewards"
description: "Trace a member action through separate activity, points and badge settings."
hide_table_of_contents: true
---

Trace a member action through separate activity, points and badge settings.

<VideoPlayer id="CF22" />

<img src="/img/cjforum/videos/CF22.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can you trace one reward to the right person?

1. Record the starting history
2. Perform one eligible action
3. Inspect the recipient’s history

Document the observed change or the first unresolved dependency. Check a reversal independently when available.

Download the <a href="/files/cjforum/CF22-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 21. Make ranks meaningful](./make-ranks-meaningful.md)
- [CjForum for Joomla · 51. Audit optional integrations](./audit-optional-integrations.md)
- [Points System SDK Quick Start](../sdk-points-quick-start.md)
- [Activity Stream SDK Quick Start](../sdk-stream-quick-start.md)
- [Setting up user points for various activities](../setting-up-user-points-for-various-activities.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**One like, three questions**

Arun likes Mira's answer. Does that mean Mira just earned a point? Before celebrating, let's find out what the forum actually recorded. On Mira's profile, look at Total Contributions.

A contribution count can rise without telling us whether any reward reached the right person. Now open Points in Mira's account. Our practice history is empty. That's a useful starting point for a controlled test.

Likes has its own place in this menu. Keep an eye on which account you're looking at.

**Choose the provider**

As administrator, open Settings, User Profiles, then Integrations. First, note the selected Points Component. Now read the Activity Stream Component. A public activity and a private points entry can travel through different services.

The Badge Component has its own choice as well. Don't assume that changing the points provider changes all three.

**Follow the event**

In Joomla, check that the CjForum Topics plugin is enabled. For a topic like, inspect the matching points option, then check the selected provider and the rule. With native points, the rule must exist and be published.

Check who the rule actually rewards. Is it the person clicking or the person who wrote the post?

**Check the ledger**

Have the second account perform one action on your test site. Reload the expected recipient's history and compare it with your starting point. If you're using Rewardify, inspect the configured trigger separately.

Where the interface offers an undo, try it once. Only report a reversal if you can see one.

**Your turn**

Choose one event. Record the actor, the recipient and the change. If nothing moved, identify the first missing link in the chain.

</details>
