---
title: "2. Build your first course from scratch"
sidebar_label: "2. Build your first course from scratch"
description: "Build a complete course from an empty form: modules, reading and video lessons, a free preview, and the check before you publish."
hide_table_of_contents: true
---

Build a complete course from an empty form: modules, reading and video lessons, a free preview, and the check before you publish.

<VideoPlayer id="E02" />

It uses the Free edition. It was recorded on VidyaLMS 1.1.1. The narration is a computer voice.

## Guides for this video

- [Set up administrators, instructors, and learners](../configuration/users-permissions.md)
- [Create and manage courses](../courses/course-builder.md)
- [Build modules and lessons](../courses/lessons.md)
- [Create your first course](../getting-started/first-course.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**Intro**

One blank form. An admin and an instructor. One real course, published, with a free lesson anyone can try.

Vidya Academy is open, and its catalogue holds only demo courses. Priya will teach there, and Maya and Arjun have learner accounts. Today the academy admin and Priya build a new course, Barista Foundations, from a blank form.

**How do I let an instructor teach and grade?**

First, the site has to let Priya teach. Right now it does not.

Priya is signed in and opens Teach from the site menu. It answers: You don't manage any courses. Anyone signed in sees that link. What they may do there is a permission.

The academy admin opens Priya's account in Users. Under Assigned User Groups she is in Registered and Instructors only, never in Super Users, which passes every teaching check.

Rights live in your host's permission screen, not in VidyaLMS itself. On Joomla, the admin opens Global Configuration and picks VidyaLMS.

In Permissions, the admin picks the Instructors group. Four rows matter: Teach, Grade, Enrol others and View reports, and each one is set to Allowed.

The Joomla rows above stay as they are: teaching needs no administrator login. Then the admin chooses Save.

Priya opens Teach again. Her course list now opens and reads No courses yet, because she sees only courses whose teaching team she is on.

Maya is signed in too, but her Teach page still reads You don't manage any courses. The rights went to one group, not to everyone.

So a course has two doors: Courses in the administrator for the admin, and Teach on the site for instructors. Both workspaces share the curriculum and the publishing checks.

On WordPress, the step is a role. In Users, the admin sets Priya's Role to VidyaLMS Instructor, then Update User. It carries the same four rights.

Priya may teach now, but her list is empty. Next: a course for her to teach.

**How do I create a course and describe it?**

Priya has no button for a new course, so the academy admin starts it in the administrator and hands it to her.

Categories keep the catalogue organised. The Categories page says categories are shared with your CMS, so the button Manage categories opens Joomla's own category manager. There the admin adds Food and drink and saves it.

Back in VidyaLMS, Courses holds the whole library. Chips filter it by state, Course category narrows it, and one button turns the list into cards with their covers.

The New course form asks for little: the title Barista Foundations, Food and drink as the Course category, and English as the Content language. The Completion rule already reads All lessons complete.

The cover goes in through Upload an image, which fills in the address above it. Then Create draft makes the course, with its creator as lead instructor.

A banner confirms the new draft. Searching for barista leaves just this course in the list, marked Draft. Its title opens the course workspace.

The workspace opens on Curriculum, still empty. The Course details tab describes the course, and beside the form the course card preview shows what the catalogue will show: for now, the title and the cover.

The Course URL slug comes from the title. The Difficulty level is plain text, so the admin types beginner. Then the summary is pasted in, and the card preview picks it up straight away.

The description is longer, with headings and a list. It is pasted into HTML source, and the Visual editor then shows the headings as the course page will.

One click on Save course details, at the top of the form, keeps all of it. Further down, under The people behind the learning, the admin is already an instructor, marked lead.

In Add instructor, the admin types the first letters of Priya's name and picks her. She joins at once, also as lead, and may now act on this course.

Now Priya opens Teach. Her course list holds Barista Foundations, a draft with 0 lessons, and nobody enrolled yet. The course is hers to build.

Barista Foundations now has a title, a cover, a description and a teacher. Next, Priya gives it modules and lessons.

**How do I build modules with reading and resource lessons?**

Inside, the draft is still empty, and the shape comes first.

Priya opens Barista Foundations from Teach, on the Curriculum tab. A module groups lessons, and learners see them in order.

She chooses Add the first module, types Welcome and leaves the state at Published. Two more follow the same way: Espresso, then Milk and latte art.

In Welcome, Priya chooses Add lesson. Each type says how it completes, and a reading completes on view.

She types the title, How this course works, then pastes the body into HTML source. Back in Visual editor, it shows its headings and a list.

Under Delivery and presentation she ticks Show table of contents, so learners get these headings as a list above the reading.

A duration is optional for a reading. Priya enters 4 minutes and chooses Add lesson.

In Espresso, Dialling in follows the same steps. Its body is pasted, its table of contents ticked, and the duration is 7 minutes.

For the dial-in sheet, Priya picks the row marked File, which also completes on view. The form is for a resource download.

After the title, she picks the PDF under Upload file 1. The storage path, the name and the size fill in.

That path stays on the server. Learners download through a signed link, never a public address. With 2 minutes entered, she adds it.

Each row has a grip for dragging, and a menu with arrows that move it within its module. Priya keeps this order.

The last module gets its reading, Milk basics, the same way.

Everything starts as Published, so learners see it once the course is published.

Priya selects How this course works. In Content preview, the reading shows its headings, and nothing is saved.

Every course has this shape: modules hold lessons, and learners meet them in your order.

Back in the outline, Barista Foundations now has 3 modules and 4 lessons.

The course has its shape, and it is still a draft. Next: a video lesson, and a free preview visitors can open.

**How do I add a video lesson and a free preview?**

The readings and the dial-in sheet are in place. The course still needs the video that opens it.

Under Welcome, Priya chooses Add lesson. A video, like a reading, completes on view. She picks Video, and the form opens beside the outline. She types the title: Welcome to the bar.

A video lesson takes an address, not an upload. Under Video source she switches YouTube to Direct URL, because this file is served from the academy's own site. Next, she pastes its address into the box beside it.

Below that, Caption file URL is optional. Priya pastes the address of the caption file made for this video, so learners can follow along with captions.

On Delivery and presentation, she leaves Poster image URL empty. Then she pastes a short welcome text into Transcript, which learners can read under the video.

These playback options apply to a video hosted directly, like this one. Two are already ticked: Resume from the learner’s last position and Allow picture-in-picture. Priya also ticks Show video download link, so learners can keep a copy.

On Details and completion, a video lesson needs a duration. This video runs under a minute, so she enters part of a minute. Then she ticks Free preview. Visitors may open this lesson without enrolling.

In Content preview the video plays right here, before anything is saved. Captions and the welcome text belong to the learner's player, not to this preview.

She chooses Add lesson, and the video lands at the end of Welcome, with captions marked in its row. In the row's menu, the up arrow moves it to the top, so learners meet the video before the reading.

The welcome video now opens the course as a free preview. Next: the checks that come before publishing.

**How do I check, preview and publish a course?**

Every lesson is in place, and the course is still a draft. Before anyone else sees it, Priya looks at it the way a learner will.

In Teach, the header of Barista Foundations reads Draft, 0 enrolled. Priya chooses Preview as learner, which opens the course in the player, in a new tab.

The player opens on Welcome to the bar, the free preview lesson. As the instructor, Priya can open any lesson, and each one is marked Preview: nothing here counts as progress.

The Focus mode button hides the outline and gives the lesson the full width. Pressed again, as Show curriculum, it brings the outline back.

Back in Teach, the Publishing tab is headed Ready for your learners, with five checks. Two are required: the course title, and at least one published lesson in a published module.

Three are recommended: the course introduction, the course cover image and an assigned instructor. All five read Complete, thanks to the course details set earlier.

Beside the checks, the panel says the course is a draft that learners cannot see. Priya chooses Publish course. The panel now reads This course is published.

The other button is Archive course. Its dialog says an archived course leaves the catalogue and takes no new enrolments, while enrolled learners keep their access and progress. Priya cancels.

In Teach, no button turns a published course back into a draft. The academy admin does that from the admin course list.

Now the view from outside. Signed out, a visitor sees Barista Foundations on the Courses page, with its cover, summary, Level Beginner and Free.

On the course page, the Enrolment box reads Sign in to enrol in this course. Lower down, Welcome to the bar carries a Free preview badge, and its title is a link.

The visitor opens it, and the video plays with captions, no account needed. Under the lesson, a note starts with Free preview and says progress is not saved.

Barista Foundations is published, and anyone can try its first lesson.

**Recap**

The academy admin gave the Instructors group teaching rights. The admin created the course, described it and added Priya. Priya built the modules, the readings and the dial-in sheet. She added the welcome video with captions, as a free preview. Then every check read Complete, and she published the course.

Now try each of these yourself, on your own site.

Published, and nobody is enrolled yet. Next: the first learners walk in.

</details>
