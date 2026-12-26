---
title: "20. Create a clean audience"
sidebar_label: "20. Create a clean audience"
description: "Create a contact group, inspect a four-row CSV and reconcile the contact counts after a failed import."
hide_table_of_contents: true
---

Create a contact group, inspect a four-row CSV and reconcile the contact counts after a failed import.

<VideoPlayer id="CS20" />

## Guides for this lesson

- [Contacts & Groups](../contacts-and-groups.md)
- [Invitations & Campaigns](../invitations-campaigns.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Four rows. How many new contacts?

**0:07 · Start with an empty directory**

Our workshop crew needs a mailing list. Open Contacts under Audience and notice both the empty table and the count beside All contacts. Choose the plus beside Lists.

**0:20 · Give the list a purpose**

Call this list Harbour Night crew. A name that describes the audience will help you recognise it when you prepare an invitation. Create the list.

**0:29 · Add one person**

I selected our new list. Its count is zero, so let’s enter one fictional crew member with Add contact. Watch what happens to that count.

**0:39 · Try just a name**

Mira Shah has a name but no email address yet. Save stays unavailable. Phone and company are optional, so I’ll add just a company for a search later.

**0:53 · Watch the list choice**

The address now uses our fictional practice domain. Notice the crew button under Add to lists. I’ll leave it unselected for this first save.

**1:05 · Find the missing contact**

Did Mira disappear? All contacts shows one, but the crew still shows zero. The list filter controls what we see. Open All contacts.

**1:16 · Read the membership column**

Here is Mira, with a dash under Lists. We already have the right address, so edit the existing contact with the pencil on the right.

**1:26 · Assign the crew**

Select Harbour Night crew under Add to lists. This is the choice we missed. Save the same contact with the new membership.

**1:37 · Check both counts**

Back in the crew, one person appears in both counts. We have one record with one membership. Open Import CSV to bring in the rest.

**1:49 · Prepare a small file**

Choose a file or paste comma separated rows. Include a header with email and either a single name or separate first and last names. Pick a destination list explicitly.

**2:02 · Predict the result**

Four data rows appeared. Ari occurs twice with different email capitalisation. Record four, counting the header, is Sam’s invalid address. I’m keeping that error in this practice run.

**2:15 · Recognise a failed request**

This training server reports a database error about prepared statements. That’s separate from Sam’s validation warning. There is no import summary. Cancel and check the directory before retrying.

**2:28 · Recover one valid address**

After reopening Contacts I still found just Mira. For this tiny list I’ll add Ari manually, once, and select the crew before saving.

**2:39 · Keep the bad row out**

Jo also has a usable address, so I’ll add Jo to the crew. Leave Sam out until someone can supply a valid address.

**2:47 · Reconcile the directory**

Jo, Ari and Mira are all here. Now we can test duplicate handling safely. Open Import CSV again and paste exactly the same four rows.

**3:00 · Try the same file again**

The preview still flags Sam. Can you predict what happens to both versions of Ari and to Jo, now that their addresses already exist?

**3:10 · Read the actual counts**

Zero imported, three skipped, one failed. Both spellings of Ari’s email matched the existing address, and Jo was already present too. Sam is the failed row.

**3:22 · Filter before exporting**

Search for Lantern inside the crew. Two contacts match even though only one is checked. Export CSV uses all matches across pages, so check the filter before exporting.

**3:36 · Quick check**

Two match, one is checked. How many export?

**3:44 · Check your reasoning**

Both matches. Export uses the list and search filters across every page, regardless of row selection.

</details>
