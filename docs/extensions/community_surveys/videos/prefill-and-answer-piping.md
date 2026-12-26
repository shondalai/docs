---
title: "10. Reuse an answer and limit automatic capture"
sidebar_label: "10. Reuse an answer and limit automatic capture"
description: "Give an answer a field key, prefill it from a link and reuse it in a follow-up. Review which details the survey captures automatically."
hide_table_of_contents: true
---

Give an answer a field key, prefill it from a link and reuse it in a follow-up. Review which details the survey captures automatically.

<VideoPlayer id="CS10" />

## Guides for this lesson

- [How URL Parameter questions work in Community Surveys](../how-url-parameter-questions-work-in-community-surveys.md)
- [Show the answers given for a question in another question title in a survey](../show-the-answers-given-for-a-question-in-another-question-title-in-a-survey.md)
- [Survey Builder](../survey-builder.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can a follow-up use the visitor’s own words?

**0:07 · Find the source question**

Suppose someone attended Sailing. We’d like to ask what they would change about Sailing, without making them type it twice. Select the first Short answer and open Advanced.

**0:21 · Give the answer a name**

Look for Field key. This generated identifier already works, but we can make the later question easier to read. Replace it with the single word workshop and keep it distinct from other keys.

**0:35 · Offer a starting answer**

Imagine each workshop has its own invitation link. We can suggest an answer from that link and let the visitor correct it. Choose Add prefill source under the new key.

**0:46 · Read the unsaved hint**

URL parameter appears with a box beside it. The message below explains why the source hasn’t saved yet. Enter the name of the parameter in the box. We’ll call ours session.

**1:00 · Separate the two names**

The link can now supply session equals Sailing. Session identifies the incoming parameter, while workshop identifies the answer inside our survey. Prefill gives us a starting value when the survey opens.

**1:16 · Give visitors room**

Search for Long answer and drag it below the first card. Our next question asks for a suggestion, so visitors may want more than one line for their reply.

**1:27 · Reference the first answer**

Select the blank question title on the canvas. Start with “What should we change about” and then type the first field’s key inside two opening and two closing braces.

**1:42 · Write a fallback**

Inside the braces, put a vertical bar after workshop and add the words “the event”. The builder shows that expression. On the site, the wording can follow a changed answer or use the fallback when blank.

**1:59 · Find automatic capture**

Now consider information the visitor never types. Search for demographics. This tile sits under Auto-capture. Drag it below the two questions to inspect what the survey could record automatically.

**2:15 · Read the capture summary**

The card describes capture at response start. There’s no ordinary answer box here. Look at the listed fields and decide which ones actually help you plan a better workshop.

**2:28 · Limit the selection**

Scroll to Fields to capture. Six items are selected here. Suppose the only reason for collecting context is to plan language support. Clear Country, City, Browser, Operating system and Device type.

**2:47 · Verify the remaining field**

Only Language remains selected. Check the summary on the card as well. Anonymous surveys skip automatic demographics capture, although a person can still volunteer identifying details in their own comments.

**3:02 · Quick check**

Which word goes inside the follow-up expression?

**3:10 · Check your reasoning**

workshop. The expression reads the survey field key, while session is the parameter used to suggest an initial value.

</details>
