---
title: "9. Cohorts, timed release and SCORM 2004"
sidebar_label: "9. Cohorts, timed release and SCORM 2004"
description: "Run a course for a scheduled group, open content over time, remind learners who fall behind and add a SCORM 2004 package."
hide_table_of_contents: true
---

Run a course for a scheduled group, open content over time, remind learners who fall behind and add a SCORM 2004 package.

<VideoPlayer id="E09" />

It shows features of VidyaLMS Pro. Your site needs VidyaLMS 1.2.0 or later. The narration is a computer voice.

## Guides for this video

- [Schedule course runs and release content over time](../courses/course-runs.md)
- [Control access, prerequisites, and progression](../courses/access-progression.md)
- [Configure notifications and delivery](../communication/notifications.md)
- [SCORM packages](../integrations/scorm.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**Intro**

One start date, a new module every week, and a reminder for anybody who falls behind. All of it runs by itself.

Maya and Arjun have both finished Barista Foundations. The next course is Latte Art Lab, and this time Vidya Academy runs it for a group, with a start date. Arjun is in. Priya teaches, and the academy admin looks after the people.

**How do I run a course for a scheduled intake?**

Until now, learners joined whenever they liked. This time, a group starts together, and moves at the same pace.

Latte Art Lab has three modules, and a small group that starts this winter. Priya opens Runs, then New run. A run is a calendar and a list of people. The course itself is not copied.

She calls it Winter intake, gives it a short code, and enters the time zone. The state is Running. It started ten days ago, so we can watch it at work. And the run is there.

Inside, the Schedule tab sets the rhythm. Priya adds the first module, Pouring basics, measured from the day the run starts. It opens after zero days, and is due after seven.

Hearts and tulips opens a week later, and Rosettas a week after that. Once she saves, VidyaLMS works out the real dates. Rosettas opens on the twenty-sixth of December. A due date only marks work as late. To shut the door, you would add a closing date.

Next, the people. The academy admin opens the same run, then Members, and Add members. Type a name, and pick the person. Then the rest of the group. Four learners, one run. Later, you can move someone to another run, and they keep all their work.

Arjun works nights around the holidays, so Rosettas comes too soon for him. That is what Date exceptions are for. Choose One learner, then Rosettas, and find Arjun. He gets the last day of the year, five days later. The exception stays on the list, so anyone can check it, or take it back.

So Winter intake opens one module every week. Everybody follows the same calendar, and Arjun has his own date for the last one.

One course, one calendar, and room for real life. Now the modules have to follow it.

**How do I release content with Pro access conditions?**

There is a catch. The dates in a run do not lock anything on their own.

Rosettas should open two weeks into the course. Today, a curious learner could still walk straight in. So Priya edits the module, and goes to Restrict access. For now, there are no restrictions.

She picks: Available in a week of the run. This item means the module looks up its own date in the schedule, for each learner. Then she adds a second rule. Hearts and tulips has to be complete first. All of these must be true. Save restrictions, and the module is locked.

One rule watches the calendar, and the other watches the work. Rosettas opens only when both are true.

You do not have to wait and see. With Preview as a learner, the academy admin can test the rules for one person, on any date. Take Olivia, on the twenty-seventh of December. Her date has come, so only the work is missing. For Arjun, on the same day, the date is still ahead. His exception is being respected.

And this is what Arjun sees. Rosettas is in the list, so he knows it is coming. If he opens it, the page says it comes later in his group's schedule, and that his work is safe.

What if there is no run, because people join any day they like? Then count from the day each person enrolled. Choose Available N days after enrolment, and enter seven, for example. Now everybody gets their own first week.

The modules now open by themselves. The next job is the people who fall behind.

**How do I remind learners who fall behind?**

A calendar only helps the people who look at it. The others need a friendly nudge.

Pouring basics was due on the nineteenth of December. Three days later, nobody has finished it. The academy admin opens Notifications in the course, and then New rule.

The rule gets a short name. Then comes the important part, the trigger: A learner is behind the run schedule. Template is the name of the message to send, and Pro has one ready for this. It goes out by email.

A new rule starts switched off, so turn it on before you save. And there it is, in the list with the others.

Which channels can you use? In Notifications, the Channels page tells you. Email is enabled, and it uses the mail settings of your site. Webhooks, SMS and push are waiting, until you connect a service for each of them.

Every hour, VidyaLMS looks for work that is late. A little later, this arrives for Arjun. A quick check-in, one planned item past its due date, and a link back to the course. He gets it once for each due date, so it never turns into nagging. And if he had finished in time, he would hear nothing.

One rule, and the reminders look after themselves. Now, let us give Arjun something new to try.

**How do I deliver a SCORM 2004 package?**

Perhaps you already have interactive lessons, made in another tool. You can bring them along.

Priya has a short pouring exercise, saved as a SCORM 2004 package. That is one ZIP file with everything inside. In Pouring basics, she adds a lesson, and picks the SCORM type.

She gives it a title, and uploads the ZIP just as it came out of the tool. There is no need to unpack it. VidyaLMS checks what is inside, and answers: Package ready. When you have a better version one day, you replace the ZIP in this same box.

When does the lesson count as done? Either the package says it was completed, or, more strictly, it says the learner passed. Priya wants a pass. Maximum attempts stays at zero, which means no limit. Then she adds the lesson.

Now it is Arjun's turn. The package runs right here, inside the lesson. He works through the first steps, and at step four his break is over. So he presses Save and close package. That is the habit to teach your learners.

After work, he opens the lesson again, and he is back at step four. Nothing is lost. He answers two questions, and finishes. The result comes straight from the package. It says completed, passed, with a hundred percent, and the lesson is ticked off.

Before you export, check the format: SCORM 2004, with a single activity. SCORM 1.2, xAPI, cmi5, and packages with several activities are not supported.

So the work you did in other tools keeps its place, right beside your own lessons.

**Recap**

A run gives your course a calendar and a group, with exceptions where you need them. Restrictions make the modules follow it. One rule reminds the people who are late. And a SCORM package becomes a normal lesson.

Now try each of these yourself, on your own site.

When this group finishes, a plain certificate will not do. Next: design one of your own.

</details>
