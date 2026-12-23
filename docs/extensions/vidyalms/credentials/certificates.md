---
title: Design, issue, and verify certificates
description: Create certificate templates, connect them to course completion, and manage issued credentials.
---

Open **Certificates** to work with issued certificates and their templates. A template is the reusable design. An issued certificate is one person's recorded achievement.

<WatchVideo items="E06/1 E10/1" />

## Set the issuer and preserve the logo

Open **Settings → Certificates & credentials** on Joomla or WordPress. In Free, **Manage issued certificates** opens the list of awards. In Pro, **Manage certificates and templates** also gives you access to Certificate Studio.

1. Enter the issuer's name, website and public logo URL. The standard HTML certificate includes the issuer logo automatically.
2. Choose **Save issuer** and check the message below the logo field.
3. If the message says that only the URL is saved, use **Logo copy for HTML certificates** to select a file and save the issuer again. This is particularly useful for a logo hosted on another website.

VidyaLMS can copy an image from the Joomla site's `images` directory or a published WordPress Media Library attachment when the URL points to the original local file. It reads that file when issuing each certificate. Use a PNG, JPEG or WebP file up to 256 KiB, at most 4096 pixels per side and 8 megapixels in total. Use a smaller web copy for a large print logo.

An uploaded copy takes priority. It stays in use until you remove it, upload a replacement or change the issuer logo URL. Custom HTML designs need an image using `{site.logo_url}`. Images placed on a visual design use that design's own artwork.

**What happens to older certificates?** New certificates with an embedded logo retain the image they received. Certificates that already contained only a link still depend on the original file. Keep those files available and use a new URL for a new logo.

## Refresh the standard wording in Free or Pro

The standard certificate keeps the words that were available when it was created. If you have since installed or corrected a translation, you can apply it to future awards.

1. **Joomla** administrators can use the administrator language overrides for the chosen language. **WordPress** administrators can use the VidyaLMS language pack or a translation tool that keeps changes outside the plugin directory.
2. Switch your administration language to the desired language and reload VidyaLMS. Check the language shown under **Settings → Certificates & credentials → Standard HTML certificate**.
3. Choose **Refresh certificate wording**. Check the design name and language, then choose **Replace and publish**. This restores the standard HTML layout and text. If you edited this design in Pro, make a copy first.
4. Complete a test course with a new learner and check the downloaded certificate. Previously issued certificates stay unchanged.

The refresh option appears only for the original standard HTML template while it is the published site default and has no pending edits. If you use a custom design, edit its wording in Certificate Studio. Missing translations may still appear in English. Refreshing does not translate the course title or the public verification page.

### Romanian wording example

The table shows the Joomla administrator language constant, the WordPress translation context in the `vidyalms` domain, and an example translation. Keep both placeholders in the verification sentence so the learner can share the code and address.

| Joomla constant | WordPress context | Romanian example |
| --- | --- | --- |
| `COM_VIDYALMS_CERTIFICATE_AWARDED_TO` | `vidyalms.certificate.awarded_to` | Se acordă prezenta adeverință lui |
| `COM_VIDYALMS_CERTIFICATE_FOR_COMPLETING` | `vidyalms.certificate.for_completing` | pentru absolvirea cursului |
| `COM_VIDYALMS_CERTIFICATE_ISSUED_ON` | `vidyalms.certificate.issued_on` | Data emiterii |
| `COM_VIDYALMS_CERTIFICATE_VERIFY_HINT` | `vidyalms.certificate.verify_hint` | Verificați certificatul folosind codul `{verification_code}` la `{verification_url}` |
| `COM_VIDYALMS_CERTIFICATE_LOGO_ALT` | `vidyalms.certificate.logo_alt` | Sigla instituției emitente |

For Romanian month names, ask your host to enable PHP's **Intl** extension for the website and scheduled tasks.

## Create a template

Free issues a standard HTML completion certificate with a verification code. Learners can download it and print it from their browser. You can manage issued certificates and revoke them when needed.

The design and template instructions below require **Pro**. With Pro, start with a supplied design or create one from scratch. Add the academy name, learner name, course title, issue date, and any verification information needed for your programme. Pro also supplies PDF generation and correction/reissue tools.

Use the designer's content fields for values that change for each learner. Review the design, content, and settings sections. Where the full designer is available, check page size, elements, and layers before publishing.

Set validity and personalized fields only when they are meaningful for the qualification. An expiry date should reflect your actual training policy.

Save before previewing: the preview uses the saved design with sample learner and course information. Check long names and course titles, not only the shortest example.

## Offer several languages for one design in Pro

Suppose your course normally issues an English certificate, but some learners prefer Romanian. You only need to assign the English design to the course.

1. In **Certificates → Templates & customisation**, copy the published design or create a new one. Enter the Romanian text, including the verification instructions and any image descriptions. Set its locale to `ro-RO`, preview it and publish it.
2. Open the English design and select **Settings & validity → Language variants → Add language variant**.
3. Enter `ro` for all Romanian speakers or `ro-RO` for that specific locale. Choose the published Romanian template. Repeat for other translations.
4. Choose **Save template**, then **Publish** on the English design. A saved draft does not change what learners receive.
5. Assign the English design to the course or use it as the site default. Test with learners whose profile languages differ.

VidyaLMS checks the learner's Joomla **front-end language** or WordPress **profile language** at issuance, including scheduled awards. A regional match such as `ro-RO` wins over `ro`. When a matching translation is archived, VidyaLMS tries the less specific language and then the assigned design. Without a match it uses the assigned design. An unconfigured WordPress profile may use the site's language.

The selected translation supplies the published design. The language you entered controls date formatting. The original achievement type and validity rules still apply. Changing a learner's language later leaves earlier certificates alone. To update a translation, edit and publish the linked template. To stop using it, remove the link and publish the primary design again.

For verification QR codes, use a visual design in Pro and keep a readable verification link alongside the code. Native PDF output requires the Pro PDF runtime. Free users can print the HTML certificate or save it as a PDF in their browser.

## Connect it to a course

1. Publish the template revision you want to use.
2. Open the course's **Assessment & completion → Certificates** area.
3. Select the intended template and save.
4. Review the course completion requirements.
5. Complete the course with a test learner and check the issued certificate.

If no default template is published, a settings summary may say so. Create and publish a suitable template, then make the intended course or default selection; the summary itself is not a certificate editor.

## Review issued certificates

Find an issued certificate by learner or course. Check its issue date, status, and verification result. Learners can find their available certificates through their learning or achievements pages.

An issued certificate keeps a snapshot of the details used when it was created. Editing today's template does not silently rewrite every certificate already held by learners.

## Correct or withdraw a credential

Use the supported correction or reissue action when an issued certificate needs replacing. Reissue tools may process a batch as a tracked background job. Review its result before telling holders their replacement is ready.

Revocation, suspension, expiry, and replacement describe different states. Use the state that matches your decision and record a clear reason where requested. Deleting or unpublishing a template is not a reliable substitute for revoking an issued certificate.

## Public verification

The verification page lets someone check a certificate's current public status using its verification information. Keep the configured verification URL reachable when changing domains or menus.

On WordPress, a verification page can use the Certificate verification block or `[vidyalms_certificate_verify]`. On Joomla, use the supplied certificate verification view/menu option. Avoid caching personalized administrative certificate pages as public content.

Developers who need a different rendering method can [add a certificate renderer](custom-renderers.md) with a Joomla or WordPress plugin.

Additional signed formats and badges need their supporting services. See [credits and digital credentials](credits-badges.md). Issuance jobs that remain queued need [scheduler checks](../maintenance/scheduled-tasks.md).
