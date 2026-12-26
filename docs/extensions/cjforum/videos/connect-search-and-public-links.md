---
title: "37. Connect search and public links"
sidebar_label: "37. Connect search and public links"
description: "Follow a distinctive word from a published reply through Joomla Smart Search and verify the destination and audience."
hide_table_of_contents: true
---

Follow a distinctive word from a published reply through Joomla Smart Search and verify the destination and audience.

<VideoPlayer id="CF37" />

<img src="/img/cjforum/videos/CF37.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Can a guest locate the public ride by a reply word without discovering a restricted ride?

1. Index two practice threads
2. Search for each unique word
3. Verify titles and direct links

Document one working public route and no unintended restricted exposure. Investigate a wholly empty index before interpreting the test.

Download the <a href="/files/cjforum/CF37-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 15. Search without leaking a private result](./search-without-leaking-a-private-result.md)
- [CjForum for Joomla · 50. Rehearse redirects and recovery](./rehearse-redirects-and-recovery.md)
- [Configure Search Engine Friendly URLs for CjForum](../configure-search-engine-friendly-urls-for-cjforum.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Search for a clue**

A rider remembers the orange flag but forgets the ride title. Can a word from Arun’s answer lead back to Mira’s question? Here’s our clue. Orange appears in the answer. It’s missing from the question and the earlier reply.

Try orange in Joomla Smart Search as a guest. We’re testing Joomla’s index separately from the forum’s own search. No results. Does that mean the discussion is private? We already read it as a visitor.

**Read the empty result**

In Components, open Smart Search, then Index. This site hasn’t indexed any content yet. In Plugins, find Smart Search, Topics. Check the type says Finder. It’s disabled on this installation.

Enable it on a disposable test site. Return to the index and start the indexer there. Wait for completion before repeating the visitor’s search.

**Follow the result**

The plugin adds published reply text to the searchable body. The result keeps the topic title and destination. The summary can still show just the opening question. Look for Mira’s title. Follow the result and compare the destination with this original thread. Save the final address.

**Check restricted material**

Now use a separate practice thread behind a restricted parent. Check the category language and publication too. Rebuild the index after changing visibility. Test both the search result and the direct link.

If your URLs omit numbers, verify the alias under the right category. Check any separate J Sitemap installation independently.

**Your turn**

Use a different rare word in each test thread. Find the public one and check the restricted one stays private. If both searches are empty, what would you investigate first?

</details>
