---
title: "29. Test a member suggestion"
sidebar_label: "29. Test a member suggestion"
description: "Trace a shared interest through consent, indexing and visible suggestions. Check member matches and group suggestions separately."
hide_table_of_contents: true
---

What changes when someone withdraws consent? Trace a shared interest through consent, indexing and visible suggestions. Check member matches and group suggestions separately.

This workshop uses worked examples with the AI provider disconnected. For live responses, use an authorised test account and check your available credits.

<VideoPlayer id="SC29" />

## Practise on a test site

Use two gardeners who like roses. Restrict a field, then withdraw consent and compare the next index run with the visible suggestions.

Download the <a href="/files/sociable/SC29-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Configuring User Profiles](../configuring-multiple-profiles-in-sociable.md)
- [Setting Up Groups](../setting-up-groups-in-sociable.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · Same hobby, no match**

Two new photographers both love night skies. Neither sees the other in suggestions. Does that tell us the matching feature is broken? Imagine one has a restricted profile. The other is still deciding whether to take part. Those details matter before we compare interests. Use fresh practice accounts with invented details.

Our site has no connected matching provider. We’ll prepare a repeatable test and leave the results open.

**00:39 · Find the matching controls**

As administrator, open Settings and choose AI. Find Member and group matching. Check provider access, the master switch and the matching option. The initial setup calls for members to opt in. Check the actual preference on each account. Record the choice separately from profile visibility. With an authorised test provider, check the credit implications first.

Keep both accounts separate from any real members and record the starting settings.

**01:19 · What goes into the index?**

Open the first practice profile. Use a short bio about photographing stars. The matching service checks for a public profile, an unblocked Joomla account and no Sociable ban. Give each account a public interest field and one restricted value. The custom field query looks for public values. Leave personal information out of both.

Public post excerpts also depend on public activity sharing. Start with an approved public post outside a group. The initial excerpt limit is five.

**02:04 · Separate the two limits**

Write thirty five under minimum score on your worksheet. That’s the initial threshold, not a score observed for either of our photographers. The initial suggestion limit is six. That means a short list may still be correct. There may be very few eligible people in your test community.

Check existing connections and blocks before comparing two accounts. Filtering a candidate out of one person’s suggestions is different from a missing index entry.

**02:37 · Watch an index run**

On a connected test site, open the matching index panel. Start a small refresh. Keep the ordinary site search index separate from this exercise. The setting starts at twenty five. The panel uses repeated single requests. Record how many were indexed, skipped and failed. Investigate a failed run before interpreting an empty result.

The starting age for a stale entry is a hundred and sixty eight hours. That’s a week. Check the scheduled refresh and its last actual run.

**03:24 · Test a group separately**

With group suggestions enabled, use a published public group. Check its language and access level. Keep the viewer outside that group initially. Compare a member who already belongs with someone who doesn’t. The service checks membership and group visibility. Secrecy and suspension can change eligibility too. Open suggestions as the intended viewer.

Record exactly what comes back. A group appearing in Discover alone tells us nothing about its ranking.

**04:00 · Withdraw a choice**

Try two practice gardeners with a shared interest in roses. Record the initial choices, run the index and check each account separately. Restrict one previously public field and repeat the check. Then withdraw one member’s matching consent. Record when you made each change. Compare the next index run and the next visible suggestions.

Record any delay or empty result. Matching is a suggestion, never a friendship request.

</details>
