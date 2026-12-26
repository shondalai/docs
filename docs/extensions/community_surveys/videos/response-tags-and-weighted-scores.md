---
title: "13. Tag a response and compare weighted scores"
sidebar_label: "13. Tag a response and compare weighted scores"
description: "Use one score to show a follow-up and tag a response. Compare a weighted total with a weighted average in a matrix."
hide_table_of_contents: true
---

Use one score to show a follow-up and tag a response. Compare a weighted total with a weighted average in a matrix.

<VideoPlayer id="CS13" />

## Guides for this lesson

- [Side-Effects](../rules-side-effects.md)
- [Scoring & Calculated Fields](../rules-scoring.md)
- [Conditional Logic & Rules Engine](../conditional-rules-explained.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can one score trigger two different actions?

**0:07 · Keep the first rule**

A lower recommendation already reveals our follow-up. Suppose the organisers also want to identify these responses for review. Select Add rule under the same recommendation question, leaving the original rule intact.

**0:24 · Create a second condition**

Look at the lower rule. Its comparison starts at equality, just like the first one did. Open that operator and choose “is at most”, then enter six.

**0:35 · Match the thresholds**

Compare both When lines before changing either action. They should agree on the exact boundary. In the second Then line, open the action menu currently labelled Show.

**0:48 · Look for Tag response**

This menu can change the path a visitor takes or mark a response for later review. Choose Tag response for the second rule. The first rule still handles visibility.

**1:02 · Name the tag**

A Tag field replaces the question picker. Use a short label that describes the work somebody should do. We’ll enter review, a hyphen, and workshop.

**1:14 · Separate the outcomes**

A matching submission can now receive this tag. We haven’t submitted a response here, so the editor only confirms our setup. Open Flow to compare the two rules together.

**1:27 · Trace both actions**

Two lines leave the recommendation question. A score of six meets both conditions. One action shows the suggestion and the other tags the response. Return to Build for a different use of numbers.

**1:41 · Add a rating matrix**

Imagine the organiser also wants to compare workshop usefulness across visitors. Search for Matrix and drag it to the bottom of this draft. We can assign points to its columns.

**1:55 · Define comparable rows**

Ask how useful each workshop was. Name the rows Sailing and Map reading, then use the inspector to set three levels of usefulness across the columns.

**2:08 · Enable weighted scoring**

Our columns now read Low, Medium and High. Scroll down to Scoring and tick Enable weighted scoring. Watch the space beside each column label.

**2:21 · Give High extra weight**

The editor suggests one, two and three. Change High to four to give that judgement extra weight. Visitors still see the three labels on the canvas.

**2:32 · Calculate a sample total**

Imagine three ratings for Sailing, one Low and two High. With these weights that’s one plus four plus four, or nine. Change Calculation from Weighted total to Weighted average.

**2:46 · Check the direction**

Nine divided by three ratings gives an average of three. Now inspect Ranking order. It currently favours the lowest score, while higher values mean greater usefulness in our example.

**2:59 · Put higher scores first**

Choose Highest score wins and wait for the save indicator. We now have a scoring scheme for comparing workshops and a separate rule for tagging individual responses. The example ratings were for practice.

**3:13 · Quick check**

What is the average of scores one, four and four?

**3:22 · Check your reasoning**

Three. Nine is the total, and dividing by the three recorded ratings gives an average of three.

</details>
