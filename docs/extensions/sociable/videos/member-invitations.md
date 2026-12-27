---
title: "19. Invite the first members"
sidebar_label: "19. Invite the first members"
description: "Test an invitation in two browsers. Check the use counter, registration handoff, expiry and recipient restrictions."
hide_table_of_contents: true
---

Can a one-use invitation be used twice? Test an invitation in two browsers. Check the use counter, registration handoff, expiry and recipient restrictions.

Keep outgoing mail in a private test inbox.

<VideoPlayer id="SC19" />

## Practise on a test site

Prepare two darkroom invitations. Give one an expiry date and bind the other to a test address. Compare the status of each.

Download the <a href="/files/sociable/SC19-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Authentication Settings](../getting-started-guide-for-sociable.md#authentication-settings)
- [Setting Up Referrals](../enable-referrals-in-sociable.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · One ticket, two browsers**

Ravi forwards his invitation to Meera. The club offered one place. Which browser gets it? Before you answer, separate two questions. Can someone register on this Joomla site? And did this particular invitation assign their profile? Choose a practice profile type that differs from the usual default. Otherwise even a failed invitation could look like a success.

**00:30 · When the buttons are grey**

Open Invitations under Outreach. On this practice site, both creation buttons are dimmed. Read the message across the middle. In Joomla, open Users, then Options, and find Allow User Registration. Change it only on your isolated practice site. Check Sociable's registration settings too. Return to Invitations and reload.

A colleague who can see the list may still lack Create permission. Editing and sending require Edit.

**01:09 · Build a test invitation**

Find a published type for the experiment. In Invitations, choose New Invitation. Set Profile Type to the one you just identified. For a personal invitation, enter Ravi's test address. A blank address creates a generic link. Use the generic version for our two browser experiment. Set Max Uses to one, choose a future expiry and keep Active selected.

Add a short internal note and save. Zero means unlimited uses.

**01:46 · Predict the counter**

Read the Usage column. The first number is the recorded use count. The second is the maximum, or an infinity sign for unlimited. Use Copy Link without displaying the address. Open it in a clean browser profile. Pause here. Should opening a page consume the ticket? The count depends on assignment by invitation.

Choosing an eligible profile type yourself has priority. Leave that choice alone where the form allows it.

**02:24 · Follow the handoff**

Complete registration as a new test member. Return to Sociable Users, locate that account and check the saved type. Then check Usage again. The link carries an invitation value. The registration handler expects a token or a session value. This form may miss that handoff. If Usage reaches one out of one, retry with Meera in another browser.

The exhausted invitation cannot assign the type again. Ordinary registration might still work.

**03:01 · Manage a second batch**

Once registration is available, choose Bulk Invite. Enter one test address per line. Review invalid entries and check each creation result before retrying. Creating records and sending mail are separate steps. For an addressed invitation, use Send Email only with local mail capture. Verify the intended recipient. If a link leaks, Regenerate Token replaces its secret.

It keeps the use count and expiry. Check the old link privately before distributing the replacement.

**03:43 · Try a darkroom workshop**

Prepare two invitations for a darkroom workshop. Give one an expired date. Give the other a future date and one allowed use. Bind the second invitation to a test address. Try a different address first, then the matching one. Use fresh accounts and record each assigned type. Compare Expired and Exhausted in the status filter.

A date and a count tell different stories. Keep the results, and leave the links off your worksheet.

</details>
