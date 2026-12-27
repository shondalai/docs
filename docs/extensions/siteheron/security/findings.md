---
title: "Review and resolve security findings"
sidebar_label: "Findings"
description: "Read local security checks, apply an available protection, verify the public site, and reverse a change in Joomla or WordPress."
---

Open **Security → Findings** on the site you want to check. Start here when an Inbox item says **Review security settings**, or after changing the site’s configuration.

## Find the setting that needs attention

1. Choose **Run checks** under **Security review**. Check **Last check** under **Local security checks** before acting.
2. Read the evidence beside each finding. Start with **priority**, assess **review** against the site’s intended behavior, and investigate **unknown** in the site dashboard. An **ok** result covers only the setting observed.
3. Follow the action beside the finding or scroll to **Site protections**. Read the effect, check the website in the confirmation and enter your current CMS password when prompted.
4. Wait for the result. Test the affected feature in a signed-out browser, refresh any relevant caches and choose **Run checks** again. Make one change at a time so you can trace unexpected behavior.

For **File monitoring**, choose **Open Shield** to [compare files](./files.md). For **Sign-in verification**, choose **Set up MFA** or **Manage MFA** for [your account](./mfa.md). For a reported software vulnerability, open [Shield Intelligence](./intelligence.md).

## Choose a protection

<div className="table-wrapper" role="region" aria-label="Available protections" tabIndex={0}>

| Action | Effect and practical test |
| --- | --- |
| **Block MIME sniffing** | Asks the browser to respect declared content types. Visit a public page and verify that scripts, styles and interactive controls still load. |
| **Limit referrer details** | Limits the referring address sent across origins. Test referral analytics and any integration that expects the full page address. |
| **Enable action logging** on Joomla | Enables both Joomla action log plugins. Check access to the logs and retention settings, then verify a routine administrator action appears. |
| **Disable file editors** on WordPress | Restricts the built-in plugin and theme editors for all users, including administrators. Verify a separate way to recover files first. The control leaves normal update permissions intact. |
| **Close public registration** on WordPress | Turns off built-in WordPress signup. Existing accounts and third-party registration forms remain available. Check whether your membership or store workflow depends on default registration. |

</div>

Header controls apply to eligible public HTML responses processed by the CMS. Existing headers, server rules, caches and a CDN can affect what the visitor receives. Check the final response for `X-Content-Type-Options: nosniff` or `Referrer-Policy: strict-origin-when-cross-origin` as appropriate. Check static files and uploads separately with your host.

On a phone, refresh the site and open **Security → Findings**. Expand a protection under **Local security review**, read its effect, then tap **Apply protection** and authenticate. The pairing needs **Security checks** and **Apply security fixes**. A read-only phone can still review the findings.

## When SiteHeron opens CMS settings

- **Joomla** checks debugging, error display, HTTPS enforcement, shared sessions, native MFA group settings and action logging. **Global configuration**, **User settings** and **Action logs** take you to the relevant CMS controls. The MFA check reflects Joomla’s own group configuration.
- **WordPress** checks the saved site and WordPress addresses, debugging, PHP error display, built-in file editors and public registration. Use **Site Health** for diagnostics and **General settings** for the addresses and registration. If the evidence says `ADMIN_REQUIRED` or `WEB_REQUIRED`, run checks again from the administrator dashboard.

Verify the certificate, redirect behavior and proxy setup before changing HTTPS settings. Keep a separate way to regain access. Confirm that production errors go to private logs and public pages show no debug output.

## Undo a change

- **Joomla headers** — In **System → Manage → Plugins → System - SiteHeron Security**, turn off **Prevent MIME sniffing** or **Limit cross-origin referrers** and save. Leave the system plugin enabled for other protections.
- **Joomla logs** — Restore the prior enabled states of **System - User Actions Log** and **Action Log - Joomla** under **System → Manage → Plugins**. Check whether you need to preserve log records before changing retention.
- **WordPress headers or editors** — Open **Tools → SiteHeron Security**, clear the relevant checkbox and select **Save protections**.
- **WordPress registration** — Review the default role, then restore the prior membership setting under **Settings → General**.

Clear affected page caches, repeat the original test and check the dashboard again. Acknowledging an Inbox alert changes its review status. The underlying site setting still needs a separate action.
