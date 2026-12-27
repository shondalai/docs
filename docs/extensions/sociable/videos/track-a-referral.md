---
title: "20. Trace a referral before awarding it"
sidebar_label: "20. Trace a referral before awarding it"
description: "Follow a referral code from a click to a pending record and the two members’ balances. Identify the action that earns the award."
hide_table_of_contents: true
---

Did a click actually become a reward? Follow a referral code from a click to a pending record and the two members’ balances. Identify the action that earns the award.

Keep outgoing mail in a private test inbox.

<VideoPlayer id="SC20" />

## Practise on a test site

Repeat with a sketching club. Keep a referral record, the time it changed and the balances on both accounts.

Download the <a href="/files/sociable/SC20-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Setting Up Referrals](../enable-referrals-in-sociable.md)
- [Setting Up the Points System](../setting-up-the-points-system-for-sociable.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · One click, two balances**

Asha sends a referral link to a new photographer. He opens it twice, joins once and posts a picture. How many rewards should she see? Set the click count aside for a moment. We're going to follow one person through three checks. Who referred him, when he qualifies, and who earns the points.

Use a new practice account for the visitor. Write down Asha's balance first. Keep all sharing inside the club's local test site.

**00:34 · Choose the reward moment**

In administrator Settings, open Referral Settings. Check Enable Referrals and read both awards. Try fifty points for Asha and twenty five for the new member. Read the daily and total limits. Zero removes a limit. Cancelled records still count towards today's cap, but drop out of the total limit.

Select Award on first activity, leave the registration award off, and require email verification. Save Changes, then reopen the panel to check those choices.

**01:16 · Where did the code go?**

As Asha, open member Settings and select Referrals. Use Copy for her referral link. Keep the address and the code out of your notes. Open the link in a clean browser. Check that a registration form actually loads and look for a new click in the referral statistics.

The generated link carries a short referral parameter. Registration expects a referral code or a tracked session. A missing handoff can leave a signup unattributed.

**01:54 · Find the pending row**

Complete the signup in that same browser. In administrator Referrals, refresh and filter All Referrals by Pending. Look for the exact pair of names. Check the code, limits and member identities. Asha cannot refer herself. An existing referral for this new member can also prevent another entry. Compare Total Referrals with Successful.

Try a shorter period in Referral Trends, then inspect Top Referrers. A chart alone cannot identify our missing pair.

**02:35 · What counts as first?**

The new photographer wants to add a portrait before posting. Should he? Even a profile image can create an activity. For this test, skip the portrait. Complete verification first and check that Joomla shows an active account. Now publish one simple introduction. The first activity check expects exactly one activity row and a pending pair.

If that moment passes, a second post is a poor way to retest it.

**03:12 · Prove both awards**

Refresh the referral status. Open Points History separately for each person. Check the two bonuses against your settings, apart from signup points. If the record says Rewarded and the balances disagree, check Enable Points. The referral process can request bonuses while the points system is off. Ask an authorised administrator before any adjustment.

The table offers Reward for completed rows, while the manual service expects a pending one. Check the response.

**03:52 · A new club challenge**

Run the experiment again for a sketching club. This time, use a new pair and award on registration. Switch the first activity award off. If the first badge threshold is five, which count matters? Look for five rewarded referrals and a matching badge rule, then verify the actual badge separately.

Bring back one referral record, the time it changed and two balance histories. Mark any missing step explicitly. That's how you'll explain a missing bonus.

</details>
