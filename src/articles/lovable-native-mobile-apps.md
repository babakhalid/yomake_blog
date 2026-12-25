---
title: "Lovable Native Mobile Apps: $99, 12 Testers and the Fine Print"
description: "Lovable native mobile apps launched December 17. What the Expo build includes, the store fees and tester rules it can't remove, and how to plan your app."
date: "2026-12-20"
updated: "2026-12-25"
author: "Khalid BABA"
tags: ["Lovable", "Mobile Apps", "Vibe Coding", "App Store"]
topic: "vibe-coding"
keywords: ["lovable native mobile apps", "lovable mobile app", "lovable ios app", "lovable app store", "vibe code native ios app"]
image: "/images/blog/lovable-native-mobile-apps.jpg"
published: true
---

On December 17, Lovable started building native iOS and Android apps from a prompt. Lovable native mobile apps are Expo and React Native projects, included in every Lovable plan, and Lovable now handles signing, store listings and the upload to App Store Connect. That makes the building part easier, but the stores kept their rules: you still pay Apple $99 a year, Google $25 once, and a new personal Google Play account still needs 12 testers for 14 days before launch. If you want to plan the app before you commit to a store, you can build the mobile version in [Youmake](https://www.youmake.dev/) and keep the code.

This article covers what shipped, the costs and rules no builder removes, and a plan you can follow this week.

## What Lovable shipped on December 17

According to [Lovable's announcement](https://lovable.dev/blog/native-mobile-apps-in-lovable) and [TechCrunch's report](https://techcrunch.com/2026/12/17/lovable-now-lets-you-vibe-code-native-ios-and-android-apps/), the release does four things:

- **One codebase for iPhone and Android**, built with Expo and React Native, with native navigation, camera access and push notifications. The backend (accounts, database, file storage) runs on Lovable Cloud.
- **Cloud device previews** in the browser or desktop app. Each workspace gets 10 free credits of cloud preview time a week, which Lovable estimates at about two hours. After that, previews cost credits per minute.
- **Store preparation.** Lovable builds and signs the app, drafts the icon, listing text, keywords and screenshots, creates a reviewer test account, and checks the listing against store guidelines.
- **Submission.** For Apple, Lovable uploads the build to App Store Connect and you submit from Lovable. For Google Play, Lovable packages one file that you upload yourself in Play Console.

Mobile builds use regular credits. Until December 31, the first prompt that starts a mobile app is free up to 20 credits, once per workspace. For plan prices, see our [Lovable pricing breakdown](/articles/lovable-pricing): Pro is $25 a month for 100 credits on the official page as of today.

## What it doesn't change for you

Lovable automates the paperwork, but Apple and Google still set the rules, and these rules decide your launch date.

| Requirement | What it costs or takes | Source |
|---|---|---|
| Apple Developer Program | $99 per membership year | Apple |
| Google Play developer account | $25 one-time fee | Google |
| New personal Google Play account | Closed test with 12+ testers opted in for 14 days in a row | Lovable |
| Installing on your own iPhone | TestFlight, which needs your Apple developer account; builds expire after 90 days | Lovable |
| Every store app | A privacy policy page and a support page | Lovable |

People tend to miss two details here. First, cloud previews cannot use the camera, so any feature that scans, photographs or records needs a real phone and a developer account before you can test it. Second, the 14-day Google Play test starts only after you have 12 people opted in. If you don't have 12 testers lined up, the clock doesn't start. Our guide to [publishing a Google AI Studio Android app](/articles/google-ai-studio-android-app) walks through that closed test in detail.

TechCrunch also notes that a wave of new AI-built apps could slow store review times, so leave slack in your launch date. Every iPhone app also has to answer two new [App Store age rating questions](/articles/app-store-age-rating-questions) by January 12, covering location sharing and dating features.

## Do you need a store app at all?

Before you pay two developer fees, decide whether your idea needs to be in a store. A web app on your own domain opens on any phone, skips review and updates the moment you publish.

A store app makes sense when:

- The app needs push notifications, the camera or offline use as a core feature.
- Your users expect to find it by searching the App Store or Google Play.
- People will open it daily, so an icon on the home screen matters.

A web app is enough when:

- It's a booking page, client portal, directory, calculator or internal tool.
- You are still testing whether anyone wants it.
- You change it often and don't want each fix to wait for review.

Many founders do both in order: ship the web app, find ten paying users, then build the store version. That order also gives you the 12 testers Google asks for.

## What to do this week

1. **Write the one-sentence brief.** Who uses the app and what job it does. If you can't write it, a store submission won't help.
2. **List the native features you need.** Camera, push, offline. If the list is empty, start with a web app.
3. **Open the developer accounts early.** Apple enrollment and Google identity checks can take days, and they block TestFlight and the Play closed test.
4. **Recruit 12 testers now** if you plan to use a new personal Google Play account. Friends, customers or a small community all count.
5. **Write the privacy policy and support page.** Both stores require them. A simple site with those two pages is enough.
6. **Keep the code where you can reach it.** Lovable says the Expo project sits in the project's expo folder and syncs to Git. Whatever tool you use, make sure a developer can open the project. Our guide to [AI app builders that export code](/articles/ai-app-builder-code-export) explains why this matters, and the [Anything shutdown](/articles/anything-shutdown) showed what happens to hosted apps when a platform closes.

If you want the app and its website in one place, [start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build both from the same workspace.

## How to do this with Youmake

Youmake builds websites, web apps, mobile apps and slide decks from a description, with a live preview next to the agent chat. Here is how to plan a store-bound app with it.

![The Youmake composer where you choose Mobile App and describe your idea](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

1. **Open the composer and pick Mobile App.** Paste a specific prompt:

   > Build a mobile app for a neighborhood dog-walking service. Screens: a sign-in screen, a weekly schedule, a walk detail screen with a "walk finished" button that sends the owner a short update, and a profile screen. Large tap targets, one-handed use, no ads, no social feed.

2. **Refine in the agent chat.** Ask for one change per message and watch the preview. The chat shows the credit cost of each request.
3. **Connect the backend.** Add Supabase for accounts and stored walks, and Stripe if you charge for bookings.
4. **Build the support site in the same workspace.** Create a website project with the landing page, privacy policy and support page the stores ask for, and publish it to your own domain with the [AI website builder](https://www.youmake.dev/ai-website-builder).
5. **Run the security scan, then export the code or sync to GitHub.** Youmake does not list App Store or Google Play submission as a feature, so a developer (or you, with your own developer accounts) handles signing and upload from the exported project. The [code ownership page](https://www.youmake.dev/features/code-ownership) covers export and GitHub sync.

For a longer walkthrough of prompts and screens, see our [AI mobile app builder](/articles/ai-mobile-app-builder) guide. If you are comparing tools, [Youmake vs Lovable](/articles/youmake-vs-lovable) lays out the differences, and the [AI app builder](/articles/best-ai-app-builders) roundup covers the wider market.

## Honest limits

- No builder removes the store fees, the Google tester rule or Apple's review. Budget $124 in developer fees for both stores in year one, before any plan or credit costs.
- Youmake has no free plan. It starts with a $1, 3-day trial (card required), then Starter at $20 a month, Builder at $45 and Agency at $120.
- Store submission from Youmake is not a listed feature today. If one-click submission is your top requirement, factor that into your choice.
- An AI-built app is a first version. Have a developer review anything that handles payments, health data or children's data before it goes to review.

## FAQ

**Is Lovable's mobile app builder free?**
Mobile builds use regular credits on any plan. Until December 31, Lovable covers the first prompt that starts a mobile app, up to 20 credits, once per workspace. Store developer fees are separate.

**How do I test a Lovable app on my own phone?**
On Android, Lovable gives you a QR code to install it. On iPhone and iPad it uses TestFlight, which requires connecting your Apple developer account, and TestFlight builds expire after 90 days.

**Can I publish a web app instead of a store app?**
Yes. A web app on your own domain opens on iPhone and Android without store review. More options are in the [vibe coding hub](/topics/vibe-coding).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- https://lovable.dev/blog/native-mobile-apps-in-lovable
- https://techcrunch.com/2026/12/17/lovable-now-lets-you-vibe-code-native-ios-and-android-apps/
- https://lovable.dev/pricing
- https://developer.apple.com/programs/enroll/
- https://support.google.com/googleplay/android-developer/answer/6112435
- https://www.youmake.dev/pricing

*Facts checked on December 20, 2026.*
