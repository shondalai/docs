---
id: quillthreads-changelog
title: Changelog
sidebar_label: Changelog
sidebar_position: 17
---

# Changelog

Release notes for QuillThreads. The newest version is always at the top. You can update from within Joomla at **System → Update → Extensions** whenever a new release appears.

## [1.2.1] - 2026-12-23

### 🚀 Added
- Add Serbian Latin translations across QuillThreads and its bundled extensions

### 🐛 Fixed
- Prevent incorrect missing Core library warnings during installation
- Remove the component and Latest Comments module when uninstalling QuillThreads
- Include shared articles when the current site language is unavailable in Content Languages
- Clarify how minimum submit time affects guest comments
- Display the correct moderation status in long discussions
- Show attachment upload errors and allow retries without reposting comments

## [1.2.0] - 2026-12-08

### 🚀 Added
- Added current-language filtering to the Latest Comments module
- Added article-language filters across the admin views and exports

### 🐛 Fixed
- Allowed subscription confirmation retries and reported email failures
- Validated required privacy consent before accepting guest comments
- Enforced guest posting limits across all IP storage settings
- Used Joomla plural rules for summary counts
- Clarified dashboard report counts and sorting labels
- Corrected moderation, AI usage and licensing guidance
- Updated Smart Search after language/access changes, moderation, deletion and anonymization
- Fixed filtered counts, pagination and export consistency

## [1.1.4] - 2026-10-24

### 🚀 Added
- Used Shondalai email queue service for sending emails
- Enhanced dashboard user experience
- Added native comment tools, videos and avatars

### 🐛 Fixed
- Fixed Captcha plugin so reCaptcha no longer shows on registration page
- Fixed missing Process email queue schedule task
- Replaced hardcoded admin text with Joomla translations
- Improved emoji picker layout and feature settings
- Fixed hardcoded language strings in admin dashboard

## [1.1.3] - 2026-09-27

### 🚀 Added
- Add AI credit balances to all component admin dashboards
- signed up for new-comment emails. Now the comment is still posted, the
- does, so a member can no longer sign up for new-comment emails on an item
- New AI feature - On-demand translation
- New AI feature - Reply drafts and highlights
- New AI feature - Discussion insights
- New AI feature - Two-tier comment screening
- Move permissions button to settings page
- New captcha plugin to support guest comments

### 🐛 Fixed
- Fix minor security, notifications, storage cleanup, imports, and UI issues; add regression tests
- reaction settings on the server and fixes author emails for non-article
- Email notifications are not sent even they are in queue
- Adding missing language strings
- Fixes for dark mode compatibility

### 🔒 Security
- Only subscribe commenters who are allowed to subscribe
- Show comments under the item they belong to
- Only allow subscribing to discussions the member can see
- Close abuse and permission gaps in the comments API

## [1.1.1] - 2026-09-20

### 🐛 Fixed
- Email notifications are not sent even they are in queue

## [1.1.0] - 2026-09-19

### 🚀 Added
- New AI feature - On-demand translation
- New AI feature - Reply drafts and highlights
- New AI feature - Discussion insights
- New AI feature - Two-tier comment screening

### 🐛 Fixed
- Adding missing language strings

## [1.0.6] - 2026-08-18

### 🚀 Added
- Move permissions button to settings page

### 🐛 Fixed
- Fixes for dark mode compatibility

## [1.0.5] - 2026-07-20

### 🚀 Added
- Introduced captcha plugin to enable guest comments

## [1.0.4] - 2026-07-15

### 🚀 Added
- Provided templates for importing comments from CSV and JSON files

## [1.0.3] - 2026-07-15

### 🚀 Added
- Enabled editing comments from admin comments section
- Introduced feature to archive comments
- Provided CSS class hooks on all elements for UI customization
- Included option to hide user avatars in comment threads
- Supported importing Komento comments

### 🐛 Fixed
- Supplied missing language strings
- Resolved issues with dark mode in admin area
- Prevented uninstall of dependencies if other extensions use them
- Updated build package id for proper uninstall support

## [1.0.2] - 2026-07-06

### 🚀 Added
- Added import from GPS Tools comments system
- Added SDK for third-party components to integrate comments support
- Showed source type on comments page
- Added device detection support
- Improved admin dashboard
- Added initial project files

## [1.0.0] - 2026-06-28

The first public release. QuillThreads launches as a complete, modern comments system for Joomla 5 and 6 articles.

**Reading and posting**

- Threaded or flat discussions with a configurable nesting depth.
- Up and down voting, optional emoji reactions, and @mentions.
- Sort by newest, oldest, or top, with page-by-page loading and full-thread search so busy articles stay fast.
- Light, dark, and automatic theming, plus an accent colour you can match to your brand.
- Guest or registered-only commenting, in plain text, Markdown, or limited HTML, all sanitised.
- A per-article edit window, length and link limits, and a strict link policy.
- Server-rendered first paint for SEO, with a no-JavaScript fallback.

**Moderation**

- A dashboard, a full comments list with filters, and a focused review queue.
- One-click and bulk approve, feature, pin, unpublish, spam, and trash.
- A spam score on every comment and per-comment review with signals and an audit trail.
- Hold rules (everything, guests, first comment, or none), auto-approval for trusted users, hold-on-links, and auto-unpublish on reports.
- Reader reporting with configurable reasons.
- Bans by keyword, email, or IP.

**Anti-spam**

- Honeypot and dwell-time checks, per-author rate limits, blocked words and link domains, and optional CAPTCHA for guests.

**AI moderation (optional)**

- Spam and toxicity scoring through the Shondalai AI service, with optional auto-hold.
- On-demand "Review with AI" in the admin, and public discussion summaries for long threads.
- A background scan task for efficient, batched scoring.

**Privacy**

- Consent prompts, encrypted commenter emails, configurable IP storage and retention, and a privacy plugin for Joomla data export and removal.

**Notifications**

- Moderator and author notifications, reader subscriptions to articles and replies, and fully editable, branded email templates with a live preview and test send.

**Migration**

- Import from JComments, Akeeba Engage, and CSV or JSON, with a dry-run preview, idempotent re-runs, and orphan detection.
- An extensible adapter framework for onboarding other systems.

**Included in the package**

- The component, content plugin, latest-comments module, Smart Search plugin, privacy plugin, scheduled task plugin, and the shared Shondalai Core library.

---

For help with any release, see [Troubleshooting](./troubleshooting.md) or write to support@shondalai.com.
