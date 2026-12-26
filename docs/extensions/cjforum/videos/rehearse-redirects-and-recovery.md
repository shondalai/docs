---
title: "50. Rehearse redirects and recovery"
sidebar_label: "50. Rehearse redirects and recovery"
description: "Evaluate old links and recovery independently before trusting a migration."
hide_table_of_contents: true
---

Evaluate old links and recovery independently before trusting a migration.

<VideoPlayer id="CF50" />

<img src="/img/cjforum/videos/CF50.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Which of three old bookmarks actually reaches its intended destination?

1. Export and protect the mappings
2. Check category, topic and reply
3. Restore a separate clone

Keep an address-by-address record of response, destination and anchor. Hold launch for unresolved redirects or unproven recovery.

Download the <a href="/files/cjforum/CF50-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 37. Connect search and public links](./connect-search-and-public-links.md)
- [CjForum for Joomla · 48. Rehearse a migration](./rehearse-a-migration.md)
- [Configure Search Engine Friendly URLs for CjForum](../configure-search-engine-friendly-urls-for-cjforum.md)
- [Migrating From Kunena](../migrating-from-kunena.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**A bookmark has a destination**

A rider opens a bookmark from three years ago. The forum loads, but the answer she saved is missing. Would you count that redirect as a success? Suppose she bookmarked Arun’s reply. Success means finding this exact answer, even when the discussion has several pages.

**Test two kinds of link**

Find System, CjForum Redirects in Plugins. It’s disabled here. These are rehearsal checks for a separate clone. Start with one source. For N G Forum, compare the topic slug with your original links.

The alias lookup searches for a published topic. Numeric links use a different lookup. Take a P H P B B topic and a reply. Keep the original links and the exported migration mappings together.

There’s a mismatch in this release. The redirect plugin requests old and new I D columns. The mapping writer stores source and target I D columns instead. Treat numeric redirects as blocked until independently verified.

Compare any redirect logs with the actual response code, final address and reply anchor in your browser.

**Keep your way back**

Back in Migration, open Migration History. Before touching a session, preserve your records and backup. We have no sessions here. Deleting a session removes its history, logs and mappings. Imported discussions can remain behind.

Rollback is a separate operation intended to remove mapped content. It leaves created accounts and forum profiles. The code also reads a session object like an array.

**Verify a restore**

That inconsistency needs a clone test. Until then, rely on an independently verified restore of files and database.

**Your turn**

Build a list of three old addresses. Try a category, a topic and a particular reply. Mark every destination and recovery step that remains unproven.

</details>
