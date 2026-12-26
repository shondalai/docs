---
title: "19. Profile links, avatars and providers"
sidebar_label: "19. Profile links, avatars and providers"
description: "Trace a profile link and an avatar independently across accounts."
hide_table_of_contents: true
---

Trace a profile link and an avatar independently across accounts.

<VideoPlayer id="CF19" />

<img src="/img/cjforum/videos/CF19.jpg" width="1280" height="720" alt="" />

## Practise on a test site

Where does the picture come from?

1. Record both provider settings
2. Open a profile as a peer
3. Compare its link and image

A profile link can work while an image still uses a fallback. Verify the actual account, template and provider before diagnosing a cache issue.

Download the <a href="/files/cjforum/CF19-practice.zip" download>practice pack (ZIP)</a> for the worksheet, three questions, answer key, transcript and English captions.

## Related lessons and guides

- [CjForum for Joomla · 18. Choose a public identity](./choose-a-public-identity.md)
- [CjForum for Joomla · 51. Audit optional integrations](./audit-optional-integrations.md)
- [Profile System SDK Quick Start](../sdk-profile-quick-start.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**Two clues on one card**

Arun clicks Mira's name and lands on her profile. Her picture still shows the letter M. Did the profile link choose that picture? Here's the clue. Arun can see Mira's contributions and Follow button.

That tells us which profile opened. We still need to check the picture separately.

**Test the destination**

In CjForum settings, open User Profiles, then Links and S E O. Start with Enable Profile Links. On a directory that guests can read, compare the guest choices for login and registration.

With guest links disabled, check whether the name is clickable at all. Now sign in again and inspect Profile URL Target. Does clicking open the profile in a new tab? No Follow is a link attribute.

It doesn't give a visitor permission to read a profile. Test the actual destination, including any friendly URL setting.

**Find the image source**

Next, open Avatars and check Avatar System. Our recording uses local initials for external image requests, so these pictures cannot confirm an outside provider. Compare Default Avatar Size with Maximum Avatar Size.

These values describe image dimensions. A particular template can request its own size. Check the online indicator on the page you're actually using. For Gravatar, verify the fallback image and rating with a test account.

Now compare the Profile System under Integrations. Write down the profile provider and avatar provider separately.

**Check the same account twice**

Performance includes a profile cache switch and timeout. Compare a fresh visit with a repeat visit. Verify the expiry before promising a particular refresh time. One last trap. Social Sign-in lists provider fields.

Their presence alone doesn't establish a working login. Keep real credentials out of this exercise.

**Your turn**

On a test site, compare one rider's directory card and profile. Record the link destination and the picture separately. Which one changed after a refresh?

</details>
