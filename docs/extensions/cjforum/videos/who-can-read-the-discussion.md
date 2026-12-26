---
title: "6. Who can read the discussion?"
sidebar_label: "6. Who can read the discussion?"
description: "Distinguish access to a question from access to its replies."
hide_table_of_contents: true
---

Distinguish access to a question from access to its replies.

<VideoPlayer id="CF06" />

<img src="/img/cjforum/videos/CF06.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can both readers see the question and answers?

1. Check the category listing
2. Open the discussion directly
3. Compare answers after reload

Separate observations for the visitor and signed-in member.

Download the <a href="/files/cjforum/CF06-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 7. Who can start and reply?](./who-can-start-and-reply.md)
- [CjForum for Joomla · 15. Search without leaking a private result](./search-without-leaking-a-private-result.md)
- [Installing and configuring CjForum](../installing-and-configuring-cjforum.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Three checks for one link**

You're at the clock tower, and everyone's at the lake. You found Mira's question on the forum this morning. Could you also read the answer that would have saved the trip? Here it is in the Sunday rides list.

Let's check three things separately, starting with that listing. Here's the same discussion opened as a visitor. The title and the question are readable. And there's Arun's answer, with the orange club flag.

On our site, a visitor can read both.

**Check the viewing level**

Suppose the club wants to share this meeting point with members. In the administrator, open Topics, find the question and choose Edit topic. Open Publishing and look for Access level.

Make a note of its current value. This topic currently has public access. Choose a level that includes your intended readers. Here's Registered as an example, before saving. We're leaving the club's real access unchanged.

On your practice site, save and retest both accounts.

**Check the permissions**

For the second part, open CjForum Settings. Choose Permissions to open Joomla's component options. Find View Content for the group you're testing. Also check Sunday rides and its parent, Ride planning.

Both categories must be published and visible to the reader. View Replies controls access to the answers. A reader can pass the topic check and still fail here. If a visitor reports a missing answer, test all three.

Use the actual address, then reload in a separate session.

**Your turn**

Pick one visitor and one signed-in rider. Record which parts each can see. Change one rule on a practice copy, retest, then restore it.

</details>
