---
title: "12. Make the next question depend on the answer"
sidebar_label: "12. Make the next question depend on the answer"
description: "Build a follow-up for scores of six or below and check whether the rule includes the boundary."
hide_table_of_contents: true
---

Build a follow-up for scores of six or below and check whether the rule includes the boundary.

<VideoPlayer id="CS12" />

## Guides for this lesson

- [Conditional Logic & Rules Engine](../conditional-rules-explained.md)
- [Survey Builder](../survey-builder.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Which rule includes both five and six?

**0:07 · Add a follow-up**

Let’s return to Workshop priorities. We already ask whether visitors would recommend our workshops. Drag a Long answer to the end so people who give us a lower score can explain what needs work.

**0:21 · Define the target**

Write “What would make this workshop better?” This is the question we want to show selectively. The earlier recommendation score will decide when it appears. Open Logic across the top.

**0:35 · Trace the starting path**

Flow gives us a map of the four questions in this draft. Find the recommendation at the top and the suggestion at the bottom. Switch to Rules for a closer look at the conditions.

**0:47 · Start from the score**

Find the recommendation question. Add the rule here because the score drives the decision. Putting it under the suggestion would ask the software to examine the wrong answer.

**1:01 · Read when and then**

Think of this as a sentence. When the score meets a condition, then show a particular question. The starter comparison says “is equal to”. Open that operator to inspect our alternatives.

**1:17 · Spot the boundary**

Look closely at “is less than” and “is at most”. Which one includes six itself? Keep that distinction in mind as we enter six and check what the editor actually shows.

**1:30 · Catch the narrow rule**

Read the saved comparison here. It still says “is equal to six”. That would miss a visitor who chose five. We’ll correct it after choosing the target. Open Pick a target.

**1:44 · Choose by wording**

Pick “What would make this workshop better?” The question numbers in this list can differ from those on the canvas. Use the wording to confirm the target, then reopen the operator and choose “is at most”.

**1:59 · Verify the whole rule**

Now read both lines together. A score of at most six shows our suggestion question. Five and six match. Seven falls outside. Use With rules to isolate questions that drive a decision.

**2:13 · Filter the rule list**

Only the recommendation question remains in this view. The filter has narrowed our list without removing questions from the survey. Switch back to Flow to see where the rule belongs.

**2:25 · Inspect the branch**

Follow the line from the first question to the Show action. The target here is the fourth question on the canvas. Click the condition on that line to double-check our boundary.

**2:37 · Rehearse the three tests**

The condition editor confirms “is at most” and six. Before launch, test five, six and seven in separate runs. Look for the suggestion on the first two paths and its absence on the third.

**2:51 · Quick check**

Which comparison includes five and six but excludes seven?

**3:01 · Check your reasoning**

At most six. At most includes the boundary and all lower numeric scores.

</details>
