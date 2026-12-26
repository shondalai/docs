---
title: "9. Pick a scale that answers the question"
sidebar_label: "9. Pick a scale that answers the question"
description: "Compare a recommendation score, a fixed total of 100 and a grid for choosing workshop times."
hide_table_of_contents: true
---

Compare a recommendation score, a fixed total of 100 and a grid for choosing workshop times.

<VideoPlayer id="CS09" />

## Guides for this lesson

- [Survey Builder](../survey-builder.md)
- [Community Surveys User Guide](../community-surveys-end-user-documentation.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can sixty and thirty-five make a valid allocation?

**0:07 · Start with one score**

Imagine planning the next round of harbour workshops. We want one overall recommendation score, a split of our budget and a preferred time. Start with NPS for that first decision.

**0:19 · Keep the familiar range**

Ask whether visitors would recommend the workshops. The card shows eleven choices from zero to ten. Scroll to Scale in Config and edit the two labels while keeping those numbers.

**0:31 · Anchor the endpoints**

We’ve used Not at all likely and Extremely likely. Those labels explain which way the scale runs. Now suppose visitors have a hundred points to divide between the sessions. Search for Multi-slider.

**0:44 · Switch to allocation**

Drag Multi-slider below the first question. We need a separate amount for each workshop, and eventually we’ll ask those amounts to add up to one fixed total.

**0:55 · Write the instruction**

Our prompt asks for a hundred points, yet each row currently runs only from zero to ten. A title alone can’t change that. Replace the starter rows with Sailing and Map reading.

**1:09 · Connect the two sliders**

Find Scale type in Config. Keep Numeric range for this exercise. Turn on Require a fixed total so that assigning points to one workshop affects what’s available for the other.

**1:23 · Read the new values**

The target is now one hundred. The range runs from zero to one hundred in steps of one. If Sailing gets sixty and Map reading gets thirty-five, how many points remain?

**1:38 · Work out the balance**

Five remain. Giving Map reading forty completes our allocation. We’ve also changed the end labels to No points and All points so the language matches this question. Now search for Matrix.

**1:55 · Plan the timetable**

Drop Matrix beneath the allocation. The organiser needs to know when each workshop should run. The answer will pair workshop names down the side with times across the top.

**2:08 · Build the grid**

Name the two rows Sailing and Map reading. In Config, scroll to Columns and replace the three starter headings with Morning, Noon and Evening. Each row will have its own decision.

**2:25 · Choose one time per row**

The round controls indicate one time per workshop. Choosing a different time in the same row replaces that selection. Open the type menu to change what visitors can tell us.

**2:38 · Allow multiple times**

Choose Checkbox grid when the organiser wants every suitable time. A visitor could be free in both the morning and evening, and available only at noon for the other workshop.

**2:50 · Check the wording**

The grid kept our rows and time labels, and the cells are now square. We changed the prompt to say “Select all that apply.” Match the wording to the decision whenever you switch types.

**3:03 · Quick check**

With sixty points on Sailing, what completes a hundred?

**3:11 · Check your reasoning**

Forty on Map reading. The fixed total requires the allocations to add up to exactly one hundred.

</details>
