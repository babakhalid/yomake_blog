---
title: "Rocket.new Shutdown: 6 Things to Move Before December 31"
description: "Rocket.new shutdown dates: building ends December 5 and the platform closes December 31, 2026. Six things to move out, and how to keep the app going in Youmake."
date: "2026-12-04"
updated: "2026-12-07"
author: "Khalid BABA"
tags: ["Founders", "Rocket.new", "Code Export", "MVP", "Youmake"]
topic: "founders"
keywords: ["rocket.new shutdown", "rocket.new shutting down", "rocket.new alternative", "rocket.new export code", "move app from rocket.new"]
image: "/images/blog/rocket-new-shutdown.jpg"
published: true
---

Rocket.new, the AI app builder its own site says 1.5 million people have tried, closes on December 31, 2026. The Rocket.new shutdown reached users by email, and TechCrunch reported it on November 29. The date that bites first is this Saturday, December 5: it is the last day you can build or change anything inside Rocket.

If your MVP lives there, you have four weeks to move six things, and the code is only the first. This guide lists the dates, the six things in the order to move them, and how to carry on from your GitHub repository in [Youmake](https://www.youmake.dev/), which can import an existing repo and publish it to your own domain.

## What are the Rocket.new shutdown dates?

Rocket has not published the notice on its website, and its homepage showed no sign of it when we checked today. The dates below come from press reports of the email (TechCrunch on November 29, Analytics India Magazine on November 30).

| Date | What happens |
|---|---|
| Already in effect | New sign-ups, subscriptions, renewals, plan changes and credit top-ups are paused |
| December 5 | Last day for anything that uses credits, including building with the AI |
| December 6 to 31 | Project downloads, publishing, custom domains, GitHub sync and Android APK downloads stay available |
| December 31 | The platform closes. Accounts, projects and data become inaccessible |
| After December 31 | Sites hosted on Rocket go offline, including those on custom domains |

Subscribers whose paid plan runs past December 5 are due a refund for the unused time, sent to the original payment method before the closing date, according to the same reports.

## Why is Rocket.new closing?

A funding round fell through. Rocket told TechCrunch it had been raising $40 million to $50 million, that investors canceled the round after its CEO had a serious medical event, and that the company had only a couple of months of runway left. An outside agency is running the wind-down.

Rocket had real backing. It raised a $15 million seed round led by Salesforce Ventures in 2025, with Accel participating. Funding and a big user count told its customers nothing about how long it would stay open. When you pick a tool for your MVP, the question worth asking is which parts of the app sit in accounts with your name on them.

## What do you need to move, and in what order?

Rocket's documentation describes each piece. Move them in this order.

1. Start with the code. Open the project in a desktop browser, click the Code button, then the Download icon. You get a ZIP with the source files and configuration. Rocket's docs say downloading "requires a paid plan (Pro or above)" and does not work from the mobile app. Because upgrades are paused, free-plan users should email Rocket support now and ask for an export.
2. Make a GitHub copy. Push the project to a repository you own. For Next.js TypeScript projects, Rocket pushes to a branch called `rocket-update` and opens a pull request to `main`. Merge it, or your main branch will not have the latest code. Other project types use a manual Push button. Sync also needs a paid plan.
3. Copy the secrets. The ZIP holds environment variable templates with placeholder values. Your real API keys are not in it. Copy each value out of the project's settings by hand, and store them in a password manager. Do not paste them into the repository: last month's [Railway breach](/articles/railway-breach-ai-api-keys) showed what stolen AI keys cost.
4. Check the database. If your app uses Supabase, check which Supabase organization owns the project. If it is yours, the data stays where it is. Export a backup anyway.
5. Fix payments. If you charge through Stripe, the account stays yours, but any webhook that points to a Rocket-hosted address will stop receiving events once the site is gone. Update the address after you redeploy.
6. Move hosting and the domain. Rocket's docs say custom domains are "connected on Rocket's Vercel account". Your app has to be deployed somewhere else, and your DNS records have to point there. Rocket's docs note that DNS changes can take up to 48 hours, so do not leave this for December 30.

Steps 1 and 2 are the urgent ones. Do them before Saturday if you can, while the AI can still fix anything you find broken.

[Start a 3-day Youmake trial for $1 and import your repository →](https://www.youmake.dev/)

## How to move a Rocket.new app to Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) for websites, web apps, mobile apps and slide decks. You can start a project by importing a GitHub repository, keep working on it with the agent, and sync the changes back. That makes the repository from step 2 your bridge.

![A Youmake workspace: the agent chat next to a live preview of the app](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

1. Finish steps 1 to 3 above, so the latest code is on the `main` branch of a repository you own and the secrets are in your password manager.
2. In Youmake, start a new project from that GitHub repository.
3. Ask the agent for an inventory before it changes anything. Paste this into the chat:

```
This project was exported from Rocket.new. Before changing any code:
1. List the pages, the API routes and the outside services the app calls.
2. List every environment variable the code expects.
3. Tell me what needs to change so the app runs here and can be published.
Do not rename or delete any database table or column.
```

4. Add your environment variables, then reconnect Supabase and Stripe from your own accounts. Check signup, login and checkout in the live preview.
5. Run the security scan, then publish to your own domain and update the DNS records at your registrar.
6. Keep the GitHub sync on. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership), the code stays in your repository, so the next move, if there is one, starts from a copy you already hold.

Each agent reply shows the credits it used. Youmake is paid from the start: the trial is $1 for 3 days with a card, then Starter is $20 a month.

## How do you avoid this next time?

Any company can close, and that includes Youmake. You cannot pick a tool that is guaranteed to outlive your startup, so set things up so a closure costs you a weekend. Four things should be in accounts you own from the first day:

- the code, in your GitHub
- the data and user logins, in your own database project
- the payment account
- the domain, at your own registrar

Check this before you have customers. Our guide to [AI app builders that let you export your code](/articles/ai-app-builder-code-export) compares how eight tools handle it, and the [day OpenAI bought Odessia](/articles/openai-acquires-odessia) shows the version of this story where users got no notice at all. Rocket's customers got about a month. Days later the [Anything shutdown](/articles/anything-shutdown) gave users of another AI app builder less than a week before its editor closed. Agent workflows carry the same risk: see what teams are doing after the [OpenAI Agent Builder shutdown](/articles/openai-agent-builder-shutdown) on November 30.

TechCrunch described Rocket as a rival to Lovable and Replit, so some readers will be comparing replacements this week. Our lists of [Lovable alternatives](/articles/lovable-alternatives) and [Replit alternatives](/articles/replit-alternatives) cover pricing and hand-off. If the move leaves you with spare time and no customers yet, the numbers in our [solo founder statistics](/articles/solo-founder-statistics) piece argue for spending it on selling.

## Honest limits

- We have not seen Rocket's email. The dates come from press reports that agree with each other, and the export steps come from Rocket's public documentation, read on December 4, 2026. If your account shows different dates, trust your account.
- We have not tested importing a Rocket export into Youmake. Expect the agent to need a few rounds of fixes, as with any imported codebase.
- Rocket's mobile apps are Flutter projects. Plan on rebuilding a mobile app from a description, not on a straight import.
- We could not confirm whether free-plan users can export during the wind-down. Ask Rocket support in writing.

## FAQ

### When does Rocket.new shut down?

The platform closes on December 31, 2026. Building with the AI ends on December 5. Downloads, GitHub sync and hosting tools remain until the closing date.

### Will my Rocket.new site stay online after December 31?

No. Reports of the notice say hosted sites go offline, including those on custom domains. Downloading the code does not keep the site running. You have to deploy it somewhere else and repoint your domain.

### Is my database deleted when Rocket.new closes?

Not if it sits in a Supabase organization you own. Log in to Supabase directly, confirm you own the project and export a backup.

More guides for people building a company with AI are in our [founders hub](/topics/founders).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- TechCrunch, "Rocket, an Indian rival to Lovable and Replit, is shutting down" (November 29, 2026): https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/
- Analytics India Magazine, "Rocket New to Shut Down AI Vibe-Coding Platform After Funding Setback" (November 30, 2026): https://analyticsindiamag.com/ai-news/rocket-new-to-shut-down-ai-vibe-coding-platform-after-funding-setback
- Rocket documentation, Code view and download: https://docs.rocket.new/build/editor/code
- Rocket documentation, GitHub code sync: https://docs.rocket.new/build/connectors/github/code-sync
- Rocket documentation, Custom domain: https://docs.rocket.new/build/launch-web/custom-domain
- Rocket homepage (user count): https://www.rocket.new/
- Youmake, Code ownership: https://www.youmake.dev/features/code-ownership

*Facts checked on December 4, 2026.*
