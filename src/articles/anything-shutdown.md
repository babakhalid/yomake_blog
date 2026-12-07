---
title: "Anything Shutdown: 4 Dates and What to Do Before Each One"
description: "Anything shutdown dates: the editor closes December 11, hosting ends January 4, data is deleted March 4. What to do before each, and how to rebuild in Youmake."
date: "2026-12-07"
author: "Khalid BABA"
tags: ["Vibe Coding", "Anything", "Code Export", "AI App Builder", "Youmake"]
topic: "vibe-coding"
keywords: ["anything shutdown", "anything.com shutdown", "anything ai app builder closing", "anything alternative", "export app from anything"]
image: "/images/blog/anything-shutdown.jpg"
published: true
---

Anything, the AI app builder at anything.com, is closing its builder and its hosting. The Anything shutdown reached users by email over the weekend, the company posted a closure notice in its docs, and TechCrunch reported it on December 6. The first date is this Friday, December 11, when the editor is turned off. After that you cannot change your app, though it stays online until January 4.

The export is the easy part: one zip, on free and paid accounts. Most of the work is the order you do things in, and what you do with the zip, because it contains your secrets. This guide follows the four dates and then shows how to keep building from your own GitHub repository in [Youmake](https://www.youmake.dev/), which imports an existing repo and publishes it under your domain.

## What are the Anything shutdown dates?

These come from Anything's closure notice, read on December 7, 2026. New signups are already closed.

| Date | What happens | What to finish before it |
|---|---|---|
| December 11, 2026 | The editor is turned off. No updates, no new projects. Published apps stay live | Last fixes inside Anything, a full export, the name.com domain request |
| December 28, 2026 | Latest start date Anything gives for a domain transfer to another registrar | Transfer out any domain you bought through Anything |
| January 4, 2027 | Hosting is turned off and apps go offline. `.created.app` addresses can stop working | New hosting live, DNS pointed at it, new address shared |
| March 4, 2027 | Projects, databases, assets and secrets that were not exported are permanently deleted | Final export of everything |

Exports keep working after January 4, until March 4. TechCrunch reports that Skydive, the company's AI agent product, winds down on January 4 as well.

## Why is Anything closing?

The company has not said. Its email, quoted by TechCrunch, reads: "We've made the hard decision to take Anything in a new direction. It will no longer be an AI app builder." TechCrunch wrote that the reason is unclear and that the founders did not answer its questions.

The public numbers do not explain it. TechCrunch reports that Anything raised $11 million at a $100 million valuation in 2025 and said it hit a $2 million revenue run rate within two weeks of launch. Days before this notice we covered the [Rocket.new shutdown](/articles/rocket-new-shutdown), which followed a failed funding round. So within about a week, one builder closed because it ran out of money and another closed with no reason given beyond a change of direction. If you are choosing a builder, neither the size of its last round nor its early revenue tells you how long it will be around.

## What should you do before December 11?

Friday is the last day the Anything agent can touch your app, so use it for the things only that agent can do.

1. Fix what is broken. If a page or a form has a bug you have been putting off, fix it now. From December 11 the published version is frozen.
2. Export everything. Log in, go to anything.com/migrate, choose Export, select your projects and click Export selected. Anything emails a link to one zip with your code, database, assets and secrets. The notice says this works on free and paid accounts. For a single project's code, the Code tab has a Download Project button.
3. Open the zip and look inside. Check that the database export has your real rows in it. Take a second export in early January to catch data that arrived after the first one.
4. Decide on your domain. If you bought it through Anything and want it moved into your own name.com account at no cost, the notice asks you to send your Account Code to support by December 11.

Anything's recommended path is a move to Replit, with a setup prompt it supplies. That works, and it puts your app inside one more company's account. The file export is the path that leaves you holding the code yourself.

[Start a 3-day Youmake trial for $1 and import your repository →](https://www.youmake.dev/)

## What is in the export zip, and why does it need care?

Rocket's export left the real API keys out. Anything's includes them. That saves an afternoon of copying keys by hand. It also makes the zip a file to treat like a password.

- Do not email it to a freelancer or drop it in a shared folder.
- Before you put the code on GitHub, find where the secrets sit in the zip, move those values into a password manager, and keep that file out of the repository. Last month's [Railway breach](/articles/railway-breach-ai-api-keys) showed what leaked AI keys cost their owners.
- Once the new app is live, rotate the keys. They have now passed through an emailed download link.

## How do you move the domain and payments?

The domain has the tightest rules. For a transfer to another registrar, Anything says the domain "must be at least 60 days old" and tells you to start by December 28. Most transfers take about five days, and the new registrar charges one year of registration. The link that shows your transfer code works once and expires after 30 minutes, so copy the code right away. Recreate your DNS records at the new registrar before the transfer completes, or your site and email will drop.

That rule has a consequence the notice does not spell out. A domain bought through Anything after about October 29 will not be 60 days old on December 28. For those, the name.com account move, due this Friday, is the route to ask support about.

If you bought the domain elsewhere and only pointed it at Anything, there is nothing to transfer. You change the DNS records when the new app is live.

Payments go last. If your app charges through Stripe, the notice says to use Release Stripe account on the migrate page only after the new app is live, because releasing "stops payment requests from going through Anything."

## How to rebuild an Anything app with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) for websites, web apps, mobile apps and slide decks. You can start a project from a GitHub repository, keep working on it with the agent, and sync changes back to the repo.

![A Youmake workspace: the agent chat next to a live preview of the app](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

1. Unzip one project's export. Remove the secrets from the folder, then push the code to a private GitHub repository you own.
2. In Youmake, start a new project from that repository.
3. Ask for an inventory before any change. Paste this into the chat:

```
This project was exported from Anything (anything.com), which is closing.
Before changing any code:
1. List the pages, the API routes and the outside services the app calls.
2. List every environment variable the code expects.
3. List anything that depends on Anything's own hosting, database or
   login system, and say what should replace each one.
Do not delete or rename any database table or column.
```

4. Add your environment variables. Connect Supabase from your own account for the data and logins, ask the agent to load the exported data into it, and reconnect Stripe.
5. Test signup, login and checkout in the live preview. Run the security scan, publish to your own domain, then update DNS.
6. Leave GitHub sync on. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership), the repository stays yours and always has the current code.

If the app is a simple site or a landing page, importing may be more work than it is worth. Describe the site to Youmake's [AI website builder](https://www.youmake.dev/ai-website-builder) and paste in your copy and images from the zip. Each agent reply shows the credits it used. Youmake has no free tier: the trial is $1 for 3 days with a card, then Starter is $20 a month.

## Honest limits

- We have not tested importing an Anything export into Youmake, and we have not seen the layout of the zip. Expect the agent to need several rounds, most of them on whatever depended on Anything's hosted database and logins.
- The closure notice says nothing about refunds for Anything subscriptions, and nothing about mobile apps already in an app store. Ask support in writing. An app that calls a backend hosted by Anything should be assumed to lose that backend on January 4.
- Any company can close, Youmake included. What protects you is where things live: code in your GitHub, data in your own database project, the domain at your registrar. Our guide to [AI app builders that let you export your code](/articles/ai-app-builder-code-export) checks eight tools against that list.
- If your account or email shows different dates, trust those.

## FAQ

### When does Anything shut down?

The editor is turned off on December 11, 2026. Hosting ends on January 4, 2027, and apps go offline that day. Data that has not been exported is permanently deleted on March 4, 2027.

### Can I export my Anything app on a free account?

Yes. The closure notice says the export at anything.com/migrate "works on free and paid accounts." You get one zip with code, database, assets and secrets.

### Will my Anything app stay online after January 4?

No. Hosting is turned off and `.created.app` addresses can stop working. To stay online you need the app running on a new host and your domain pointed at it before that date.

Comparing replacements this week? Our list of [Replit alternatives](/articles/replit-alternatives) covers pricing and hand-off, and the piece on [vibe coding technical debt](/articles/vibe-coding-technical-debt) covers upkeep after a move. More guides are in the [vibe coding hub](/topics/vibe-coding).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- Anything documentation, "Anything is closing" (closure notice): https://www.anything.com/docs/closure
- TechCrunch, "Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation" (December 6, 2026): https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/
- Skydive, "A change in direction for Skydive": https://www.skydive.com/blog/a-change-in-direction-for-skydive/
- Youmake, Code ownership: https://www.youmake.dev/features/code-ownership

*Facts checked on December 7, 2026.*
