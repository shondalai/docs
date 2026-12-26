---
title: "26. Control posting limits and first links"
sidebar_label: "26. Control posting limits and first links"
description: "Distinguish a rejected save from a held link and predict a daily limit at midnight."
hide_table_of_contents: true
---

Distinguish a rejected save from a held link and predict a daily limit at midnight.

<VideoPlayer id="CF26" />

<img src="/img/cjforum/videos/CF26.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can you predict Mira's third save under both windows?

1. Set two combined posts a day
2. Try a topic and two replies
3. Check the queue and restore

One topic and one reply fill the same daily window. An eligible early external link can yield a pending record. Record both outcomes separately.

Download the <a href="/files/cjforum/CF26-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 7. Who can start and reply?](./who-can-start-and-reply.md)
- [CjForum for Joomla · 27. Handle member status and privacy](./handle-member-status-and-privacy.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**The midnight puzzle**

At two minutes to midnight, Mira posts a route. A minute later, she replies with the meeting point. Can she post again just after midnight?

**Count the right things**

Open CjForum Settings and choose Flood Control. Let's build a practice rule on a disposable site. Choose Add posting limit and read across the row. Select All posts to combine topics and replies.

Choose All users for this example. That gives each rider a separate count. Set the maximum to two and the period to one day. Include pending posts in your count. Trashed posts are excluded from this rate check.

**Watch the clock**

Inside the same window, the third save is blocked. Now move the clock past midnight. With calendar days, counting starts again at midnight in the site's time zone. Mira has room to post again under this rule.

Switch the window to rolling. Both posts still fall inside the previous twenty four hours. Now the same attempt hits the limit.

**Check the other limits**

New User Status Days measures time since registration. A separate cap counts a member's replies within one topic. Zero in the new user override uses the regular cap. Check topic and reply length limits separately if only longer messages fail.

**Test a first link**

Try a fresh account with this threshold set to two. Use the editor to link a map on another website. The check looks for actual links in the markup. With fewer than two previous topics and replies combined, an otherwise publishable post containing that external link is held for review. It still counts towards the rate limit.

**Your turn**

Test one topic, one reply and a third attempt. Predict what changes at midnight, check the moderation queue and restore your original settings.

</details>
