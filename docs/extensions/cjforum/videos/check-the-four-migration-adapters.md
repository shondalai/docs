---
title: "49. Check the four migration adapters"
sidebar_label: "49. Check the four migration adapters"
description: "Select the appropriate migration adapter and verify how it handles parent posts, authors and files."
hide_table_of_contents: true
---

Select the appropriate migration adapter and verify how it handles parent posts, authors and files.

<VideoPlayer id="CF49" />

<img src="/img/cjforum/videos/CF49.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Where does your sample map actually come from after a trial?

1. Use one thread and one map
2. Verify author and parent IDs
3. Open the file or embedded URL

Keep one evidence row per tested source, including the source path, destination, count and an opened file. Leave untested adapters unverified.

Download the <a href="/files/cjforum/CF49-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 13. Attach a route file safely](./attach-a-route-file-safely.md)
- [CjForum for Joomla · 48. Rehearse a migration](./rehearse-a-migration.md)
- [Migrating From Kunena](../migrating-from-kunena.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Trust an open file**

Arun has attached a map of the meeting point. You can see the filename after migration. Would you send that map to the Sunday group yet? These four migration choices handle files differently.

We’ll inspect each setup screen and design a test. No source database is connected in this lesson. Use the same sample conversation for every source you test. Keep the original map handy for comparison.

**WordPress upload paths**

For N G Forum, check the WordPress table prefix. Record the original attachment path before your trial. The adapter strips the WordPress uploads prefix and separates the remaining folder from the filename.

A record can look correct while the actual image is missing.

**Kunena needs its parent**

For Kunena, check Use Same Database. Does the practice Joomla database really contain your Kunena tables? Verify the prefix before going any further. A reply without a mapped parent topic can be skipped.

Check the missing reply first if its file disappears too. Migrate Thank You is a separate option. Record one known thank you and compare the count afterwards.

**Filenames and embedded media**

For P H P B B, verify the attachments path. The name members see can differ from the physical filename. Compare both and open the actual download. For B B Press, inspect the WordPress uploads address.

Media can live inside the post itself. Its attachment step can report success without importing separate files. Open the embedded image and check which site serves it.

**Your turn**

Choose your source. Match the authors, timestamps and parent discussion. Then open the map as a reader. Could you retire the old site without losing that image?

</details>
