---
title: "Lovable Drafts: What the Copy Protects and What It Doesn't"
description: "Lovable Drafts let you test changes in a copy of your app. Here is what the copy isolates, what still hits live data, and a safe-change checklist for builders."
date: "2026-12-03"
author: "Khalid BABA"
tags: ["Lovable", "Vibe Coding", "App Testing", "Youmake", "AI App Builder"]
topic: "vibe-coding"
keywords: ["lovable drafts", "lovable rewind", "test ai app changes safely", "lovable drafts database", "staging for vibe coded apps"]
image: "/images/blog/lovable-drafts.jpg"
published: true
---

On November 30, 2026, Lovable bundled five updates into a launch it calls Rewind. The one most builders will touch first is Lovable Drafts: a separate copy of your project, with its own chat and preview, where you can try a risky change before it reaches the app your customers use.

Every AI-built app needs a place like that. But Lovable's own documentation shows that a draft isolates your screens more reliably than your data, and it does not isolate your API keys at all. This guide covers what a draft protects, what it leaves exposed, a checklist to run before any risky change, and how to get the same safety in [Youmake](https://www.youmake.dev/) with the live preview, a GitHub repository and the security scan.

## What did Lovable ship in Rewind?

The Rewind launch page lists five things. It gives no prices or usage limits for any of them.

| Update | What Lovable says it does |
|---|---|
| Smarter builds | Lovable checks its own work in a browser, tests the app's logic, and takes new instructions in the middle of a build without starting over |
| Chats | A place to plan before building, with "free chats every day". Chats can read your projects and connected tools |
| Drafts | "Work on new ideas in a separate copy of your project, with its own chat and preview", then apply the changes to the main project |
| AI in your app | Add chat, images, video, voice or search to your app without your own API keys. Usage comes out of workspace credits |
| Growth tools | Ask for more visitors, and Lovable plans and carries out SEO, ads and organic tactics |

Drafts are older than the bundle. The change that made them useful for more than layout work landed on November 16, when Lovable's changelog said a draft on a project with the built-in backend now "has a backend of its own", filled with example data. The docs say drafts are available on all plans. If you are comparing plans, our [Lovable pricing guide](/articles/lovable-pricing) has the credit tiers.

## Do Lovable Drafts use your real database?

Sometimes. This is the part to read before you test anything that writes data. Everything in the table comes from Lovable's Drafts documentation, checked today.

| Part of your app | What happens in a draft |
|---|---|
| Pages and screens | Isolated. After you accept the draft, visitors see them only once you publish from the main version |
| Database on Lovable's built-in backend | The draft usually gets its own backend with example data. Data you change there stays in the draft |
| Database on your own Supabase project | Shared with the live app. Data changes apply to the live app immediately, and deleting the draft does not undo them |
| Secrets and connected services | Live values in every draft. API calls and emails sent through them are real |
| Payments | Built-in checkout runs in test mode. With your own Stripe live key, payments are real |
| Files tab | Shared by the main version and all drafts |

A draft also falls back to the shared live backend when Lovable can't set up a separate one, so the first row of the database section is not guaranteed even on the built-in backend.

Accepting a draft has its own fine print. Database structure changes, file storage settings and backend functions take effect on the live app right away, before you publish the new screens. Lovable does not back up your database when you accept, and its docs recommend exporting the database first. Anyone with edit access can accept any draft, and no approval step exists. A draft is not a Git branch either: its code reaches a synced repository only after you accept it.

A copy for screens and logic still beats editing the live project and hoping. The word "copy" just sounds like it covers more than it does.

## Why does this matter if you don't use Lovable?

Because the same three layers exist in every AI-built app, and a copy of the project only covers the first one.

Code is the easy layer, because you can duplicate or restore it. Data is harder: a deleted column takes its contents with it, and restoring last week's code does not bring them back. Outside services are the hardest, because an email that went to your customer list stays sent, and a card that got charged stays charged.

AI agents make this worse because their changes are broad. You ask for a waitlist page, and the agent may also tidy a table it thought was unused. Last month's [Vibe Code Bench results](/articles/vibe-code-bench) showed that the best AI model kept only 18 of 50 working apps on track through a series of updates. The risk sits in the later changes, after real users and real data have arrived, which is also where the upkeep bill in our piece on [vibe coding technical debt](/articles/vibe-coding-technical-debt) comes from.

## What should you do before a risky change?

This checklist works in any tool.

1. Sort the change into a layer. Screens only, data structure, or outside services such as payments and email. The last two need the steps below.
2. Export the database before any structure change. Do it even when the tool promises version history, because code history usually stops at the code.
3. Swap live keys for test keys while you test. If your test copy holds live keys, treat every click as real.
4. Add first, remove later. Let the change add tables and columns, and leave renames and deletions for a separate change after the new version has run for a week. Lovable enforces a version of this itself: a draft on a shared backend can add tables and columns but cannot remove or rename existing ones.
5. Decide who says yes. Where no approval step exists, make one by agreement: one named person accepts or publishes, after clicking through signup, login and checkout.

After the change is live, the alerts in our guide to [monitoring a vibe-coded app in production](/articles/monitor-vibe-coded-app-production) will tell you whether it broke something you did not click on.

[Start a 3-day Youmake trial for $1 and run this checklist on your next change →](https://www.youmake.dev/)

## How to test changes safely with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) for websites, web apps, mobile apps and slide decks. It covers the three layers with the preview, your repository and accounts that stay yours.

![A Youmake workspace: the agent explains what changed next to the live preview](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

1. Sync the project to GitHub before the change. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership), the code lives in your own repository, so the commit before the change is your restore point for the code layer.
2. Scope the request so the agent cannot wander. Paste something like this into the chat:

```
Add a "Waitlist" page with a form (name, email) that saves to a new table called waitlist.
Do not rename or delete any existing table or column.
Do not change the login or checkout code.
When you finish, list every file you changed and every database change you made.
```

3. Check the result in the live preview. Click through the new page, then through signup, login and checkout, before you publish anything.
4. Protect the data layer in your own accounts. Youmake connects to Supabase and Stripe, so the database and the payment keys are yours. Export the database from your Supabase project before a structure change, and keep Stripe on test keys while you try a new payment flow.
5. Run the security scan before publishing, then publish to your domain.

Each agent reply shows the credits it used, so you can see what a test cost. If you are weighing the two tools more broadly, our [Youmake vs Lovable comparison](/articles/youmake-vs-lovable) and the list of [Lovable alternatives](/articles/lovable-alternatives) cover pricing, hosting and hand-off.

## Honest limits

- We read Lovable's launch page, documentation and changelog on December 3, 2026. We did not run our own tests of Drafts. Separate draft backends depend on the project setup, so check your own project before trusting the table above.
- The Youmake workflow here is a routine built from GitHub, the preview and the scan. It is not a one-click parallel copy of the project.

## FAQ

### Are Lovable Drafts free?

Drafts are available on all Lovable plans, according to the docs. Creating, updating, accepting and deleting a draft uses no credits. Messages you send inside a draft cost the same credits as messages in the main version.

### Can a Lovable draft change my live data?

Yes, when the draft shares the live backend, which happens with your own Supabase project or when Lovable could not create a separate backend. Secrets and connected services use live values in every draft.

### Can I undo an accepted draft?

Accepted drafts appear in version history, where you can review the changes. Lovable does not back up the database when you accept, so export it first.

More guides like this one are in our [vibe coding hub](/topics/vibe-coding).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- Lovable, Rewind launch page: https://lovable.dev/launch/rewind
- Lovable documentation, Drafts: https://docs.lovable.dev/features/drafts
- Lovable changelog (November 16, 17 and 30, 2026 entries): https://docs.lovable.dev/changelog
- AlphaSignal, "Lovable's Rewind Update Pushes Its $600M App Builder Into Full Software Lifecycle" (November 30, 2026): https://alphasignal.ai/news/lovable-s-rewind-update-pushes-its-600m-app-builder-into-full-software-lifecycle

*Facts checked on December 3, 2026.*
