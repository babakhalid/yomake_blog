---
title: "App Store Age Rating Questions: 2 to Answer by January 12"
description: "Apple added two App Store age rating questions, due January 12, 2027 for every app. See what counts, what a yes does to your rating, and how to check your app."
date: "2026-12-25"
author: "Khalid BABA"
tags: ["App Store", "Apple", "Mobile Apps", "Vibe Coding"]
topic: "vibe-coding"
keywords: ["app store age rating questions", "app store age rating", "app store connect age rating deadline", "shared location age rating", "app store age rating january 12 2027"]
image: "/images/blog/app-store-age-rating-questions.jpg"
published: true
---

Apple has added two App Store age rating questions, and every app in the store needs answers by January 12, 2027. One asks whether your app shares someone's real-world location with another person. The other asks about dating features and romantic AI companions.

Most apps can answer no to both. If an AI tool wrote yours, check first, because you may not know everything it put in there. If you build with [Youmake](https://www.youmake.dev/), you can ask the agent to check, and there is a prompt for that below.

## What are the two new App Store age rating questions?

Apple announced them on November 2. Its release notes say they went live in App Store Connect on November 19. You declare whether your app includes:

- **Shared Location:** "Sharing of real-world location with another person or group." Apple's definitions page adds that this covers current or ongoing location, live or background sharing, and precise or approximate location.
- **Dating and Relationships:** features that connect real people for dating or relationships, or "a virtual companion that engages a user in sexual or romantic content." Apple counts scripted companions as well as generated ones.

You already have to answer both when you submit an update or edit your questionnaire. The January 12 date catches everyone else, including the app you shipped last spring and haven't touched since.

## What does a yes do to your rating?

| If you declare | Global rating | Brazil |
|---|---|---|
| Shared Location | Allowed at 4+ | A16 |
| Dating and Relationships | 18+ minimum | A18 |

A yes on location costs you little outside Brazil. Apple lists Shared Location among the things a 4+ app may contain. Its Korea and Vietnam tables also keep it in the lowest band.

Brazil is stricter. If your app shares location between parents and children, Apple says you can ask Brazil's Ministry of Justice for an official rating, which may be lower.

A yes on dating costs more. Since February 24, Apple has blocked people in Australia, Brazil and Singapore from downloading 18+ apps until it confirms they are adults.

## Does your app count?

Apple gives definitions but few examples. This table is my reading of its wording, so check any close call with Apple.

| Feature | Likely answer | Why |
|---|---|---|
| Customers watch a driver or dog walker on a live map | Shared Location: yes | One person sees another's location |
| Members see each other on a map | Shared Location: yes | Shared with a group |
| "Send my location" in a chat | Shared Location: yes | Approximate location counts too |
| Store finder that sorts branches by distance | Shared Location: no | Nobody else sees where the user is |
| Support bot or AI tutor | Dating: no | No romantic or sexual content |
| AI character that flirts | Dating: yes | Generated companions are included |
| Matching founders with cofounders | Dating: probably no | The connection is professional |

Open-ended AI characters are the awkward case. If yours will play along when a user turns romantic, a "no" is hard to defend. Either block that behavior and test the block, or accept 18+. Colorado and Washington also have companion-bot rules starting January 1, covered in [AI chatbot laws 2027](/articles/ai-chatbot-laws-2027).

## Why should you check the code if AI wrote it?

You asked for a booking app. The builder may have added a map, a chat library or a profile page with a location field, and you may have approved it without noticing.

Apple expects you to know. Guideline 2.3.6 says to answer the age rating questions honestly, and that a wrong rating "could trigger an inquiry from government regulators." Guideline 2.5.19 says apps must not include "any hidden, dormant, or undocumented features." A half-built location screen behind a switch is a reason to clean up before you answer.

## What should you do before January 12?

1. List every app on your Apple developer account, including the ones you stopped updating.
2. Check each one for location sharing and for AI characters. Use the prompt below, then tap through the app on a phone.
3. Remove what you don't use. If nobody opens the live map, delete it and ship an update.
4. Open App Store Connect, pick the app, and go to App Information under General. Edit the age rating there and answer the questions. You need the Account Holder, Admin, App Manager or Marketing role.
5. Look at the global and regional ratings Apple shows after you save, especially Brazil if you have users there.
6. Write down why you answered the way you did. Apple has added questions twice since July, so you will probably need that note again.

If you build for clients, send them this list today. Guideline 4.2.6 rejects apps made with an app generation service unless the content's owner submits them, so the account should be the client's, and so is the deadline.

Haven't built the app yet? Decide on location and chat features before the first prompt. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and put those limits in your brief.

## How to do this with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) for websites, web apps, mobile apps and slides. You describe what you want, watch a live preview, and ask an agent for changes in chat.

![The Youmake workspace, with the agent chat beside a live preview](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

For an app that already exists, open the project, or import its GitHub repo, and paste this:

> Review this app before I answer Apple's age rating questions. Don't change anything yet. List every place where the app reads, stores or sends a user's location, and say who can see it. List every chat, AI character or matching feature, and say whether it could produce romantic or sexual content. Include unused screens, feature switches and third-party libraries. For each item, give me the file name and one plain-English sentence on what it does.

Then:

1. Open each file or screen on the list and confirm it does what the agent says.
2. Ask for one removal at a time: "Delete the live map screen and stop asking for location permission."
3. If the app has an AI chat, tell the agent to refuse romantic and sexual requests, then try to break it yourself with ten messages.
4. Check the preview, and run the security scan.
5. [Export the code or sync it to GitHub](https://www.youmake.dev/features/code-ownership) so the build you submit matches the one you reviewed.

For a new app, add one line to your first prompt: "Never share a user's location with other users, and don't include any AI companion." Our [AI mobile app builder](/articles/ai-mobile-app-builder) guide has a full starter prompt.

You could also skip the store. A web app on your own domain has no App Store questionnaire, and it opens on any phone. For booking pages and client portals that is often enough.

## Honest limits

- Youmake does not list App Store submission as a feature. You or a developer sign and upload the build from the exported project. The fees and steps are in our look at [native mobile apps from a prompt](/articles/lovable-native-mobile-apps).
- An agent's review can miss things. You sign the answers, so check them.
- Apple hasn't said what happens to apps that miss January 12. For the previous round, due January 31, 2026, it told developers to answer "to avoid an interruption when submitting your app updates." I expect the same this time, but that is a guess.
- This covers Apple only. Google Play has its own process, and our guide to [publishing an Android app](/articles/google-ai-studio-android-app) covers its tester rule.
- I'm not a lawyer. Get advice if your app is aimed at children or dating.

## FAQ

### Do I have to answer if my app has no location or dating features?

Yes. Apple says all apps must have the declarations completed by January 12, 2027. You answer no to both.

### Will Shared Location raise my app's age rating?

In Brazil, yes, to A16. Apple's global table allows it at 4+, so your rating elsewhere depends on your other answers.

### Does an AI chatbot make my app 18+?

Not by itself. The Dating and Relationships question covers a virtual companion that engages the user in sexual or romantic content. A support bot or tutor that refuses those topics doesn't fit that description.

## Answer the two questions this week

The form is short. Finding out what is in your app takes longer, so start there. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/), import the repo and run the review prompt. More guides for people building this way are in the [vibe coding hub](/topics/vibe-coding).

## Sources

- Apple, New age rating content descriptors in App Store Connect (November 2, 2026): https://developer.apple.com/news/?id=yxkh08us
- Apple, App Store Connect release notes (November 19, 2026): https://developer.apple.com/help/app-store-connect/release-notes/
- Apple, Age ratings values and definitions: https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/
- Apple, Set an app age rating: https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/
- Apple, App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple, Age requirements in Brazil, Australia, Singapore, Utah and Louisiana (February 24, 2026): https://developer.apple.com/news/?id=f5zj08ey
- Apple, Upcoming requirements: https://developer.apple.com/news/upcoming-requirements/
- Trend & Ticker, App Store age rating deadline set for January 12 (December 19, 2026): https://trendandticker.com/news/technology/2026-12-19/app-store-age-rating-dating-location-january-12

*Facts checked on December 25, 2026.*
