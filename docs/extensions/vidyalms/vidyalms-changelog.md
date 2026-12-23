---
id: vidyalms-changelog
sidebar_position: 100
title: Changelog
---

# VidyaLMS Changelog

All notable changes to VidyaLMS are recorded here. This changelog follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses [Semantic Versioning](https://semver.org/).

## [1.2.1] - 2026-12-23

Learning time that counts YouTube and Vimeo lessons, an easier way in for organization managers, and imports and reports that tell you more. If you use VidyaLMS Pro, update VidyaLMS and VidyaLMS Pro together.

### Free

- Count the learning time of YouTube and Vimeo lessons while the video plays. When the learner pauses it, counting stops after the idle limit in your settings.
- Load the whole page when a learner opens a course in another language on Joomla, so the menu, the language switcher and the page language change too.
- Give screen readers the title of the new page after a learner opens a link.
- Announce the right position when a learner puts an answer in order with the keyboard.
- Choose an access restriction with the arrow keys without adding one at every step. Press Enter or use the Add button to add your choice.

### Pro

- Let organization managers sign in to the administrator area and go straight to their organizations, without the course screens they cannot use. New Joomla installations set this up. On a Joomla site you update, allow Administrator Login for the "Organisation administrators" group in Global Configuration, Permissions.
- Show what happened in an organization in plain words, with names, dates and the newest activity first.
- Warn in the import preview about lessons and questions of an unknown type, and leave them out of the totals.
- Show a failed import as failed in the import history and in System health.
- Make PDF files of wide reports, such as Active learning time. A PDF holds up to 8 pages. For longer reports, choose Excel or CSV.
- Choose conditions and actions of an automation with the arrow keys without adding one at every step.

## [1.2.0] - 2026-12-23

More dependable quizzes, certificates and badges that are easier to work with, and automations, member imports and reports that say what happened. If you use VidyaLMS Pro, update VidyaLMS and VidyaLMS Pro together: an older Pro can refuse some certificates made with this version.

### Free

- Save the marking and timing rules of a quiz reliably, and keep the rules set on one screen when another screen is saved.
- Save forward-only quizzes one screen at a time so no answer is lost, and give learners a clear way out when an answer cannot be saved.
- Keep right answers hidden after you change who may see the results.
- Stop instructors from saving score conditions that can never be met, and say more clearly why a lesson is not open yet.
- Show the learner's name instead of a number on individual access exceptions.
- Keep a copy of the issuer's logo on new certificates, so replacing the picture does not change earlier ones.
- Refresh the wording of the standard certificate after you update a translation.
- Correct course links and canonical addresses on multilingual Joomla sites.
- Show the VidyaLMS blocks with their real styling in the WordPress editor.
- Correct misleading messages about notifications, privacy and file uploads, and improve translations and plural forms.

### Pro

- Print the signer's name and role on certificates.
- Choose the logo and signature of a certificate from your files, see the settings next to the page, and let each design check name the element it is about.
- Link certificate templates in several languages, so each learner gets the one in their preferred language.
- Count only certificates in the status of a reissue.
- Add a picture to a badge, create one without a technical key, choose learners by name when you award it, and reach every award.
- Show learners the picture and description of their badges, and name the continuing education fields they fill in.
- Open the invitation, organization and AI activity pages again. They showed the achievements page, so nobody could accept an invitation.
- List the lines of a member file that could not be imported, each with its reason, and refresh the member list when the import ends.
- Prevent duplicate courses when an interrupted import is run again.
- Keep to the size limit of a cohort, and show accurate waiting list guidance.
- End automation runs as completed or failed instead of leaving them on Running, and rehearse a rule before you switch it on.
- Choose courses by name in automation rules, and show the action and the learner by name in the result.
- Export reports about one course, and download the file from the Reports page when it is ready.
- Schedule reports with a clock time and the name of the weekday.
- Make random draws pick the questions their conditions describe, choose folders, objectives and authors by name, and set how many questions come from each difficulty band.
- Draw questions that need manual marking only when the teacher allows it.
- Upload the picture of a picture question in the question editor, see it in the learner preview, and save new hotspot questions with default scoring.
- Show the server's reasons when a question cannot be saved.
- Keep the shared Shondalai library and licensing plugin in place when VidyaLMS Pro is uninstalled, because other extensions may still use them.

## [1.1.1] - 2026-12-10

### Fixed

- Include missing course language and catalogue scope files in Free packages and gate Free builds on closure checks

## [1.1.0] - 2026-12-08

### Added

- Improved the SCORM editor with clearer upload controls and completion settings
- Added attempt limits, save retries and instructor access to attempt history
- Saved bookmarks and progress so learners can leave and resume
- Recorded scores, completion, pass/fail results, interactions and time for each attempt
- Added a built-in Pro player using iSpring’s SCORM 2004 interface on Joomla and WordPress
- Added SCORM 2004 ZIP uploads with package validation and private storage
- Added multilingual course settings and Joomla language associations
- Standardized common features across shondalai products
- Added branding editor with live previews, presets and template integration
- Refactored language loading in installer scripts for better reliability

### Fixed

- Allowed authors to save quizzes with default review settings
- Prevented the same seat transfer from moving seats twice
- Applied digest batch limits per recipient and channel so one backlog cannot fill a batch
- Retried interrupted digests without sending duplicate emails
- Marked report exports as failed when the file cannot be saved
- Detected custom Chrome installations and included files VidyaLMS Pro needs for PDF exports
- Clarified template-key search and added tests for translated course and learner summaries
- Aligned AI item-statistic labels with the measures they report
- Gave each seat-return policy a distinct label and explained when a seat can be returned
- Clarified negative marking and corrected the guess-neutral penalty warning
- Fixed plural forms and clarified translations across VidyaLMS Free and Pro
- Fixed and checked uploads, import previews and secure downloads
- Restored private storage on both local sites while preserving existing files
- Fixed importer loading for Free and Pro installations
- Fixed missing titles and descriptions for Achievements, My AI activity, Your organisations

## [1.0.1] - 2026-10-10

Security and privacy release with smaller packages. It carries the fixes from the 5 October remediation, moves PDF rendering to VidyaLMS Pro on Joomla and WordPress, and publishes the free source at https://github.com/shondalai/vidyalms-free.

### Free

- Fix quiz scoring, course visibility, lesson availability and learner progress checks.
- Restrict private downloads, uploads, reports and organisation records to authorised users.
- Improve privacy erasure, retention, background jobs and commerce enrolment reconciliation.
- Harden private storage defaults, import handling and certificate rendering.
- Fix WordPress React 18 forms, multisite lifecycle and package compatibility.
- Correct Joomla installation, upgrade, uninstall and non-SEF link handling.
- Hide experimental database importers from the normal import list.
- Add schema migrations for privacy file deletion, notification retention and unit-scoped imports.
- Queue scheduled report emails reliably, honour their subject and message, and keep their links usable for the report retention period.
- Recheck report scope before returning a saved export after a staff member loses access.
- Verify assignment attachments against their stored bytes, including each assignment's size and file-type limits.
- Erase unattached learner uploads and required-learning records; preserve shared schedules when a staff account is erased.
- Refuse automatic erasure of mixed-learner AI drafts until an administrator reviews the shared text.
- Translate automation labels and allow an unenrolment rule to name the rule whose access it reverses.
- Preserve supported media and readable question text during Moodle imports.
- Recognise localized database duplicate-key errors.
- Issue certificates as HTML documents with a verification code; PDF certificate files and PDF report exports now come from VidyaLMS Pro.
- Keep designs that chose the PDF renderer issuing on sites without VidyaLMS Pro: they are drawn as HTML, and republishing one asks for the Designed certificate renderer.
- Ship smaller packages: the free Joomla and WordPress packages no longer carry the PDF engine or JavaScript source maps, and the WordPress plugin no longer carries a copy of the interface source or bundled translation files. WordPress translations come from translate.wordpress.org.
- Publish the complete free source, including the uncompiled interface and its build instructions, at https://github.com/shondalai/vidyalms-free.

### Pro

- Fix hotspot answer validation, tenant scope, SCIM and authenticated SSO handling.
- Harden AI route scope, credential signing secret references and notification feedback validation.
- Correct update validation, dependency checks and shared licensing lifecycle.
- Hide verified-domain joining when the host cannot supply verified email addresses.
- Require AICore administration permission to configure local AI billing and prevent routes overriding the billing account.
- Let instructors preserve manager-placed restricted questions while saving their quiz, without granting access to further bank items.
- Render PDF certificates and PDF report exports on Joomla and WordPress from Pro, which now carries the PDF engine the free packages no longer ship.
- Isolate PDF debug state from other WordPress plugins.

## [1.0.0] - 2026-10-06

### Added

- First release for Joomla and WordPress, with Free and Pro editions.
- Courses with lessons, quizzes, downloadable resources and practical assignments.
- Learner progress, submission review, grading and certificates.
- Paid course access through EasyCommerce on Joomla and WooCommerce on WordPress.
- Advanced assessments, cohorts, reporting and integrations in Pro.
- Account downloads for both platforms and licensed automatic updates for Pro.
