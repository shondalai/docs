---
title: "20. One answer, four scores"
sidebar_label: "20. One answer, four scores"
description: "Mark the same answer four ways by changing the partial credit and penalty rules."
hide_table_of_contents: true
---

Mark the same answer four ways by changing the partial credit and penalty rules.

<VideoPlayer id="CQ20" />

## Guides for this lesson

- [Scoring and Marking Guide](../scoring-guide.md)
- [Scoring Engine (Developer Reference)](../scoring.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · One answer, four scores**

Five points, zero, four, or two. Every one of those marks can be right for exactly the same answer. Let’s keep the answer still, and change just the rule.

**0:17 · Which numbers are prime?**

Here’s our ten point question. Select all the prime numbers from two, three and four. The key has two and three. Our learner selects two and four. Count one correct choice, one missed choice and one wrong choice.

**0:36 · Start with a clean comparison**

In the Advanced builder, open Scoring and find Scoring model. Start with Standard. Use points per item and give this question ten points. Leave the question’s own scoring override off, so we can compare the quiz rules.

**0:53 · Give credit for what’s right**

First, switch on Partial credit. Leave negative marking and all or nothing off. Our learner picked one of the two correct numbers. Half of ten is five. Picking four earns nothing, and there’s no deduction here.

**1:09 · Require the entire set**

Now turn on All or nothing. The key is still two and three. Our answer includes four and misses three, so the set doesn’t match. That same selection now earns zero.

**1:23 · Deduct for the wrong choice**

Switch All or nothing off again. Turn on Negative marking and choose the mode for each wrong part. Enter one point for the deduction. We earn five for the good choice, then lose one for choosing four. That leaves four points.

**1:43 · A different kind of penalty**

Watch out for the whole question option. With a penalty of one, an answered item that isn’t fully correct can score minus one. You’re looking at an individual item here. The quiz total has a floor of zero.

**2:02 · Count the disagreements**

For our fourth rule, choose French E D N. This policy counts differences between the key and the selection. Each difference is called a discordance. How many differences can you spot?

**2:17 · Two differences**

Three was in the key and we left it out. That’s one. Four was outside the key and we selected it. That’s another. Two was right, so it adds no difference at all.

**2:32 · Use the default tiers**

Look at the default tiers. Two differences give us twenty percent. Twenty percent of ten is two points. If your tiers have been edited, use the percentage you see in your own builder.

**2:45 · Your turn**

Try it once more with the default tiers. This time, select only the number two. Take a moment. What did we miss, and what did we add by mistake?

**3:01 · One difference left**

We still missed three, but we left four alone. That’s one difference. At fifty percent, we get five points. Before publishing, repeat this test with your own key and check the individual award as well as the total.

</details>
