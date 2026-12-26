---
title: "36. Bring a discussion into an article"
sidebar_label: "36. Bring a discussion into an article"
description: "Prepare a route article that references an existing forum topic and test the embed separately in each template."
hide_table_of_contents: true
---

Prepare a route article that references an existing forum topic and test the embed separately in each template.

<VideoPlayer id="CF36" />

<img src="/img/cjforum/videos/CF36.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can a guest and member both find the same answer from a route article?

1. Use a real topic ID
2. Compare hide\_topic 0 and 1
3. Test as a guest and member

Record the rendered question and replies for each template and audience. Use &#123;DISCUSSTOPIC id=1 hide\_topic=0&#125; with your own topic number.

Download the <a href="/files/cjforum/CF36-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 6. Who can read the discussion?](./who-can-read-the-discussion.md)
- [CjForum for Joomla · 35. Place notices between posts](./place-notices-between-posts.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**One place for changes**

Imagine the meeting point changes on Saturday night. Would you rather update two conversations or keep one? Arun’s reply has everything we need, including the orange flag. Let’s give readers of the route guide that same discussion.

Open Topics in CjForum and find Mira’s question. Our topic number is one. Copy yours from this column.

**Prepare a real article**

In Joomla’s Plugins, look for Content, CjForum. It’s disabled here, so we’ll prepare a draft. Enable that plugin on your own test copy. Create a Joomla article called Sunday route guide.

Type your route notes first, then start a fresh paragraph. Copy the tag shown here, including the braces. Replace the number after I D with your topic number. Leave hide underscore topic at zero for the first test.

**Check the page first**

Save the article and open it on the site. Use its first page, away from the homepage. The plugin skips the administrator and needs a saved article number. Now change just that final zero to one.

One is also the default when you leave that option out. Classic selects the replies and quick reply blocks in this mode. Check Community separately. Its topic page doesn’t use that same switch.

**Test both audiences**

Compare with the original thread as a signed out visitor. Then sign in and compare again. Which parts can each person read and use? Check forum access separately from article access.

An article view earning points would be a different plugin action.

**Your turn**

Try both tag values on one practice article. Record whether the question appears, whether Arun’s answer loads, and who can actually reply. Keep the original discussion for comparison.

</details>
