---
title: "51. Audit optional integrations"
sidebar_label: "51. Audit optional integrations"
description: "Trace one real forum action to a visible result, then identify which additional claims need a provider test."
hide_table_of_contents: true
---

Trace one real forum action to a visible result, then identify which additional claims need a provider test.

<VideoPlayer id="CF51" />

<img src="/img/cjforum/videos/CF51.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can you document a member action through to a provider’s result?

1. Capture the starting state
2. Perform one club action
3. Verify recipient and result

Distinguish a demonstrated forum action, a provider-dependent award and an API method with no demonstrated control.

Download the <a href="/files/cjforum/CF51-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 22. Trace activity, points and rewards](./trace-activity-points-and-rewards.md)
- [CjForum for Joomla · 27. Handle member status and privacy](./handle-member-status-and-privacy.md)
- [CjForum SDK Overview](../sdk-overview.md)
- [Activity Stream SDK Quick Start](../sdk-stream-quick-start.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**What does the badge prove?**

Mira picks Arun’s answer. A green badge appears. Can we tell the club that Arun earned points? Watch Mira move the best answer to the reply with the meeting time and the orange flag.

There’s the new marker. A guest can find this answer too. We have evidence for the forum action. The reply controller announces removal of the old selection and the new selection separately. That distinction matters for rewards.

**Check the consumer**

Look for Rewards, CjForum in Plugins. Our adapter is disabled. With Rewardify configured, test a rule for the reply author, Arun. Record both balances before the action. Check the ledger entries afterwards, including what happened to the earlier award.

We haven’t demonstrated a payment here.

**Inspect independent choices**

In Settings, open User Profiles and choose Integrations. Start with Profile System. Follow an author’s profile link and check the avatar source separately. Points Component uses CjForum on this site.

A provider listed in the menu still needs an installation check. Badge Component says None. That helps explain why the best answer label alone can’t establish a badge award. For Activity Stream, look for a real entry after an action.

A method for liking activity in the code doesn’t prove a visitor has a button.

**Check the boundaries**

The authentication plugin also checks a Joomla password. Verify any separate sign in provider before advertising it. The mobile app has its own connector. Treat pairing and a working action as separate tests.

**Your turn**

Pick one integration. Show the member action and its result. What can you prove today, what needs another extension, and what exists only in code?

</details>
