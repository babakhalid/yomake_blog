---
title: "Google AI Studio Android App: 12 Testers, 14 Days to Launch"
description: "Google AI Studio now builds Android apps with a database and sign-in. See what it generates, the Google Play testing wait, and how to launch on the web first."
date: "2026-12-11"
author: "Khalid BABA"
tags: ["Google AI Studio", "Android Apps", "Vibe Coding", "Google Play", "Youmake"]
topic: "vibe-coding"
keywords: ["google ai studio android app", "build android app with google ai studio", "google ai studio google play", "ai android app builder", "google play 12 testers 14 days"]
image: "/images/blog/google-ai-studio-android-app.jpg"
updated: "2026-12-29"
published: true
---

A Google AI Studio Android app can now have a real backend. Google announced on November 17, 2026 that the Build agent adds a cloud database, Google Sign-In and Gemini features to the Kotlin apps it generates, and InfoQ's write-up on December 8 put the update in front of a lot more developers this week. Until now, Google says, these apps were "limited to local session storage".

Building got faster, but launching did not. A new personal Google Play account still has to keep 12 testers in a closed test for 14 days before it can ask for a public release. This guide covers what AI Studio generates, what it leaves to you, and how to put a web version in front of customers with [Youmake](https://www.youmake.dev/) while the Play clock runs.

## What changed in Google AI Studio for Android apps?

You describe the app in a prompt. The Build agent writes a Kotlin project with a Jetpack Compose interface, and it now notices when the prompt needs stored data, accounts or AI, then sets up the matching Firebase service.

| Piece | What Google says the agent does |
|---|---|
| Cloud Firestore | Creates the database, configures the Android SDK and writes Security Rules. Offline caching syncs when the connection returns |
| Firebase Authentication | Adds Google Sign-In with per-user rules, so "users can only read and write their own documents" |
| Firebase AI Logic | Lets the app call Gemini models while credentials stay on the server side |
| Firebase App Check | Verifies that requests come from the real app |
| Emulator | Faster startup, a 1200p HD toggle, live audio in the browser, and a screenshot button that attaches the frame to your prompt |

The announcement lists no prices or usage quotas for the Firebase services. Check Firebase's own pricing before you put an app with real users on it.

## Can you publish a Google AI Studio Android app to Google Play?

To testers, yes. To the public, only after the step AI Studio does not do for you.

Google's AI Studio documentation says publishing goes to the internal testing track, which holds up to 100 testers, and that "production releases must be managed in the Google Play Console". You need a Google Play developer account, which costs a one-time $25 registration fee.

Then comes the rule that catches first-time builders. Google's Play Console help says: "Developers with personal accounts created after November 13, 2023, must run a closed test." At least 12 testers must have been opted in continuously for the preceding 14 days before you can apply for production access. A tester who opts out and back in restarts the count, and Google says the review of that application usually takes seven days or less.

| Stage | Where it happens | Time |
|---|---|---|
| Build the app | AI Studio | Minutes to hours |
| Share with up to 100 internal testers | AI Studio publish panel | Same day |
| Closed test with 12 opted-in testers | Play Console | 14 days, continuous |
| Production access review | Play Console | Usually seven days or less |

With a new personal account, plan on two to three weeks between "it works" and "anyone can install it". Recruit the 12 testers on the day you start building. The same rule applies to [Lovable native mobile apps](/articles/lovable-native-mobile-apps), which launched on December 17 with store submission built in.

## What does this change for people who build with AI?

For an Android-only product, the update removes the step where a prompt-built prototype used to stall: wiring the database, sign-in and security rules by hand. The agent now does that in the same conversation.

The documentation is also specific about what you do not get:

- Android phones and tablets only. Wear OS, Android TV and iOS are not covered.
- Jetpack Compose only, in a single-activity, single-module project. Java and XML layouts are not supported.
- Client-side only. Secrets management and multiplayer are listed as web-only features.
- Export is a ZIP download. GitHub export is "not yet available" for Android projects.
- The emulator has no camera, NFC or Bluetooth, and Google Sign-In does not work inside it. You have to test the login you just generated on a real phone.

If half your customers carry iPhones, an Android-only app covers half your market. If you plan to hand the project to a developer later, a ZIP file is a weaker hand-off than a repository with history, which is why we keep a separate guide to [AI builders that export code](/articles/ai-app-builder-code-export). Keeping your own copy stopped being theoretical this week: [Anything closes its editor today](/articles/anything-shutdown), and its users are exporting what they can.

## What should you do now?

1. Decide whether you need the store at all. A booking tool, a client portal or an internal checklist works in a phone browser. A store listing matters most when people search the store for you or when you need device hardware.
2. If you need Android, open the Play developer account now and line up 12 people who will stay in the test for 14 days. Friends who uninstall on day three cost you the whole two weeks.
3. Build the Android app in AI Studio, then test sign-in on a physical device, since the emulator cannot.
4. Download the ZIP after every working session and keep the copies somewhere you control.
5. Read the generated Firestore rules before real data goes in. The agent writes them, but you answer for them.
6. Put a web version live during the 14 days, so the wait produces signups and feedback.

[Start a 3-day Youmake trial for $1 and have the web version live before the Play test ends →](https://www.youmake.dev/)

## How to launch the same app on the web with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes websites, web apps, mobile apps and slide decks from a description, with a live preview next to the agent chat. A web app published to your own domain has no store review, and anyone with the link can open it on an iPhone or an Android phone.

![The Youmake composer where you pick the project type and describe your idea](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

Say the Android app is a class booking tool for a yoga studio. The web version takes five steps.

1. Open the composer and pick Web App. Pick Mobile App if you want the mobile project type instead. Our [AI mobile app builder guide](/articles/ai-mobile-app-builder) walks through that route.
2. Paste a prompt that names the user, the screens and the rules:

```
Build a web app for a yoga studio, designed for phones first.
Screens: this week's class schedule, a class detail page with a "Book a spot" button,
"My bookings" for signed-in members, and an admin page where the owner adds classes.
Rules: a class holds 12 people. A member cannot book the same class twice.
Members sign in with email. Calm colors, large tap targets.
```

3. Refine in the chat while you watch the preview. Ask for one change per message, and check the credit cost shown on each reply.
4. Connect Supabase for members and bookings, and Stripe if the studio sells class passes. Both accounts stay yours.
5. Run the security scan, publish to your domain, and sync the project to GitHub. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership), the repository belongs to you from the first commit.

Send the link to the same 12 people testing the Android build and ask where they got stuck.

New to building this way? Start with [how to build an app without coding](/articles/how-to-build-app-without-coding) or our explainer on [what vibe coding is](/articles/what-is-vibe-coding).

## Honest limits

- We read Google's announcement, the AI Studio documentation and the Play Console help pages on December 11, 2026. We did not build and submit an app ourselves, so the timings above are Google's stated minimums.
- The 14-day closed test applies to personal accounts created after November 13, 2023. Google's rule names personal accounts, and organization accounts go through a different verification process. Sharing the APK outside Play has its own rule from 2027, covered in our guide to [Android developer verification](/articles/android-developer-verification).
- A web app is not a store listing. People will not find it by searching Google Play, and it cannot use every device feature a native app can.
- Youmake has no free plan. The entry point is a 3-day trial for $1 with a card, then Starter at $20 a month, Builder at $45 and Agency at $120.

## FAQ

### Is Google AI Studio free for building Android apps?

Google's announcement and documentation give no price for AI Studio or for the Firebase services it sets up. The one cost they state is the $25 one-time Google Play developer registration fee.

### Can Google AI Studio build an iPhone app?

No. The documentation covers Android phones and tablets only. To reach iPhone users on day one, give them a web app they can open in the browser.

### How long before my app is public on Google Play?

With a new personal developer account, at least 14 days of closed testing with 12 opted-in testers, plus a production review that Google says usually takes seven days or less.

More guides like this are in our [vibe coding hub](/topics/vibe-coding). Once your app is live, set up the checks in our guide to [monitoring a vibe-coded app in production](/articles/monitor-vibe-coded-app-production).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- Google Developers Blog, "Build full-stack Android apps with Gemini in Google AI Studio" (November 17, 2026): https://developers.googleblog.com/build-full-stack-android-apps-with-gemini-in-google-ai-studio/
- Google AI Studio documentation, "Build Android apps in Google AI Studio": https://aistudio.google.com/docs/aistudio-android
- Google Play Console Help, app testing requirements for new personal developer accounts: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en
- Google Play Console Help, creating a developer account: https://support.google.com/googleplay/android-developer/answer/6112435?hl=en
- InfoQ, "Google Extends AI Studio to Support Full-Stack, Firebase-Powered Android Apps" (December 8, 2026): https://www.infoq.com/news/2026/12/google-ai-studio-full-stack-apps/

*Facts checked on December 11, 2026.*
