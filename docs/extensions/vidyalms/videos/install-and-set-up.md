---
title: "1. Install and set up your academy"
sidebar_label: "1. Install and set up your academy"
description: "Install VidyaLMS on Joomla 6 or WordPress, give learners a way in, match it to your site and keep the background work running."
hide_table_of_contents: true
---

Install VidyaLMS on Joomla 6 or WordPress, give learners a way in, match it to your site and keep the background work running.

<VideoPlayer id="E01" />

It uses the Free edition. It was recorded on VidyaLMS 1.1.1. The narration is a computer voice.

## Guides for this video

- [Install and set up VidyaLMS on Joomla](../getting-started/joomla.md)
- [Install and set up VidyaLMS on WordPress](../getting-started/wordpress.md)
- [Customize the learner header and navigation](../configuration/learner-experience.md)
- [Design your learning area](../configuration/branding.md)
- [Keep background tasks running](../maintenance/scheduled-tasks.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**Intro**

Over this series, Priya builds a barista course, and Maya earns her first certificate. In this episode, an empty site becomes an academy: installed, given a way in for learners, branded, and running its background work.

**How do I install VidyaLMS on Joomla 6?**

The academy starts on a blank Joomla 6 site. First the package goes in, then the academy gets its name.

VidyaLMS needs Joomla 6 and PHP 8.3 or newer, on MySQL or MariaDB. Start on a test copy of your site.

Open System, then Install, then Extensions. In the Upload Package File tab, upload the whole VidyaLMS package as one file, not the parts inside it.

Drag it onto this area, or browse for it. Joomla uploads and installs it at once.

Joomla reports Installation of the package was successful. Another line says 5 VidyaLMS scheduled task routines were created and enabled. They run background work, which has its own chapter.

The VidyaLMS message points the way: Components, then VidyaLMS. The Dashboard opens on an empty academy, with no courses yet and a New course button for the first one.

This is the Free admin, grouped as in the VidyaLMS menu. Workspace holds the Dashboard, Courses and Categories. People holds Learners and Enrolments. Intelligence holds Certificates, Notifications and Email templates. System holds System health and Settings.

There is no setup wizard; four things get the site ready. Name the academy, give learners a way in, set your look, and keep background work running.

Open Settings, which starts on General. The Academy name field is empty, so your site name stands in. The name appears in learning messages and on certificates as the issuer. Type Vidya Academy.

A dot appears beside General, and the bar reads 1 unsaved setting. Choose Save changes, and the notice reads Your settings have been saved.

The VidyaLMS menu stays beside every screen it lists. The Dark button at the top switches VidyaLMS to a dark theme, and Light switches it back.

VidyaLMS is installed on Joomla, and the academy has its name. Next: the same install on WordPress.

**How do I install VidyaLMS on WordPress?**

On WordPress, VidyaLMS is a single plugin, and you install it on a blank site.

You need WordPress 6.6 or newer and PHP 8.1 or newer. In Plugins, choose Add Plugin, then Upload Plugin, and pick the VidyaLMS zip file.

Next comes Install Now, which uploads and unpacks the plugin. Once the page says Plugin installed successfully, choose Activate Plugin.

Activation takes longer. Behind the scenes, VidyaLMS creates its tables, roles and WP-Cron events. Back in Plugins, the page says Plugin activated, and the VidyaLMS row reads Version 1.1.1.

The WordPress menu now has a VidyaLMS entry. It opens the same Dashboard as on Joomla, still empty: Welcome to VidyaLMS, with New course to create the first one.

Activation also set up the addresses of the learning pages. If one ever shows page not found, open Settings, then Permalinks, and save once.

The VidyaLMS screens are the same on both hosts. Only the way in differs: Components, then VidyaLMS on Joomla, and the VidyaLMS entry on WordPress.

Under Needs attention, the expiry sweep has not run yet. That is background work, and on WordPress it runs through WP-Cron, set up at activation. The chapter on background work shows how to keep it running.

VidyaLMS is now installed on both hosts. Next, learners need a way into the academy.

**How do I give learners a way into the academy?**

The way in differs by host, and Joomla comes first.

From here on, you see a demo academy with courses in it. Your own site starts empty.

The academy admin starts in Joomla, at Main Menu, and chooses New. Under Menu Item Type, VidyaLMS lists its learner pages, among them Course category for one category. The admin picks Course catalogue, the list of published courses.

The admin names it Courses, and Default Page makes it the front page. The old Home item is then unpublished.

A second item, Teach, opens the instructor workbench. Its access is Registered, so only signed-in people see it.

The third item, My learning, goes into Academy pages, a menu that no module shows, so the site menu stays short.

On the site, the catalogue is now the front page. Signed in, Maya, one of our learners, sees Courses and Teach at the top, and below them the learner navigation of VidyaLMS, with Explore courses and My learning.

Where those links sit is a setting. In Learner experience, on the Layout panel, Learner navigation reads Top navigation. The admin chooses Left sidebar, which applies to every learner, and saves.

When Maya reloads, her links stand in a column on the left.

The series keeps Top navigation, so the admin sets it back.

On WordPress, the pages work without menu links. The plugin answers at addresses of its own: one for the catalogue, one for instructors and one for My learning. Learner pages carry the learner navigation too.

On a page of your own, the Course catalogue block shows the same list, drawn live in the editor.

On a site without blocks, the shortcode on this card does the same.

Compared, both hosts list the same courses. Only Joomla adds a Category filter, and each host keeps its own menus.

Learners now have a way in on both hosts. Next, the learning area takes on the look of your academy.

**How do I make it look like my site?**

Every learner page still wears the default look. The academy admin now makes it Vidya Academy's own.

This is the catalogue Maya sees today: default colours, a plain V beside the academy name, and the line Your learning, your pace.

The admin opens Settings. Typing branding in its search brings up one button: Open learner branding editor, which opens the Appearance section.

The section opens with four presets: VidyaLMS, Ocean, Forest and Site template. The Live learner preview shows sample pages in the unsaved design. Learners see none of it until the admin saves.

The admin picks Forest, and the preview turns green, with serif type and smaller card corners.

Under Light colours, the admin makes Accent a shade darker. The Contrast check reads each pair again: text should reach 4.5 to 1, and every row keeps its tick.

The Dark colours tab holds a second palette, and the preview follows the tab. Which palette learners get is set by Colour scheme, here Follow site template.

The header text and logo live in Learner experience, on its Branding panel. In Header tagline, the admin types Coffee skills, one cup at a time. The Header preview follows each letter.

There is no logo upload. The admin pastes the web address of an image already on the site, and the logo appears beside the academy name.

Back in Appearance, the preview now carries the logo and tagline too. The Export branding button saves the design and saved presets as a file for Import branding on another site. The logo and header text are not in it.

Dots beside the changed sections mark unsaved work, and the bar counts 3 unsaved settings. The admin chooses Save changes, and the bar then reads All changes saved.

On the front end, Maya opens Courses again. The learning area now wears the green preset and serif type, with the logo and the new tagline. The admin screens and Teach keep their own colours.

Here is the same page before and after: first the default look, then the new colours, logo and tagline.

The academy looks like itself now. One step is left in this episode: keeping the background work running.

**How do I keep background work running?**

Behind the pages, VidyaLMS keeps a queue of jobs. Next, you switch on what runs it.

Some work happens later. A certificate a learner earns is rendered by a queued job, and messages go out the same way. A scheduled task picks up each job and runs it. Here, emails land in a test mail catcher.

The tasks live under System, Scheduled Tasks. A search for VidyaLMS shows five. The install enables them. We switched them off for this recording.

Tick all five, then choose Enable from Actions. Each one now shows as enabled.

The one that runs the queue is VidyaLMS: Drain job queue. Its note names certificate renders and notification sends.

Joomla warns that a due task has not run, since nothing runs by itself on this recording site. On your site, ask your host to trigger Joomla's scheduler reliably.

Now open System health, under System in the VidyaLMS menu. Here, Queued reads 1, and Due now reads 1. That job is a certificate render.

In the panel with Due now, Worker heartbeat reads Not measured. That is normal: this page counts recorded work, not a live worker.

Off camera, we run the drain task once, as your scheduler would.

Back on System health, Queued reads 0 and Due now reads 0. The render counts under Complete.

In Scheduled Tasks again, the drain task shows when it last ran. Every VidyaLMS task should show a last run time.

On WordPress, WP-Cron starts the same jobs, so ask your host for a reliable trigger there too.

The tasks are on, the queue is empty, and the academy is ready.

**Recap**

VidyaLMS was installed on Joomla, and the academy got its name. On WordPress, VidyaLMS went in as a single plugin. Learners were given a way in on both hosts. The learning area took on a preset, a colour, a logo and a tagline. Then the scheduled tasks went on, and the queue emptied.

Now try each of these yourself, on your own site.

So far the catalogue holds only demo courses. Next: Priya's course, Barista Foundations, from a blank form.

</details>
