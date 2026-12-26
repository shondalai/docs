---
title: "2. Install and read the dashboard"
sidebar_label: "2. Install and read the dashboard"
description: "Check the installed package and find out why a dashboard count can differ from a list total."
hide_table_of_contents: true
---

Check the installed package and find out why a dashboard count can differ from a list total.

<VideoPlayer id="CQ02" />

## Guides for this lesson

- [Installing and Configuring Community Quiz](../installing-and-configuring-community-quiz.md)
- [Getting Started with Community Quiz](../getting-started-with-community-quiz.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · What does this total include?**

Our classroom shows two attempts and a fifty percent pass rate. Before you quote those numbers for your whole site, let’s check which quizzes the dashboard actually counted.

**0:11 · Use the built package**

Start on a restorable copy. In Joomla’s System area, open the extension installer and upload the built Community Quiz package. Our classroom runs version eight point four. The package checks for at least P H P eight point one. Check your Joomla requirements too.

**0:29 · Check the pieces**

Open Manage Extensions and check what arrived. Alongside the component, look for the shared core library, licensing and email queue dependencies. The package also lists seven Community Quiz plugins and three site modules. Check enabled states and module positions separately.

**0:48 · Read one result**

Open the Community Quiz dashboard and locate Colour check in Assessments. Two attempts, one pass. The average here is easy to explain. Open All quizzes before drawing any wider conclusions.

**1:01 · Where did number nine go?**

Imagine a site with nine quizzes. This widget requests the top eight by attempts. A ninth quiz can appear in the list total while its attempts don’t contribute to the dashboard calculation. The course panel requests its own five rows by enrolment.

**1:18 · Check the source**

Recent activity can combine audit entries with recent content changes and completions. Pending grading has a separate request too. Your task is to reconcile one quiz against Attempts, then check that the dashboard loaded successfully before you trust a zero.

</details>
