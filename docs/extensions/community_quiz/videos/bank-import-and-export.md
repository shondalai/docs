---
title: "16. Build a reusable bank and move it"
sidebar_label: "16. Build a reusable bank and move it"
description: "Find a reusable item and compare what travels in a bank export and a quiz export."
hide_table_of_contents: true
---

Find a reusable item and compare what travels in a bank export and a quiz export.

<VideoPlayer id="CQ16" />

## Guides for this lesson

- [Quiz & Exam Builder](../quiz-builder.md)
- [Question Types Supported by Community Quiz](../question-types-supported-by-community-quiz.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Will the whole bank travel?**

Here are three questions in a bank called Routes. Suppose your quiz only draws from that bank. If you export the quiz, have you packed all three questions? Let us look at the two separate exports.

**0:14 · Set up the repository**

Use New bank to create Routes. Give it a description, select Site for scope, and check the published state. You can also place this bank under a parent. Check access separately before inviting other authors.

**0:30 · Find the item you need**

Type the word between in Items. It appears in the question stem, even though our working title is Name the middle stop. You can also filter by status, type and difficulty, then change the sort order.

**0:44 · Export the bank separately**

Clear your search. Export JSON here gives you the bank’s questions, including their content, scoring and feedback. Keep that file separate from the quiz export. Count the questions and check any local media and rubric references.

**1:00 · Use the quiz row export**

In Quizzes, use Export on the individual row. The quiz package collects questions placed directly in sections. Referring to a bank in a random pool does not bring every question in that bank along with it.

**1:14 · Rebuild on a clean target**

Use Import JSON in the destination bank. In this example the three copied questions are drafts. Check their keys, media and review status. Then inspect the imported quiz separately. Which pool, category and certificate references still need attention?

</details>
