---
id: survey-email-notifications
title: Survey Email Notifications
sidebar_label: Survey Email Notifications
sidebar_position: 7
---

Use **Components → Community Surveys → Integrations** to send email to selected recipients for a particular survey. Community Surveys also includes an automatic notification to the survey author. If a designer receives unwanted emails, check which of these is sending them.

## Stop emails to a survey designer

1. Open **Integrations → Active** and use the survey filter to find the survey.
2. Select its **Email notification** and check **Recipients** under **Settings**.
3. If other people still need the email, choose **Edit**, remove the designer’s address from **Recipients**, and click **Save changes**. If nobody needs this notification, click **Disable**. You can enable it again later.

If the designer still receives an email after each new submission, or the survey has no email integration, check the built-in author notification. Open **Community Surveys → Email templates**, find **New response (to author)** under **Responses**, and turn off **Enabled**. This is a site-wide setting. On a multilingual site, select the default for all languages and check any language-specific versions that were explicitly enabled.

Disabling a saved template also stops integrations that use that template in the affected language. To change just one survey’s recipient list, edit its integration.

## Create an email notification for one survey

1. Open **Integrations → Add integration** and select **Email notification** in the **Marketplace**.
2. Choose the **Survey** and give the notification an **Internal name**, such as “Workshop feedback for the events team”.
3. Enter the **Recipients**, one email address per line or separated by commas. To use an address entered in the survey, use the corresponding email question’s placeholder. For example, `{{q_5_email}}` refers to the email question with ID 5.
4. Enter a **Subject**. Under **Body**, choose **Use a saved email template** and select an enabled template, or choose **Custom HTML / text** and write your message. You can include `{{survey_title}}` in the subject and `{{answers_table}}` in a custom body.
5. Click **Create integration**. To verify delivery, submit a test response to the survey and check the recipient’s inbox. **Test connection** checks the recipient configuration without sending an email.

## Other built-in emails

Under **Email templates**, **Response thank-you** controls the confirmation sent to a respondent when an email address is available. **New survey (to site admin)** controls the alert sent to the configured administrator address when someone creates a survey. Each template has its own **Enabled** switch. [Email templates](./email-templates.md)

If expected emails have not arrived, check the integration’s **Activity** tab. Community Surveys queues mail for delivery through Shondalai Core. In Joomla’s **System → Scheduled Tasks**, check that **Shondalai - Process Email Queue** is enabled and running.
