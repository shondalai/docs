---
title: "27. Handle member status and privacy"
sidebar_label: "27. Handle member status and privacy"
description: "Separate login restrictions, profile cleanup and a Joomla privacy request on a disposable account."
hide_table_of_contents: true
---

Separate login restrictions, profile cleanup and a Joomla privacy request on a disposable account.

<VideoPlayer id="CF27" />

<img src="/img/cjforum/videos/CF27.jpg" width="1280" height="720" alt="" />

## Practise on a test site

How would you prove that login and post retention are independent?

1. Snapshot a disposable site
2. Test login after ban and unban
3. Compare records and restore

Use fresh login sessions to check the block and its reversal. For any separate deletion rehearsal, inventory the profile, aliases, posts and tracking records, then verify restoration.

Download the <a href="/files/cjforum/CF27-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 20. Build a member directory](./build-a-member-directory.md)
- [CjForum for Joomla · 23. Assign the right moderator](./assign-the-right-moderator.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**One click, two places**

A rider keeps posting adverts in Sunday rides. You're about to press Ban member. Can that rider still sign in to the rest of Joomla?

**Read the account status**

In the CjForum administrator, open Members. Use a disposable account for this exercise. Keep a separate administrator session open. Start with Active and find your practice rider. Check their handle carefully before opening the row menu.

Pending can mean the Joomla account is blocked without a forum ban on record. Find out why the block exists before approving anyone. Banned reflects a recorded forum ban. This status takes priority when the list is built.

**Understand the consequences**

Stop here on a live site. Ban member asks Joomla to block login across the site and records when the forum ban began. The server checks permission to change forum state, manage Joomla users and change their state.

You cannot use this action to ban yourself. On your test copy, try a fresh login after banning. Then reopen the row menu and choose Unban member. Both Unban and Approve can lift the Joomla block.

**Trace two plugin paths**

Now imagine the rider asks to leave. In Joomla Plugins, find User, CjForum. This plugin can create a forum profile at signup. After successful account deletion, its cleanup removes the profile and clears stored author aliases.

The topics and replies themselves remain. Privacy, CjForum handles a different request. Its export covers topics, replies and tracking records. Its removal routine targets related tracking, authored replies and topics.

Check anything outside those groups separately, including attachments.

**Your turn**

List what should happen to login, profile and posts. Rehearse with a disposable rider, restore your snapshot and verify that the rider can sign in again.

</details>
