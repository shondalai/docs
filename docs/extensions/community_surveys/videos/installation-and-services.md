---
title: "2. What did the installation add?"
sidebar_label: "2. What did the installation add?"
description: "Find the installed package, check the Connect plugin and see which tools need a separate service connection."
hide_table_of_contents: true
---

Find the installed package, check the Connect plugin and see which tools need a separate service connection.

<VideoPlayer id="CS02" />

## Guides for this lesson

- [Installing & Configuring Community Surveys](../installing-and-configuring-community-surveys.md)
- [Admin Tour](../admin-tour.md)
- [Settings Reference](../settings-reference.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Installed, enabled, configured**

You've installed Community Surveys. So why is the Connect plugin switched off? Let's check three things. What did Joomla install? What's actually enabled? And what do we still need to configure before we can use it?

**0:18 · Find the package**

From your Joomla dashboard, open System. Now, there are three links called Extensions. We want the one under Manage, right here in the middle. Search for surveys and press Enter.

See the package and the component? Both show version eight point seven point zero. I'll hide a few columns. The package ID on this site is two sixty-nine. Look for that same number in the component's Package ID column. That's how we know they belong together.

**0:57 · Inside the package**

Think of the component as the place where you build your surveys. Modules display them on your site. Plugins connect them to other features. And underneath, there's a shared library that supports the whole package.

**1:15 · Site modules**

Here's a useful check. These four modules are installed. Does that mean visitors can already see our exit poll? Let's go back to System, open Site Modules, and search for surveys.

Open Survey Form. The survey ID is blank, there's no position, and the status says Unpublished. That's why it isn't showing up. Let's close this without saving.

**1:45 · Plugins and Connect**

Now, back under System, open Plugins. Search for surveys again. Look at the Type column. Content and Smart Search are separate plugins, each with its own status.

Here's the one we came looking for. Click the name of the Connect plugin, right here. See the status? Disabled. That's intentional on a fresh installation. This plugin is for the Connect app, so we'll leave it alone and click Close.

**2:20 · Shared services**

Back in Manage Extensions, replace your search with Shondalai. Now we can see the Core Library, the Email Queue and the License Manager. Compare the package IDs. They match, even though the version numbers differ. And an enabled email queue alone doesn't tell us that a message was delivered.

**2:44 · License status**

Open Components, Community Surveys, and then Dashboard. Down at the bottom, click Activate license. This opens the license panel. We'll leave the sign-in fields empty. Under Updates, we can see that this site still needs activation to receive updates. Let's close the panel.

**3:06 · Settings and AI**

Here's a shortcut. Press Control K, or Command K on a Mac. Type Settings and click Go to Settings. Now choose AI services. Notice the account says Not connected.

This is a separate connection. For a survey design review, you'd need to connect the site, turn on AI helpers, and enable the review itself. We'll leave all three as they are.

**3:38 · Knowledge check**

Quick check. Which plugin did we open and find disabled?

The Connect plugin.

And which feature needs a separate service connection?

The AI helpers. Next, we'll look at who can publish a survey.

</details>
