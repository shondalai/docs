---
title: "3. Give the club a front door"
sidebar_label: "3. Give the club a front door"
description: "Give visitors a route from a Joomla menu to Framewalk. Compare what a guest and a member find in two content languages."
hide_table_of_contents: true
---

Can a visitor find Framewalk without a copied link? Give visitors a route from a Joomla menu to Framewalk. Compare what a guest and a member find in two content languages.

<VideoPlayer id="SC03" />

## Practise on a test site

Create a gallery menu link for the whole community and a second link to the curator’s profile. Test each as a new visitor.

Download the <a href="/files/sociable/SC03-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Menu Setup](../getting-started-guide-for-sociable.md#menu-setup)
- [User Profiles](../overview.md#user-profiles)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · Can Meera find us?**

Meera wants to join Sunday's photo walk. Asha sent her the Framewalk home page. Where should she go next? Try it yourself. Start on your practice site's home page, signed out. Can you reach the community without pasting a special address? We'll give visitors one obvious place to start.

Then we'll check what happens when the club asks them to sign in.

**00:31 · Add a community link**

In Joomla administration, open Menus. Pick a menu that already appears on your home page. Add a new menu item called Community. Open the menu item type selector, expand Sociable and pick Activity Feed. Leave User ID blank for the club's general feed. Publish the item with Public access and save.

In a fresh guest window, use that menu. Look for the feed, or a request to sign in.

**01:05 · Choose the destination**

Want prospective members to explore clubs instead? Use Groups List for the directory. Single Group needs a particular group's slug. For a calendar of choices, try Events List. Single Event points to one event. Open the saved link to check which destination you got. For a link to Asha, choose User Profile and enter her profile handle.

A blank handle points to the signed-in member's own profile.

**01:37 · Make the site recognisable**

In Sociable Settings, open General. Set Site Name to Framewalk and give it a short description. Try Sunday photography walks in Hyderabad. Choose Kolkata for the timezone and pick a date format. Save Changes, then reload the settings page before you check the site. Check a dated item in the member window too.

Some display code reads older settings, so confirm the actual date and time your members see.

**02:12 · What does a guest see?**

On your practice site, turn Require Login off and save. Open Community as a guest. In our lab, the public invitation was visible. Before changing anything, try a link to Notifications. Will that open too? Personal destinations like Notifications still ask guests to sign in. Turn Require Login on, save, then revisit Community signed out.

Expect a login request. Sign in and check where you land.

**02:48 · Two languages, three posts**

Imagine English and Telugu announcements. Publish both Joomla Content Languages, including your site's default. Enable Language-aware community content in General. Create three public test posts. Label one English, one Telugu and one shared. Give each a different title or opening line. Filter discovery to Telugu. Which two belong?

Telugu and shared. Switch to English and compare. A language label doesn't translate the text.

**03:30 · Your turn at the gallery**

A gallery needs a volunteer directory and a link to its curator. Start with the curator. Which menu type takes you to a named person? Create a User Profile link with your test curator's handle. Copy the profile link, sign out and try it again. Record any sign-in request.

Compare that result with the gallery's Community menu. Check the final destination after login. Restore the original access and language settings.

</details>
