---
title: "6. Certificates, emails and your launch check"
sidebar_label: "6. Certificates, emails and your launch check"
description: "Decide what completes a course, issue certificates, set up your emails and check your academy before launch."
hide_table_of_contents: true
---

Decide what completes a course, issue certificates, set up your emails and check your academy before launch.

<VideoPlayer id="E06" />

It uses the Free edition. It was recorded on VidyaLMS 1.1.1. The narration is a computer voice.

## Guides for this video

- [Create and manage courses](../courses/course-builder.md)
- [Design, issue, and verify certificates](../credentials/certificates.md)
- [Configure notifications and delivery](../communication/notifications.md)
- [Write and publish email templates](../communication/email-templates.md)
- [Check your academy before launch](../getting-started/launch-checklist.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**Intro**

A certificate anyone can check, and that you can put on hold when you need to.

Maya passed the Espresso check, and Priya has approved her latte and marked her Tasting notes. Arjun's latte was approved as well, on his second try. Now one last quiz, Final check, stands between Maya and her first certificate.

**How do I define completion and issue a certificate?**

First, Priya makes Final check the quiz that finishes Barista Foundations.

Priya opens Barista Foundations from Teach and goes to Settings. Under Completion, she sets how this course completes to When the final quiz is passed.

A course has one completion rule. The hint says to mark one quiz as the final quiz. She chooses Save settings.

In the Quizzes tab she opens Final check, then Quiz settings, and ticks This is the final quiz of the course. She saves, and a new chip says so.

Under Marking and timing, in Presentation, she sets Navigation to Linear. A learner then cannot return to a question she has left.

The note at the top says an attempt already under way keeps its settings. Then she chooses Save.

Maya opens Final check, her last open lesson, and chooses View assessment. Then she starts her first attempt. A notice reads This quiz moves forward only. Once she leaves a question, she cannot return to it.

Maya answers all eight, one at a time. Each answer saves as she goes, and the count at the top follows. Then she reviews her answers and chooses Submit attempt.

Maya has passed, with 88 percent against a pass mark of 75 percent.

She goes back to the lesson, and the player shows Course complete: all 9 lessons done. Passing Final check finished the course. A certificate card carries her verification code, which anyone can check.

On her Achievements page, the first Download says This certificate has not been rendered yet. Rendering is a scheduled task, so try again in a moment. That is normal.

That scheduled task renders certificates in the background. Here we ran it by hand.

This time, Download offers Open the file, an HTML certificate, the Free edition's format. Opened from her downloads, it is from Vidya Academy, awarded to Maya for Barista Foundations.

Maya holds her first certificate. Next: how she shows it, and how the academy admin puts one on hold.

**How do learners show a certificate, and how do you put one on hold?**

Before anyone checks Maya's code, the academy admin decides what a public check shows.

The academy admin opens Settings, then Certificates and credentials. Names stay hidden on public pages by default, and a certificate still verifies without one. So the academy admin turns on Allow learner names on public verification pages, and saves.

Under Credential issuer, the current issuer reads Vidya Academy. A logo can go in by its web address.

On Achievements, Maya's certificate card reads Valid, with its Completed and Issued dates. That code is what a checker types.

She can download the file whenever she needs it, an HTML certificate on Free.

Say Maya gives her code to a café that is hiring. Signed out, a visitor can open Verify a certificate, type the code and choose Verify.

The answer is Valid certificate, In force, with the course, Maya's name and Issued by Vidya Academy. It confirms the certificate and its status, not what Maya can do.

Sometimes an academy must look into a certificate. In Certificates, the academy admin has searched for Maya, and her one certificate shows, marked Valid.

In her row, Suspend opens a dialog that calls this a reversible hold. For the Reason, the academy admin picks Under investigation and chooses Suspend certificate. The row now reads Suspended.

Back with the visitor, the same check now reads Not valid, Suspended, and This certificate is on hold while it is reviewed. The page does not show the chosen reason.

When the review is done, the academy admin chooses Reinstate, then Reinstate certificate. The row reads Valid again. Under Suspend sits Revoke, the permanent step. A revoked certificate stays on record and cannot be brought back.

One more check, and the visitor sees Valid certificate once more.

So three states matter. Valid while a certificate stands. Suspended while you look into something, then reinstated. Revoked for good.

The certificate stands, and anyone can check it. Next: which messages go out, and what learners can control.

**How do I choose which messages go out, and what can learners control?**

Arjun is close behind Maya, and finishing a course sends an email. Here is where those emails are decided, and what a learner can change.

The academy admin opens Barista Foundations in Teach, then its Notifications tab. A rule is a trigger, an audience, a schedule, channels and a template. The site ships its own rules, and the one for A learner completes a course is On.

The admin chooses New rule, types a short rule key and picks the trigger A learner completes a course. Audience fills in as The learner. Below, the message class reads Transactional, so preference and consent do not apply to it.

Under When it runs, a rule can wait for an offset from an anchor, such as a fixed date. This one keeps As soon as the trigger fires. A rule can also list others under Silences these rules, so nobody is mailed five times on completion day.

For the template, the admin pastes the one the site's completion rule uses. Its wording is edited in the email template studio. Saving lists the new rule as Off, as every new rule starts. The site's own rule already sends this email.

Choosing which messages go out means choosing which rules are on. The Queue tab shows each message, one row per person per channel, and marks it Sent once it has gone out.

The site's mail setup is in the administrator, under VidyaLMS Notifications. Down the side: Channels, Notification rules, Delivery controls, Blocked addresses, Consent history, and Delivery reports, where bounces and complaints come back from your mail service.

The admin opens Learner preferences. For each kind of message, it sets whether learners may change it. Here every kind reads On, learner can change.

Here is the whole path. An event, such as a finished course, meets a rule. The rule writes one row per person into the queue. A scheduled task sends each row through its channel to the inbox. Learner preferences are the gate, and transactional, essential messages always pass.

Off camera, Arjun completes the course and we run the scheduled task. His email waits in our site's mail catcher: You completed Barista Foundations. It has no unsubscribe link.

Maya opens Notification preferences from her header. Each kind of message is a group, and Course progress is marked Your choice. On the Free edition that choice is As they happen or Off. She picks Off and saves. Her Credentials group reads Always on: essential messages arrive whatever she picks.

Every email the academy sends starts as a rule. Next: making that email look like Vidya Academy.

**How do I make emails look like my academy?**

Arjun's email used the default design. Here the academy admin gives the next ones the academy's logo and colour.

Under Email templates, each card is one email the academy can send, with a sample and its status. A second button shows them as a table.

The admin opens the one called A learner completes a course. It is Published, in British English.

The Message tab holds the subject, heading and paragraphs. Words in curly brackets are tokens, filled in for each learner when the email is sent.

The admin adds a closing line, finds the first name token and inserts it at the cursor. The button already links to the course through its own token.

On the Branding tab go the academy's logo and its green accent colour. The footer keeps the site name token, which this email needs.

The preview follows every change, using sample data. The Mobile tab shows a phone's width. Under Settings and delivery, this email is Transactional, which is why it has no unsubscribe link.

The admin saves a draft, which leaves the live email alone, then chooses Publish draft. Learners get this version the next time it is sent.

With Send test to me, the email goes only to the admin's own address. The check beneath reads Public URLs ready for delivery. Without HTTPS, it would warn instead.

Our recording site's mail catcher shows it marked Test, with the logo, the green button and sample data. It proves the path, not every inbox.

The completion email now carries the academy's logo and colour. Last, the academy admin checks the whole academy before launch.

**How do I check my academy before launch?**

Every chapter of this first part fed into that check, so it starts with a look back.

The documentation's launch checklist has five groups. Website and navigation means learners find their way in. Teaching and assessment means lessons and quizzes work for a learner. People and sales means the right people get access. Messages and background work means mail goes out and scheduled tasks run. Records and recovery means every result can be found.

On the Dashboard, the Completion rate card covers the whole site, Maya's and Arjun's completions included. The Learning activity chart, switched to Completions, sets this period against the previous one.

The Needs attention panel lists work from every course. Here, grading is up to date, and some courses are still in draft. The Activity feed tab lists recent enrolments and completions, and Export saves the daily figures as a CSV file.

On System health, Failed reads 0 and Due now reads 0. Its Worker heartbeat reads Not measured, because the page counts recorded work, not a live worker.

Then the learner's side, on a phone. Maya's player drops its side outline and keeps it behind the Course map button.

Next, the keyboard alone. Maya opens Explore courses with Enter. After the page changes, the next Tab lands on the new page, not back in the menu. Tab and Enter take her on into Barista Foundations.

In the player, we cut the connection. The banner reads You're offline, and Maya keeps reading. When the connection returns, the banner goes and her progress is sent to the site.

Courses, certificates, messages and records all check out. That is a complete Free academy.

**Recap**

Passing Final check finished the course and earned Maya her certificate. Anyone can check it, and you can put it on hold. Every email starts as a rule, and learner preferences are the gate. The completion email now carries the academy's logo and colour. Last came the launch check, phone and keyboard included.

Now try each of these yourself, on your own site.

That completes the first part, all of it on the Free edition of VidyaLMS. Question banks, cohorts and company training come with Pro.

</details>
