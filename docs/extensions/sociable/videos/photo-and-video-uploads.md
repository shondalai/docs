---
title: "11. Publish a photo without surprises"
sidebar_label: "11. Publish a photo without surprises"
description: "Test the upload limits with small files. Compare image dimensions, file size and access to the published result."
hide_table_of_contents: true
---

What happens to a large image after upload? Test the upload limits with small files. Compare image dimensions, file size and access to the published result.

<VideoPlayer id="SC11" />

## Practise on a test site

Try three sketches, then post two for friends. Compare the files and the post as a friend and as an outsider.

Download the <a href="/files/sociable/SC11-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Media Handling & Protection](../media-handling.md)
- [Media Handling](../setting-up-activity-streams-system-for-sociable.md#media-handling)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · One photo is missing**

Asha took two photos of the sunrise in Hyderabad. She gets the post online, but only one picture makes it. Where did the other one go? Before trying again, open each file's properties. Write down the format, the size in megabytes and the dimensions in pixels. We'll check what the composer accepts, what the post actually contains, and what happens when someone opens the photograph later.

**00:30 · Prepare a small test**

On a practice site, open Sociable Settings and choose Activities. Record the existing limits. Enable image uploads and set Max Image Size to two megabytes. Set Max Media per Post to two. That's a count. It doesn't give one picture a four megabyte allowance just because the second slot is empty.

Check Allow Video Uploads and set the video size explicitly. Save Changes and reopen Activities. Refresh the member page before testing the new limits.

**01:13 · Find the first rejection**

As Asha, open Feed and choose Photo. Pick a small practice JPEG you own. Look for its thumbnail, remove it, then add it again. Now choose a three megabyte JPEG. Read the notice and count the thumbnails. An oversized original can be rejected before the server gets to resize it.

Export a smaller copy. Select it and check both thumbnails. Add a caption, choose your audience and post. Read any attachment warnings, even if the post succeeds.

**01:53 · Pixels and file size**

Suppose the original is three thousand pixels wide and the file is under two M B. Will it stay that wide after upload? Check the width and height settings. Try a maximum width of nineteen hundred and twenty. Compare the delivered image's dimensions with your original. Measuring its width on the page can be misleading.

JPEG quality affects compression. The size limits can still trigger resizing with compression off. Animated GIFs skip this processing step, so use a still photo here.

**02:29 · Inspect the published result**

Return to the published post as a reader in the selected audience. Count the images. Click one and use the arrow keys to move between them. Zoom in on the edges of the bandstand. Each step adds a quarter, up to three times. Reset the zoom and press Escape.

Try a short silent video you made, in a fresh post. Use Video and a permitted format. Test playback in your readers' browsers after upload.

**03:06 · Who gets the file?**

In administrator Settings, open Storage. Check whether this site uses local storage or Amazon S three. Keep account details and file links private. For protected local uploads, review Protect Media Files and the required server rules with your administrator. Profile and group identity images remain public. Protected local links carry an expiry. The service defaults to one hour.

Amazon storage uses temporary links too. Verify the actual lifetime on your setup.

**03:49 · Your gallery test**

For a drawing club, prepare three small sketches. Try adding all three with the count still set to two. Record where the third one drops out. Post two to Friends. Compare the post as an accepted friend and an outsider. Ask your administrator to verify file access separately on the test site.

Keep the original size, delivered dimensions and reader result together. Record any warnings without copying private links. Restore your upload settings.

</details>
