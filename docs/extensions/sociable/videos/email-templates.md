---
title: "17. Make email recognisably yours"
sidebar_label: "17. Make email recognisably yours"
description: "Choose an invitation template and language. Compare the preview, saved version and message captured in a test inbox."
hide_table_of_contents: true
---

Why did the preview change while the actual email stayed the same? Choose an invitation template and language. Compare the preview, saved version and message captured in a test inbox.

Keep outgoing mail in a private test inbox.

<VideoPlayer id="SC17" />

## Practise on a test site

Prepare a disposable translation for a library invitation. Reopen it before testing and reset only that copy afterwards.

Download the <a href="/files/sociable/SC17-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Email Templates](../getting-started-guide-for-sociable.md#email-templates)
- [Notification Settings](../getting-started-guide-for-sociable.md#notification-settings)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · The preview had our name**

Imagine an invitation with the perfect Framewalk subject. The recipient still wonders who sent it. The sender name belongs to the whole website. Let's work through the registration invitation. We'll check the subject in Email Templates, then check the sender in Notifications. Use a disposable copy with all outbound mail captured locally.

If that's unavailable, stop at preview. Keep addresses and invitation links out of your recordings.

**00:33 · Choose the right invitation**

In Sociable, open Email Templates. Look under System for Registration Invitation. Group Invitation is for joining a group after someone has an account. Open the editor. Note the default entry, then select a test language. Keep a copy of the original subject and body before changing anything. Try the words, join us at, followed by the site name placeholder.

Copy the exact token, including the braces, from the supported variables. Save this language version.

**01:12 · Read the rendered message**

Use Preview from the editor. Look for the sample name where the token used to be. Still seeing old wording? Check the selected language and save again. Read the body as a new member. Can they identify the profile type? Keep the invitation link placeholder intact. Check the button text without opening a real link.

For an enabled template, Sociable looks for a published language match, then the shared default and finally the supplied file. Compare two language previews to see which text you get.

**01:53 · Who appears in the inbox?**

Open Settings and choose Notifications. Find Sender Identity. From name is the display name. From address and Reply-to have separate jobs. Reply-to directs a reader's answer. Admin notification address is for administrative notices. If sender details are empty, check the site's Joomla mail settings. Under Email Branding, review the logo, header and footer.

Shared styling wraps body fragments. An existing full HTML document can keep its own layout.

**02:33 · Reopen before you promise**

We tried one change on the Framewalk practice site. We entered Framewalk Demo in From name and selected Save Changes. What would you expect after a full reload? The name came back empty. In this version, the usual settings save leaves out twelve sender and branding fields. We directly tested From name.

Try that reload check on your own copy before announcing a change. Record what persists and compare the sender on a captured message. The preview alone can't settle it.

**03:12 · Two ways to test delivery**

Only with outgoing mail contained, use a test recipient. An empty or invalid address can send the test to the current administrator. Check the destination first. The test sends immediately with sample values. It doesn't pass the editor's language choice. Check the actual subject and sender in your local inbox.

A normal registration invitation goes through the queue. Confirm the invitation is still valid and matches the recipient. Check the queue worker and the captured message separately.

**03:48 · Invite a practice reader**

On a test site, make a disposable language version for a library club. Put the club name in the subject and keep the registration link in the body. Compare your preview with the captured HTML email if available. There's a supplied plain text example too. Check the actual message before claiming it contains both formats.

Reset only the disposable translation. Reopen that language and read the subject aloud. Can you explain which fallback wording now appears and why?

</details>
