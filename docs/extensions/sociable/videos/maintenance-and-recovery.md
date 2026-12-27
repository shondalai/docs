---
title: "30. Keep the community maintainable"
sidebar_label: "30. Keep the community maintainable"
description: "Compare a member’s download with a Joomla privacy request. Rehearse a sync, inspect errors and check a restored site."
hide_table_of_contents: true
---

Could you recover this site and explain what was exported? Compare a member’s download with a Joomla privacy request. Rehearse a sync, inspect errors and check a restored site.

Restore into a separate copy and keep the original snapshot intact.

<VideoPlayer id="SC30" />

## Practise on a test site

Restore a matching snapshot to an isolated copy. Check a profile, avatar and restricted post, then record discrepancies and recovery time.

Download the <a href="/files/sociable/SC30-practice.zip" download>practice pack (ZIP)</a>. Start with **exercise.txt** and record your predictions and results in **observations.csv**.

## Related guides

- [Initial User Sync](../getting-started-guide-for-sociable.md#initial-user-sync)
- [Modules and Plugins](../sociable-modules-and-plugins.md)

## Transcript

<details open>
<summary>Read the transcript</summary>

**00:00 · Two very different requests**

Ravi wants a copy of his posts. Asha wants to restore the whole photography club if an upgrade fails. Would one download solve both problems? Choose a practice profile, an avatar, a post with a known audience and one customised points rule. Record what each looks like before anything changes.

Take a recoverable copy of the site files, database and uploads together. Include media stored outside Joomla. Rehearse only on an isolated restoration.

**00:41 · Ravi's personal download**

As a synthetic member, open Settings, then Account. Find Your Data and use the download control. Keep the resulting file private. The member download collects profile details, activities, comments, connections, group memberships and badges. It also collects up to a hundred notifications. List the categories you actually received.

Could you rebuild the club's settings or restore the original image files from this download? Keep the site snapshot.

**01:20 · The Joomla privacy request**

In Joomla, check the privacy plugin for Sociable. Use a practice export request and compare the resulting categories with the member's own download. Look for points, media, event attendance and sent messages where the account has those records. Choose a test member with a known item in each category.

Removal is a separate operation. The plugin checks whether the account created groups or events. A creator can be blocked from removal. Stop at the eligibility check.

**01:59 · Two browsers and one member**

Sign in to the practice account in two browsers. Under Security, identify the current session and choose the other test session for revocation. Reload a protected view in the second browser. Check whether it requests a fresh login. The single session operation refuses to revoke the current session.

Account deactivation and deletion need a password. The confirmation dialogs in this version don't collect one. Don't infer success from closing a dialog.

**02:38 · A rehearsal before sync**

In the administrator, open Maintenance under Settings. Refresh Discovered Files. Compare points, badge and activity definitions with your working rules. Choose Dry Run here. Record proposed creations, updates and errors. A points rule can count as an update before you compare its values. Check your customised rule's value and active state.

A real sync can replace both. Use the restored copy to measure that effect.

**03:18 · Check the first error**

Clear Cache targets Sociable's cache. Rebuild Search Index is a different operation. Before relying on search or audit records, check the installed tables. Record the component and package versions. Legacy preflight checks versions from two point zero point four through two point one point two, plus the database structure.

Use the full package in your rehearsal. If preflight refuses the upgrade, save the first error. Investigate the cause without editing version records to force it.

**03:57 · Restore an exhibition site**

For a gallery club, restore a matched snapshot to another isolated location. Keep outbound mail disabled. Compare member and activity counts first. Open a known profile and its avatar. Compare a restricted post as its author and as an outsider. Finally, inspect the original points rule. Document what matched, what failed and how long recovery took.

If a thumbnail is missing or the audience changed, resolve that discrepancy before scheduling a real upgrade.

</details>
