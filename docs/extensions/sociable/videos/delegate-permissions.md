---
title: "4. Delegate without giving away the site"
sidebar_label: "4. Delegate without giving away the site"
description: "Separate access to the administrator area from the tasks a volunteer needs. Check the permissions with a second account."
hide_table_of_contents: true
---

Can a volunteer review a report without changing community settings? Separate access to the administrator area from the tasks a volunteer needs. Check the permissions with a second account.

<VideoPlayer id="SC04" />

## Practise on a test site

Give a gallery assistant a chance to list invitations. Check creation and settings access separately, then restore the original permissions.

Download the <a href="/files/sociable/SC04-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Initial User Sync](../getting-started-guide-for-sociable.md#initial-user-sync)
- [Moderation](../overview.md#moderation)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · A volunteer offers to help**

Asha needs help with a report. Ravi offers to read it. Should she give him administrator access for the afternoon? Here's the brief. Read reports, leave settings alone, and never ban a member. Can one permission give Ravi exactly that job? On a disposable site, use separate windows for the full administrator, a delegate who can sign into Joomla administration, and an ordinary member.

**00:32 · Count the right people**

Start in Sociable's Dashboard as the full administrator. Our installation had four Joomla accounts. Why does Total Users say three? It's counting community profiles. The administrator already existed when we installed Sociable. Only the three new members had profiles at this point. Active Users looks at recent activity over thirty days.

Online uses fifteen minutes. Write down raw counts before changing anything.

**01:10 · Bring existing accounts in**

Open Manage Users. Compare the list with Joomla Users. Choose one account missing a profile. Check before that person visits the community. Select Sync Users in the practice copy. This works through missing profiles in batches. Record how many it created, any failures and what's left. Reload and search for the account.

Verify on a member row changes a profile mark. A pending Joomla account still needs its own activation.

**01:51 · Separate the permissions**

In Settings, follow Permissions to Joomla. If the link is missing, check your own rights. It's offered to users with Configure A C L and Options. Select the delegate's Joomla group. Read its effective permissions first, including inherited access. Find Access Administration Interface for Sociable. Configure Options is a separate check.

It governs reading and saving Sociable settings. Leave it ungranted and check the calculated result.

**02:30 · Test the actual job**

Before granting component access, try Reports as Ravi. Record the result. An empty queue and an access refusal mean different things. Back in Permissions, allow Access Administration Interface for the test group. Save and sign Ravi in again. Retry Reports and Settings. Here's the catch. The same component permission used to list reports also guards resolving reports and banning profiles.

Don't try a ban on a real member.

**03:08 · A different set of rights**

Suppose the next job is managing invitations. On a test site with registration open, compare viewing the list with creating an invitation. Creation checks Create. Regenerating a code checks Edit. Removing an invitation checks Delete. Write a separate expected result for each. Even if Ravi can't change settings, his access is too broad.

For this read-only job, remove the grant and keep review with trusted staff.

**03:45 · Run a handover test**

Your gallery assistant should list invitations without creating new ones. Make a table with three rows for member, delegate and full administrator. Give each row a column for listing, creating and changing settings. Predict the results. Test with fictional details and no outgoing mail. Review any extra powers the test has uncovered.

Restore the original permissions and sign back in. Repeat one action that should now be unavailable.

</details>
