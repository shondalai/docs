---
title: "5. Let the right people register"
sidebar_label: "5. Let the right people register"
description: "Trace a closed registration page through the sign-up controls, form validation and account activation. Compare the password and social sign-in routes."
hide_table_of_contents: true
---

Why does the sign-up page say no? Trace a closed registration page through the sign-up controls, form validation and account activation. Compare the password and social sign-in routes.

Keep outgoing mail in a private test inbox.

<VideoPlayer id="SC05" />

## Practise on a test site

Plan a reading club with password registration. Check one provider’s prerequisites before testing social sign-in with an authorised client.

Download the <a href="/files/sociable/SC05-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Authentication Settings](../getting-started-guide-for-sociable.md#authentication-settings)
- [Setting Up Social Login](../setting-up-social-login-in-sociable.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · A closed sign-up desk**

Meera can see Sunday's invitation. When she tries to join, the site says new account registration is disabled. That's exactly the message our fresh practice site gave a guest. Before reinstalling anything, check three switches for password sign-up. Use a private test site with fictional accounts. Capture mail locally, keep test passwords off screen and note the existing registration policy.

**00:34 · Check all three switches**

In Joomla Users, open Options. Find Allow User Registration. If your practice community should accept new accounts, turn it on and save. In Sociable Settings, open Profiles and look for Allow Registration. Turn that on too. Leave Require Admin Approval for our activation test. Refresh the signed-out registration page.

If it still refuses new members, don't keep changing Profiles. There's a third switch in Authentication.

**01:11 · Choose the sign-up route**

Enable Override Registration for the Sociable password form. When it's off, Sociable won't accept that registration, even if Joomla allows new accounts. Save Changes. Check the Sociable System plugin in Joomla. With overrides enabled, it can redirect Joomla's own login and registration pages to Sociable. Review Login Redirect and Registration Redirect separately.

Try opening a personal page as a guest. After login, a valid return address can take priority.

**01:52 · Break the form on purpose**

Back on Register, enter a test email and a two-letter username. Try continuing. Now use three or more letters and a unique name. Enter a strong test password of at least eight characters and confirm it. Continue to Profile. Check the suggested name and handle. Fill the required fields.

On Finish, check where the terms and privacy links lead. Read the agreements and review the audience and email choices before submitting the test registration.

**02:32 · Will she get straight in?**

Imagine Joomla normally activates accounts immediately. Would Meera still get straight in if Sociable required admin approval? Pause and decide. The approval switch forces the administrator activation path. Otherwise, Joomla's activation choice applies. An account awaiting activation starts blocked. Without activation, Sociable attempts automatic login. With activation, expect the login page.

Check the account and local inbox separately before assuming mail arrived.

**03:10 · What did the form save?**

Once signed in, open member Settings and compare the name, handle and any uploaded photo. Then inspect Privacy and Notifications. In this version, the form checks agreement, but its registration request leaves out that checkbox, the overall profile audience and the email preference. Set the desired privacy and notification choices again. Save and reload.

Don't use the Finish screen alone as evidence of stored consent.

**03:51 · Try a second entrance**

A reading club accepts password registration but wants social login too. Try one allowed sign-up, then disable a single switch and retry as a guest. For Google, Facebook or Apple, check the provider switch, credentials, callback address and Sociable Authentication plugin. A button alone proves very little. Only test a provider with an authorised test client.

Record the final page, account state and saved preferences. Restore the club's original registration policy.

</details>
