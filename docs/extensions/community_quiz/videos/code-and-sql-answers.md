---
title: "12. What a code answer actually checks"
sidebar_label: "12. What a code answer actually checks"
description: "Compare keyword checks with the evidence you need to assess a code or SQL answer."
hide_table_of_contents: true
---

Compare keyword checks with the evidence you need to assess a code or SQL answer.

<VideoPlayer id="CQ12" />

## Guides for this lesson

- [Question Types Supported by Community Quiz](../question-types-supported-by-community-quiz.md)
- [Question Types (Developer Reference)](../question-types.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Can one word earn a mark?**

Someone has typed a single word, returning. This clearly does not return the requested value. Yet the learner can receive one of the two marks. Pause here and see if you can explain why.

**0:14 · Inspect the two keywords**

Open Code answer. Enter return and total as separate required keywords. Leave the starter empty for this test. Starter text can become part of the response, so including both keywords there could give away the marks.

**0:30 · Compare the text**

The grader found return inside returning, but it did not find total. That gave one match out of two. Here the learner has entered both words. With standard partial credit and no penalties, both marks are earned.

**0:46 · Describe the sample table**

For an SQL answer, put a small example table in Schema or setup. Our stations table has an identifier, a name and a line. We will look for two keywords in the response, select and from.

**1:02 · Check both clauses**

Read the response aloud. Select name from stations. The learner has used lower case, while our keywords were in capitals. Both still match. The player also tells us that this exercise does not run the query against a database.

**1:18 · Find a misleading result**

Remove the column name and the table name. The answer now makes very little sense, yet both required words remain. The keyword test can still award both marks. Think about whether that measures the skill you want.

**1:32 · Choose the right assessment**

Try an Essay instead when you need to judge the reasoning. Ask learners why they chose just one column. A person can assess that explanation. Your challenge is to write one task for keyword checking and another that needs a grader.

</details>
