---
title: "24. Follow one response to its destination"
sidebar_label: "24. Follow one response to its destination"
description: "Compare five integration drafts and find out how one submission can trigger two webhook calls."
hide_table_of_contents: true
---

Compare five integration drafts and find out how one submission can trigger two webhook calls.

<VideoPlayer id="CS24" />

## Guides for this lesson

- [Integrations Overview](../integrations-overview.md)
- [Google Sheets Integration](../integrating-survey-with-google-sheets.md)
- [Webhook Integration](../integration-webhook.md)
- [Slack Integration](../integration-slack.md)
- [AcyMailing Integration](../integration-acymailing.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can one response trigger two deliveries?

**0:07 · Check the existing connections**

Suppose a workshop report has two rows for the same visitor. Begin in Integrations. Our training site has zero active connections, so we can inspect the available routes without sending anything.

**0:22 · Choose the destination**

The marketplace groups five destinations. Look at Google Sheets. It supports two events. That little detail can matter when somebody reports a duplicate row. Open the card.

**0:36 · Identify the source survey**

This draft asks for a survey, an internal name and a Google account. We’ll leave the account disconnected. Start by finding the survey whose responses would feed this report.

**0:49 · Confirm the exact title**

I searched for Exit poll. Check the title and live status before selecting a survey. A similar title could belong to a different workshop.

**1:00 · Distinguish file and tab**

The spreadsheet field identifies the file. Workshop responses is an example tab name. That tab must already exist. No spreadsheet address or account has been supplied here.

**1:15 · Keep a way to reconcile**

Metadata includes the response ID. Use that ID to compare repeated rows. The Sheets adapter accepts both submission and completion events. An unchecked header option can also produce repeated headings. Cancel this draft.

**1:33 · Compare a webhook**

Open Webhook. A raw description label appears in this build, but the endpoint, method and content type controls are visible. Leave the address empty and scroll to the triggers.

**1:47 · Choose one trigger**

Response completed starts selected. If we want to understand duplicate events, first identify which boxes are checked. I’ll also select Response submitted in this unsaved form.

**2:04 · Trace the two events**

The submission code emits submitted, then completed for a finished response. Both now match our draft. That explains how one response could trigger two calls. Only destination records could confirm what arrived.

**2:20 · Review the Slack route**

Next, open Slack. The connection style distinguishes an incoming webhook from a bot and channel. We’ll leave both blank and inspect what the message could contain.

**2:33 · Notice answer sharing**

Scroll to Include answer summary. It starts checked. Before using this route, verify who can read the channel and whether they need to see answers. Cancel the draft.

**2:47 · Compare an email alert**

Email notification has its own recipients and subject. A separate author notification might already cover the same event. Review both before diagnosing repeated emails.

**2:59 · Identify the template**

This draft uses the saved New response to author template. A custom body and Reply To are also available. Cancel without supplying recipients.

**3:11 · Follow a subscription**

AcyMailing needs a destination list and a valid email address. The optional mappings describe respondent fields. This is a subscription route, so confirm permission before using it.

**3:24 · Separate possibility from proof**

Back in Disabled, there are no saved connections here either. On a configured site, compare activity with destination records using the response ID and event name. We haven’t claimed a delivery.

**3:37 · Quick check**

Which pair can describe one finished response?

**3:44 · Check your reasoning**

Submitted and completed. A completed submission can dispatch both response events to a matching integration.

</details>
