---
title: "7. Ask for a useful introduction"
sidebar_label: "7. Ask for a useful introduction"
description: "Build a useful choice field, place it on the form and compare the values visible at registration, during editing and on a profile."
hide_table_of_contents: true
---

Which camera question belongs on the form? Build a useful choice field, place it on the form and compare the values visible at registration, during editing and on a profile.

<VideoPlayer id="SC07" />

## Practise on a test site

Ask a drawing student to choose a medium. Change the answer and check which details a visitor can read.

Download the <a href="/files/sociable/SC07-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Configuring User Profiles](../configuring-multiple-profiles-in-sociable.md)
- [Profile Assignment Rules](../profile-assignment-rules.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · A question worth asking**

Asha has two phone tripods for Sunday's walk. How can she find out who might need one without asking every member for a camera model? Ask for a camera category. Offer Phone, Camera and Undecided. That last option lets a beginner answer even when they haven't chosen yet.

We'll put this question on the sign-up form, change one answer as a member and check what a visitor can see.

**00:31 · Build the choice**

Open Profile Fields and select New Field. Choose a single select field and place it in Equipment, the field group we created for photographers. Use camera as the field name. For the label, ask, What will you bring? Give members a hint that any camera is welcome. Enter one option per line.

Type phone in lowercase, an equals sign, then Phone with a capital P. Repeat for Camera and Undecided.

**01:12 · Put it on the right form**

Choose a default privacy level. Enable Required field, Show on registration and Published. Save and reopen the field. Check that all three options survived. In Profile Types, edit the published default. Attach Equipment as well as keeping it on Photographer. Registration starts with fields for the default type.

What if no mapped registration questions qualify? The form can fall back to all published registration fields. Leaving a group unmapped won't protect a sensitive answer.

**01:57 · Test three different views**

Use a guest registration on the practice site. Leave the camera question empty and try continuing. Check the warning, choose Phone and complete registration. After activation, open Profile in member Settings. Compare the questions for types with different field groups. Return to Photographer and change Phone to Camera.

Save, reload and inspect About from another account. Record the saved choice and what that viewer can actually read. Check field privacy if they differ.

**02:40 · Which controls really appear?**

The server recognises eighteen types. In Edit Profile, try text, longer notes, email, web addresses, numbers and dates, then select, radio and checkbox choices. Multiple selection has options in administration. Test whether members can actually pick two answers and reopen both before offering it for a workshop. For date and time, phone, country, timezone, file, image, colour and boolean, inspect the real form first.

Registration can fall back to plain text.

**03:28 · Who becomes a mentor?**

Keep Default non-selectable. Under Assignment Rules, choose New Rule. Pick Email Domain, enter studio dot example, target the published Mentor type and publish the rule. Use two test addresses with local mail capture. Register one from that domain and one from elsewhere, without invitations or competing rules. Check both saved types.

Expect Mentor for a match and the default otherwise. A submitted selectable type or a valid invitation with a type can win first. Priority orders rules within a category.

**04:10 · Build a workshop form**

For a drawing workshop, create a required choice between pencil and charcoal. Map the group, test a blank answer, then save one medium. Change the medium and check it as an outsider. If you try a field-based assignment, confirm the stored type. The form sends field identifiers, while matching expects names.

Password sign-up passes no Joomla groups into this initial decision. Test group and custom rules separately before relying on them. Unpublish the practice field to keep its data.

</details>
