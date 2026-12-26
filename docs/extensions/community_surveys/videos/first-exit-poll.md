---
title: "1. What changes between 6 and 7?"
sidebar_label: "1. What changes between 6 and 7?"
description: "Import the Harbour Night exit poll, try scores of six and seven, then find the two responses in Joomla."
hide_table_of_contents: true
---

Import the Harbour Night exit poll, try scores of six and seven, then find the two responses in Joomla.

<VideoPlayer id="CS01" />

## Practise on a test site

Download the <a href="/files/community-surveys/harbour-night.json" download>Harbour Night exit poll (JSON)</a>. In Community Surveys, open **Surveys**, choose **Import** and select the file. Use fictional answers for the exercise.

## Guides for this lesson

- [Quick Start Guide](../quick-get-started-guide-for-community-surveys.md)
- [Import & Export Surveys](../importexport-surveys.md)
- [Conditional Logic & Rules Engine](../conditional-rules-explained.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Six or seven?**

What changes between six and seven? At six, I get an extra question. So I type, ‘Open the Q and A earlier.’ At seven, that question disappears. Anyone who picks six or below sees the follow-up. Both visitors can finish the survey.

**0:20 · Import the exit poll**

We're planning our next Harbour Night workshop. What should we do differently this time? Let's ask the people who attended. In Community Surveys, go to Surveys, click Import and select the Harbour Night practice file. The builder opens with all four questions and both rules in place.

**0:42 · Explore both pages**

On the first page, we ask how you attended the workshop. Was it online or in person? And would you come back? On page two, you rate how likely you are to recommend Harbour Night, from zero to ten. Then comes our optional question, ‘What should we change first?’

**1:05 · Read the two rules**

Now, here's the interesting part. Open Logic, and find the recommendation question. Let's switch from Flow to Rules, and select With rules. See where it says, ‘is at most six’? That includes six itself. So if I pick six, I get a chance to explain why. And what happens if I pick seven? Well, that's above six, so the second rule hides the question.

**1:34 · Publish and share**

Before you share the poll, open Settings and check the privacy options. The access level is Public, and we've selected Anonymous responses. See the tick against Unlisted survey? That keeps it out of the directory, but the link still works. To publish, select Live. Then open Share and copy the fullscreen link.

**1:59 · Test a score of 6**

Let's try the link as a visitor. I attended online, and would I come back? I'll say no. Now, on the next page, watch the space just below the scores. I'll choose six. Can you see the follow-up question?

I could leave this blank. Instead, I'll type, ‘Open the Q and A earlier.’ Let's review my answers together. There's the six, and just below it, my suggestion. I'll click Submit and wait for the thank you message.

**2:35 · Test a score of 7**

Let's open the same link in a fresh browser session. I'll keep my first two answers, online and no. What do you think will happen if I choose seven this time?

The comment box stays hidden, so I can go straight to review. There's my score of seven. Let's submit this response as well and check the confirmation.

**3:02 · Compare responses**

Back in Joomla, open Responses and select the Harbour Night exit poll. Both responses are complete. Let's open the first one. Here's the score of six, and below it, the suggestion, ‘Open the Q and A earlier.’

Now, open the second response. Here's the seven, and that's where the answers end. This visitor never saw the follow-up question. Both visitors finished the exit poll, but only one left a suggestion.

**3:36 · Try it yourself**

Now it's your turn. On your own copy, try five, six and seven. You should see the question twice, once for five and once for six. What if you'd like to hear from people who pick seven as well? Show it for seven or below, and hide it above seven.

</details>
