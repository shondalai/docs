---
title: "42. Compare keyword and semantic search"
sidebar_label: "42. Compare keyword and semantic search"
description: "Distinguish a semantic addition from a keyword hit and a cached result."
hide_table_of_contents: true
---

Distinguish a semantic addition from a keyword hit and a cached result.

<VideoPlayer id="CF42" />

<img src="/img/cjforum/videos/CF42.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Which result came from meaning?

1. Keep the same search phrase
2. Check for a matching label
3. Retest with fresh results

A labelled semantic hit for the public question and an explanation of the cached result.

Download the <a href="/files/cjforum/CF42-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 15. Search without leaking a private result](./search-without-leaking-a-private-result.md)
- [CjForum for Joomla · 41. Spot related and duplicate topics](./spot-related-and-duplicate-topics.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Three words, two outcomes**

Try the words cycling meetup location. Our forum has a discussion called Where does the Sunday ride start? Would you expect a match?

**Start with words**

On our keyword test, Arun enters that phrase. The question is public. Both test members can read it. The result is empty. Keep the phrase exactly as it is. We’ll compare this fresh search with a recorded search by Mira.

**Enable meaning matches**

In Settings, under A I, Semantic search can add topics to the All and Topics results. It uses the same index as Related topics. Check the build status. The meeting question is the only topic in this practice index.

Extra results caps the number of additional topics. The original keyword results stay first. For this demonstration we lowered minimum similarity to twenty five percent. That’s a test value. A low threshold can also admit weak matches.

**Read the evidence**

Look at Mira’s result for those same three words. There’s our question about the start of the Sunday ride. The important evidence is the label Found by meaning. We also verified the semantic marker in the search response.

Now search for Sunday. The title already contains that word. When the same topic matches both ways, its identifier keeps it from being added twice.

**Watch for a cached hit**

Here’s a trap. After switching the feature off, Mira repeated the first search and still saw the question. The label disappeared, but the cached response retained its marker. That’s why we used a fresh member search as our baseline.

Allow cached results to expire before comparing the same account.

**Your turn**

Try a phrase your topic never uses. Find an added discussion or document an empty result. What evidence tells you where the match came from?

</details>
