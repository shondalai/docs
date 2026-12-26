---
title: "39. Check AI readiness"
sidebar_label: "39. Check AI readiness"
description: "Diagnose an absent AI control by checking the actual connection, switches and viewer."
hide_table_of_contents: true
---

Diagnose an absent AI control by checking the actual connection, switches and viewer.

<VideoPlayer id="CF39" />

<img src="/img/cjforum/videos/CF39.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Which check explains the missing control?

1. Check the connection
2. Confirm both switches
3. Test as the member

A recorded reason for a visible or absent control before any request.

Download the <a href="/files/cjforum/CF39-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 6. Who can read the discussion?](./who-can-read-the-discussion.md)
- [CjForum for Joomla · 40. Check a discussion summary](./check-a-discussion-summary.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**One missing button**

Mira can read every reply on Sunday rides. Why can’t she see the summary button? Let’s work backwards from her screen.

**Inspect the connection**

In the CjForum administrator, open Settings and choose A I. Here’s our practice site before we connected it. Notice the status next to the service name. When it says not connected, changing a switch alone won’t help.

An authorised administrator can connect a Shondalai account here. The connection is shared across Shondalai extensions on this site. Leave existing connections in place while you investigate.

Now the same panel says connected. We’ve hidden our account details. Check your available credits privately.

**Check both switches**

Checking status and changing the connection require different permissions. In the administrator controller, manage allows the status check. Connecting and disconnecting require the admin permission.

Start with Enable A I features. This is the master control for the forum. Then find Topic catch-up summary. You can enable this specific feature without turning on everything else.

We set the minimum to two published replies. A question with just one reply won’t pass that test. Save your changes and reopen Settings. Confirm those values survived before switching to the member’s view.

**Check the reader**

Here’s Mira, signed in on a discussion with two replies. The button is visible. We haven’t requested the summary yet. Still missing? Check that your installation provides the required service.

Test access with the affected account and check any feature limits. The voice you hear in this course is separate from the forum service.

**Your turn**

Pick one feature and trace the reader’s path. Can you explain why a control appears or stays hidden, without spending credits on a generation request?

</details>
