---
title: "26. Find and export the right answers"
sidebar_label: "26. Find and export the right answers"
description: "Filter four visits by submission status and reconcile the matching responses with a three-row CSV."
hide_table_of_contents: true
---

Filter four visits by submission status and reconcile the matching responses with a three-row CSV.

<VideoPlayer id="CS26" />

## Guides for this lesson

- [Analytics & Reports](../analytics-and-reports.md)
- [Admin Tour](../admin-tour.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Why does a survey with four responses give me a three-row CSV?

**0:07 · Start in Responses**

I've got six records here and a grey Export CSV button. Look at the survey picker. It says All surveys. Each survey supplies its own question columns, so let's pick just one.

**0:20 · Find the exact survey**

I'll search for Visitor ledger. There's the live Harbour Night copy we need. Check that last part of the title before selecting it, especially when you have several versions of the same questionnaire.

**0:32 · Count the starting rows**

Now we have four entries. Three say Complete and one says Partial. Our workshop organiser only asked for submissions, so we need to narrow that list before downloading anything.

**0:43 · Choose a status**

Open Filter and pick Complete. This excludes the partial entry. It also leaves out records with an end reason, which have their own Ended option in this list.

**0:55 · Interpret the quality filter**

I'll choose Exclude flagged. That leaves records without an AI flag, including any that were never screened. Be careful about calling this group verified, especially on a site where screening is switched off.

**1:10 · Match the start date**

Enter the same day for From and To. These dates use when the response began, and the last day is included. Someone who started yesterday and submitted today could fall outside this filter.

**1:23 · Check the matching count**

Four active describes our filter choices. Down in the list, the matching count is three. All three have Unknown language in this exercise. Let's spot-check the first response before exporting.

**1:38 · Keep one record separate**

The right pane belongs to the selected visitor. The PDF link here downloads that single response. Keep an eye on which pane you're using when someone asks you for a report on the whole workshop.

**1:51 · Verify an actual answer**

Scroll down in the detail pane. The visitor selected Recording and rated the workshop six. We can check the exported comment against their request to open the Q and A earlier.

**2:04 · Choose a CSV layout**

Open the small arrow beside Export CSV. This survey has no Likert statements, so I'll download the default layout with one column per question. The other choice splits Likert statements into separate columns.

**2:20 · Reconcile the download**

I counted three data rows below the header in our downloaded file. Reopening Filter shows exactly how we got there. Reset will bring back the original list without changing the file we already saved.

**2:33 · Find the missing row**

There it is, the partial response at the top. It belonged to the survey the whole time. Next time a download looks short, compare the survey title, active filters and matching count before you export again.

**2:47 · Quick check**

Which record disappeared when we filtered for Complete?

**2:54 · Check your reasoning**

The partial visit. The partial visit never reached submission, while several selections can still belong to one completed record.

</details>
