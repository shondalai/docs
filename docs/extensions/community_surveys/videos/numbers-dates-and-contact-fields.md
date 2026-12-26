---
title: "8. Ask for information people can enter"
sidebar_label: "8. Ask for information people can enter"
description: "Set limits for hours and booking dates, fix an invalid default and show an example beside a contact field."
hide_table_of_contents: true
---

Set limits for hours and booking dates, fix an invalid default and show an example beside a contact field.

<VideoPlayer id="CS08" />

## Guides for this lesson

- [Survey Builder](../survey-builder.md)
- [Community Surveys User Guide](../community-surveys-end-user-documentation.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

What happens when the default breaks your own rule?

**0:07 · Choose a number field**

Our registration desk needs to plan for a day of workshops. Visitors can attend for up to eight hours. Search for Number and drag it into the blank survey so we can set that limit.

**0:19 · Set the available hours**

Ask how many hours the visitor will attend. In Config, scroll to Input. Set the minimum to zero and the maximum to eight. Now try a default of nine.

**0:32 · Read the warning**

Look under Default value. The builder asks for a default within the allowed range before it can save these changes. Which number would make sense for somebody attending one two-hour session?

**0:46 · Correct the default**

Change nine to two. The warning clears and the card displays two as a starting value. This gives the visitor a suggestion while leaving room to change the duration.

**0:57 · Add a date**

We also need to know which day to plan for. Search for Date picker and drag the tile below the hours question. Keep both questions on this page so they read together.

**1:10 · Define a booking window**

Name the question “Which day can you join?” Scroll down to Minimum date and Maximum date. Our example workshops run from the fourteenth through the sixteenth of February, twenty twenty-seven.

**1:22 · Test the following day**

What if we suggest the seventeenth as the default? There’s the warning again. Even when a date looks perfectly valid on the calendar, it may fall outside the window we promised.

**1:34 · Choose how dates appear**

Use the fifteenth and choose day, month, year with slashes for output. Notice the difference between the card and the date inputs. The browser controls how the picker itself looks.

**1:47 · Ask for contact details**

Add Email below the date. Look at the example address already shown. Before you change it, give visitors a reason to share an address. We’ll ask where to send the timetable.

**2:00 · Offer an example**

Scroll down to Placeholder. Type a fictional address so the format is easy to recognise. Leave Required clear for this demonstration so visitors can choose whether to share an address.

**2:15 · Compare the two hints**

Compare the example address with our two-hour default. A placeholder is just a hint inside an empty field. It doesn’t supply an address. Open the Email type menu to see related fields.

**2:29 · Choose the right field**

Short answer, Long answer, Rich text and Phone are available here too. Keep Email for our timetable. The site checks the shape of an address, which cannot establish whether that inbox receives mail.

**2:44 · Quick check**

Which default fits a range from zero to eight hours?

**2:52 · Check your reasoning**

Two hours. The default must fall within the same bounds as an answer.

</details>
