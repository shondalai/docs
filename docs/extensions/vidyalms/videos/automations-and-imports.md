---
title: "12. Automations, reports, imports, upkeep"
sidebar_label: "12. Automations, reports, imports, upkeep"
description: "Let the academy do the weekly work: automations, scheduled reports, course imports and a look at System health."
hide_table_of_contents: true
---

Let the academy do the weekly work: automations, scheduled reports, course imports and a look at System health.

<VideoPlayer id="E12" />

It shows both editions, and the badge in the picture tells you which one a feature needs. Your site needs VidyaLMS 1.2.0 or later.

## Guides for this video

- [Build and run automations](../communication/automations.md)
- [Review progress and export reports](../reports/reports.md)
- [Import courses, questions, and rosters](../maintenance/import-export.md)
- [Update and back up the academy](../maintenance/updates-backups.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**Intro**

Some jobs come back every week, and you should not have to remember them. In this episode, the academy takes them over, and one page shows you when something has gone wrong.

Vidya Academy has courses, groups, certificates, and a first company as a customer. That also means more work behind the scenes. In this last episode, the academy admin puts that work in order.

**How do I build and rehearse an automation?**

A growing academy brings a lot of small jobs. Let us hand one of them over.

With Pro, an academy can do things by itself. The academy admin opens Automations. Starter workflows are rules that are nearly finished. Celebrate a milestone begins when a learner completes a course. That is the one we want.

This starter would send a message. We want to give a present instead. So that step goes, and a new one comes in: Enrol in a course. We choose Coffee Tasting at Home.

But who gets this present? Run settings has the answer. Only Café Hygiene Basics should start this rule. Then, Save rule. The rule is there now, but it is not switched on yet.

Before a rule touches anybody, rehearse it. The admin chooses a learner, Arjun, and presses Preview. The answer: this rule would enrol him. It is only a rehearsal, so nothing is sent, and nothing changes.

That is what we wanted, so the next button is Arm this rule. The message is honest: from now on, this rule acts on people. The admin agrees, and the rule is on.

Then Arjun passes the last quiz in Café Hygiene Basics. He opens My learning, and Coffee Tasting at Home is already there, waiting for him. Nobody had to remember it.

And the admin can check it. Runs and action log shows the rehearsal, and above it, the real run. Completed.

Now the academy works on its own. Next, let it tell you how things are going.

**How do I run, export and schedule reports?**

The academy does more by itself now. So how do you keep an eye on it? You ask for a report.

With Pro, the academy admin opens Reports. Every report on this list answers one question. We begin with a simple one: who is in a course, and how far is everybody? The Enrolment roster tells us that.

We choose the course, Barista Foundations, and a format: Excel workbook. Then we press Start export. The file is made in the background, and a moment later, Download report is there. The file has one row for every learner.

Do you want the same answer every week? Then go down to Scheduled reports. Ours is called Monday course summary, and it shows the outcomes of every course. It goes out every week, on Monday, at nine o'clock.

It goes to the people who manage the academy. We set it to Enabled, and press Save schedule. From now on, the summary comes by itself, and nobody has to remember it.

One number needs some care, and that is learning time. The rule for it is in Settings, under Learner experience, in Free, too. After three hundred seconds without any activity, the clock stops counting. That is five minutes.

The clock runs while the lesson is in front and the learner is active, or while a video file plays there. In a hidden tab, in another window, or when nothing happens for too long, the clock waits.

With Pro, the report on Active learning time lists it for every learner and every lesson. Please read it as what it is. It shows activity in a browser, and it does not prove that somebody was paying attention.

Now you can see how your academy is doing. Next, we bring in a course that was written somewhere else.

**How do I bring a course in from another site?**

A new course does not always start on an empty page. Sometimes it is finished already, and it only has to move in.

With Pro, the academy admin opens Import and transfer, and starts a New import. Our course is a JSON course file. That is a plain text file, written by a program. Other sources, such as a Moodle backup, are in the documentation.

We choose the file, Cold Brew Basics. Preview import only looks inside, and changes nothing yet. It has found one course, with two modules, six lessons, and one quiz. That is what we expected.

So we press Apply this import. The work runs in the background, and you can leave this page while it does.

A little later, it is done. But look at the notes. One lesson was skipped, because VidyaLMS does not know its type. That happens when two systems are not the same. So always read these notes, and add by hand what is missing.

Our new course is now under Courses, and it is a Draft. No learner can see it yet. You have time to go through it, fill the gap, and publish it when it is ready.

Reports, automations and imports all work behind the scenes. The last chapter shows you where.

**How do I keep a growing academy healthy?**

A lot of work now runs where you cannot see it. Here is how you keep it healthy.

The academy admin opens System health. This page counts the work that runs in the background, such as emails, certificates and imports. Queued means that it is waiting, and Complete means that it is done. One job has failed, so we look at that one.

Review failed jobs takes us to it. VidyaLMS has tried this import three times, and then it gave up. The exact reason is in the log on your server, under the number of this job. The button below leads to the page where the work belongs, and that is where you put it right.

You may also see this line: Worker heartbeat, Not measured. That is not an error. It only means that VidyaLMS does not measure it, so the numbers above are the ones to watch.

From time to time, there is a new version. With Pro, this page connects your site to your Shondalai license, so that the updates can reach you.

Before every update, back up three things together: the database, the website files, and the private storage, which holds the assignments and the certificates. Then update, and check the academy as a learner: open a course, a lesson, and a quiz.

And this is the Dashboard of Vidya Academy today. It shows fifteen published courses, and about a hundred active enrolments. All of it began on an empty page, with one course. Yours can begin in the same way.

And with that, you have seen the whole academy, from the front door to the engine room.

**Recap**

Rehearse an automation first, and arm it after that. Let the reports come to you every week. Preview an import, and read its notes. Look at System health now and then, and make a backup before every update. And now see how far this academy has come.

Now try each of these yourself, on your own site.

That was the last episode of this series. The next academy is yours, with your own courses and your own learners. Thank you for watching, and good luck with it.

</details>
