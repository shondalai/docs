---
title: "6. Design member types"
sidebar_label: "6. Design member types"
description: "Give mentors and photographers different profile questions. Check which types a new member can select and where a fallback applies."
hide_table_of_contents: true
---

Should a mentor be able to do more than a photographer? Give mentors and photographers different profile questions. Check which types a new member can select and where a fallback applies.

<VideoPlayer id="SC06" />

## Practise on a test site

Create Reader and Organiser profiles for a library. Compare a new account with an existing reader and check group roles separately.

Download the <a href="/files/sociable/SC06-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Configuring User Profiles](../configuring-multiple-profiles-in-sociable.md)
- [Profile Assignment Rules](../profile-assignment-rules.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · One name, two jobs**

Ravi loves teaching photography. If he picks Mentor on his profile, should he suddenly be able to approve other people's posts? Asha wants photographers to describe their cameras. Mentors need a different question. Which skills can they teach on a Sunday walk? We'll give people different introductions. We'll keep their Joomla group memberships exactly the same and check which questions and actions change.

**00:33 · Read the type list**

Open Profile Types in Sociable administration. Our installation has four entries. Find Creator, Personal, Professional and Default. Notice the columns for field groups, user selection and status. In this sample, Default is published, yet the User Selectable column says no. Publishing makes a type available. User selectable controls whether members can choose it.

The default gives registration a fallback when no earlier match wins.

**01:10 · Plan the questions first**

Open Profile Fields. Our practice copy has no custom fields yet. Giving a profile type a name won't create a camera question for it. Return to Profile Types, switch to Field Groups and choose New Field Group. Create Equipment, then Teaching. Check their saved status. Sketch two lines on paper.

Connect Equipment to Photographer and Teaching to Mentor. Each line is a choice we'll make in a type editor.

**01:49 · Make the two types**

Back on the Profile Types tab, choose New Profile Type. Enter Photographer, give it a short description and turn on User selectable. Choose Equipment under Field Groups. Leave Default profile type unchecked and save. Check the new row and publish it if necessary. Repeat for Mentor, attach Teaching and leave User selectable off.

Confirm Mentor is published. We'll use an assignment rule for it in the next lesson.

**02:27 · Try the member side**

Sign in as an existing test member. In Settings, open Profile and find Profile Type. Look for Photographer among the available choices. If Mentor is missing from that list, consider why. You left user selection off deliberately. Check publication and selection separately before changing anything. Choose Photographer. Save changes, reload and inspect the selected type.

An empty Equipment group still has no questions to show.

**03:05 · Who gets the fallback?**

Now use a fresh registration with no invitation or matching rules. Keep the original Default type published and non-selectable for this test. The sign-up form can submit a type automatically. A submitted, published, selectable type takes priority, even if the member never picked it by hand. With no earlier match, registration uses the published default, or the first published type in order.

Find the new account under Users and check its saved profile.

**03:41 · Test a library club**

Create Reader and Organiser types for a library. Make Reader selectable and reserve Organiser for assignment. Keep both accounts in the same Joomla group. Use one new account and one existing reader. Record the available choices, save a change and reopen each profile. Try the same group action with both.

If only one can approve a request, check that person's group role and permissions before crediting the profile title. Which questions should each person answer?

</details>
