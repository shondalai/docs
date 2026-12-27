---
title: "2. Install Sociable on a clean Joomla site"
sidebar_label: "2. Install Sociable on a clean Joomla site"
description: "Check the installed package, enabled plugins and starting profiles before inviting anyone to register."
hide_table_of_contents: true
---

Which parts of the package actually switched on? Check the installed package, enabled plugins and starting profiles before inviting anyone to register.

The lesson shows the browser route alongside the results of a clean command-line installation.

<VideoPlayer id="SC02" />

## Practise on a test site

Keep one signed-out window open. Compare what a visitor can do there with the accounts an administrator can add.

Download the <a href="/files/sociable/SC02-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Installation](../getting-started-guide-for-sociable.md#installation)
- [Modules and Plugins](../sociable-modules-and-plugins.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · Ready for Ravi?**

Joomla has accepted the package. Ravi tries to join Framewalk, and the door is still closed. Did we miss a step? Let’s separate three questions. What did Joomla install? Which parts switched on? And can someone actually join? Use an empty practice site with a backup. We’ll follow the same checks we used for the photography club in Hyderabad.

**00:31 · Check the package**

Start with System Information in Joomla. The full package checks for Joomla five or later, and PHP eight point two or later. Take the full Sociable package. Open System, find Extensions under Install, and choose Upload Package File. Select the complete zip, still compressed. Let the installer finish and read any warnings.

Our practice install used the command line. We’ll verify the result inside Joomla.

**01:07 · Match the installed rows**

Under System, open the extensions manager. Search for Sociable. Compare the package and component versions. We’re using three point four point one. Clear the search to check the shared core library, the email queue task and the licensing plugin. A Sociable search can miss those names. Find Feed, Members, Groups and Notifications.

Installing a module gives you a choice in Joomla. You still have to publish an instance on a page.

**01:43 · Which ones switched on?**

Here’s a test. When you save a new Joomla user, which plugin should respond? Take a moment to pick one. Open Plugins and search for Sociable. Look for User. On our clean installation, User and Content were enabled. Compare those status icons with yours. System, Authentication, Privacy, Rewards and Task were off here.

Record those states. Enable extra services only when you’ve checked their setup.

**02:19 · Look for the first profile**

On your practice site, open Joomla Users. Add an ordinary Registered user with test details. Keep delivery off while you rehearse. Return to the component and select Users in the sidebar. Search for the person you saved. Compare the name and handle with the account you intended. We found three member profiles for four Joomla accounts.

The existing administrator explains the difference. If your new member is missing, check the User plugin first.

**02:54 · Read the starting data**

Open Profile Types. We found Default, Personal, Professional and Creator. A type can be available even when nobody has chosen it yet. Now check Group Categories. Our site started with six. An empty Groups list can be perfectly reasonable. A category is a place for groups you create later.

Look at the licence status in the administrator sidebar. Ours reported that the manager was unavailable. Check the shared licensing plugin and keep keys off screen.

**03:33 · Try a fresh visitor**

Now open registration in a signed out window. There’s the answer to Ravi’s puzzle. New account registration is disabled on this site. An administrator could add members while visitors couldn’t sign up. Record that distinction before changing registration settings. Try a second club with a new test member.

Write down both versions, the plugin states and the profile you found. Next we’ll give visitors a proper way in.

</details>
