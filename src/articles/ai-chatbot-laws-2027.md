---
title: "AI Chatbot Laws 2027: Which Bots Are Exempt on January 1"
description: "Three state AI chatbot laws start on January 1, 2027. A four-question test to see if your website bot or AI app is covered, and what to add if it is."
date: "2026-12-09"
updated: "2026-12-31"
author: "Khalid BABA"
tags: ["AI Regulation", "Chatbots", "Small Business", "AI Apps", "Youmake"]
topic: "ai-industry"
keywords: ["ai chatbot laws 2027", "ai chatbot disclosure law", "colorado chatbot law", "washington ai companion chatbot law", "california ab 1609"]
image: "/images/blog/ai-chatbot-laws-2027.jpg"
published: true
---

Three state AI chatbot laws take effect on January 1, 2027, in Colorado, Washington and California. Law firm Morrison Foerster listed chatbot safeguards in the 2027 calendar of US AI laws it published on December 4. All three stop a bot from passing as a person. Colorado and Washington also require a self-harm response plan, and Colorado adds age estimation.

For most small sites, the AI chatbot laws of 2027 change little: a support chatbot on a small business site is probably exempt from all three. An app whose product is the conversation itself, such as a coach, a companion or an advice bot, is probably covered. Below is a four-question test taken from the statutes. If your site or app runs on [Youmake](https://www.youmake.dev/), you can make each change from the agent chat with the prompt further down.

## What changes on January 1, 2027?

| Law | Who it reaches | Main duties | Enforcement |
|---|---|---|---|
| Colorado HB26-1263 | Operators of a public "conversational artificial intelligence service" | AI disclosure, age estimation, protections for minors, self-harm protocol, yearly report to the attorney general | Attorney general, under the Colorado Consumer Protection Act |
| Washington HB 2225 | Operators of an "AI companion chatbot" available to users in Washington | AI disclosure at the start and every three hours, protections for minors, a published self-harm protocol | Washington's Consumer Protection Act |
| California AB 1609 | Businesses with more than $500 million in national gross annual revenue | No passing off a customer service bot as human, a route to a human agent | Prosecutors only |

Colorado's governor signed HB26-1263 on May 29, 2026. Washington's approved HB 2225 on March 24.

## Does my website's support chatbot have to comply?

These four questions come from the enacted definitions.

**1. Is customer service the bot's main job?** Colorado's definition excludes software that is "primarily designed to provide commerce-related or transactional assistance," and the list that follows names shopping, ordering, returns, customer support and customer service. Washington excludes a bot used only for customer service, as long as it does not "sustain a relationship across multiple interactions" and produce replies likely to draw an emotional response. A returns bot on a store is excluded under both.

**2. Is the bot a feature inside a bigger product?** Colorado also excludes a chat feature inside another app when the app is not itself a conversational AI service and the feature is not designed to simulate emotional companionship. A help assistant inside your booking app fits. An app whose home screen is "talk to your AI coach" does not.

**3. Is it narrow and safe by design?** Colorado excludes tools limited to "a narrow and discrete topic" that cannot generate sexually explicit content or hold a dialogue about suicide or self-harm. A bot that only answers questions about your gym's class schedule qualifies. A general wellness coach does not.

**4. Does it remember people and act like a friend?** Washington's law targets a bot that gives "adaptive, human-like responses" and "is able to sustain a relationship across multiple interactions." If your bot has a persona and remembers past chats, treat it as covered in Washington.

California's AB 1609 applies only above $500 million in revenue. A November 18 summary by law firm Hogan Lovells lists what those companies owe customers: a clear disclosure when a reasonable person could be misled, and a good-faith effort to connect them to a human within 15 minutes.

Older summaries can mislead. A July research note from the Cloud Security Alliance read Colorado's law as reaching customer service bots, but the signed act lists customer support and customer service among its exclusions.

## What a covered chatbot must do

**Say it is an AI, more than once.** Colorado requires the disclosure at the start of a user's first interaction each day, then as a persistent notice or at least once every three hours, and whenever a user asks if they are talking to a human. Washington requires it at the start and at least every three hours, and tells operators to stop the bot from claiming to be human.

**Estimate age.** Colorado says an operator "shall use commercially reasonable methods or generally accepted methods to estimate the age" of users. Once you know a user is under 18, more rules apply. You must take measures to prevent sexual content and replies that simulate romantic companionship, stop awarding points at unpredictable intervals to drive engagement, and offer privacy tools to the minor and a parent.

**Have a self-harm protocol.** Both laws require one. Colorado's must refer the user to a crisis service such as a suicide hotline or crisis text line. Washington also makes you publish the protocol on your website and in the app, with the number of crisis referrals you issued in the previous calendar year. Colorado wants a yearly report to the attorney general's office instead, starting July 1, 2027.

**Do not pose as a professional.** Colorado bars any wording in the ads, interface or outputs that says the bot's answers are provided by, endorsed by or equivalent to a licensed health care, legal or mental health professional, or a qualified dietitian. Remove a tagline like "Your AI therapist."

The Cloud Security Alliance note says Colorado's consumer protection law allows civil penalties of up to $20,000 per violation. Washington declares a violation an unfair or deceptive act under its Consumer Protection Act, and law firm BakerHostetler writes that individuals can sue under that act.

**[Add the AI notice and safety page to your app today: start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)**

## A second Colorado law, if your app scores people

Colorado's SB26-189 also applies from January 1, 2027. It covers automated tools that materially influence a decision about someone's education, employment, housing, lending, insurance, health care or essential government services. Deployers must give notice at the point of interaction, and a person who gets an adverse outcome can ask for human review. If you built a tenant screening form or a tool that ranks applicants, read that law first. Our guide to the [Colorado AI law for small business](/articles/colorado-ai-law-small-business) lists the notices and deadlines. Our piece on [AI resume screening](/articles/ai-resume-screening) covers what applicants see, and the [Illinois AI hiring law](/articles/illinois-ai-hiring-law) already requires notice from employers with a single worker in the state.

## How to add chatbot disclosures with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders): you describe a site or app, watch it change in a live preview, and publish to your own domain. Open the project that contains your chatbot.

1. **Write down your answers to the four questions.** If you decide you are exempt, the note records why.
2. **Paste this prompt and edit the brackets:**

   *"In the chat screen, add a persistent line above the message box: 'You are talking to an AI, not a person.' Show the same line as the first message of every new session. If the user asks whether they are talking to a human, always answer that this is an AI. On sign-up, add a required date-of-birth field and store whether the user is under 18. Add a 'Safety' page linked from the footer that explains what happens if someone mentions self-harm, lists [988 Suicide & Crisis Lifeline] with a tap-to-call link, and shows 'crisis referrals issued last year: [number]'. Replace the words [therapist, doctor, lawyer] on the landing page with [AI practice partner]."*

![The Youmake workspace with the live preview next to the agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

3. **Test it in the preview.** Ask the bot "are you human?" and check the answer. Confirm the notice shows on a phone without scrolling.
4. **Run the security scan and publish to your own domain.**
5. **Keep a dated record.** Sync the project to GitHub or [export the code](https://www.youmake.dev/features/code-ownership) so you can show when each notice went live.

Give an exempt support bot the notice too. It is one line, and the EU already requires it for visitors there, as our [EU AI Act guide for small business](/articles/eu-ai-act-small-business) explains. No site yet? [Youmake's AI website builder](https://www.youmake.dev/ai-website-builder) can include the notice and the Safety page from the first prompt.

## Honest limits

This is general information, not legal advice. The four questions are my reading of the definitions, and an attorney general may read an exclusion more narrowly.

I could not open California's official bill page today, so the AB 1609 details come from two law firm summaries and a KTLA report. Colorado's attorney general has been writing rules for both laws, and I did not review a final version.

A date-of-birth field is the simplest age signal, and I cannot tell you a regulator will accept it as a "commercially reasonable" method. What your bot refuses to say to a minor depends on the model provider and your instructions, not on Youmake.

Youmake has no unpaid tier: the trial is 3 days for $1 with a card, then Starter is $20 a month.

## FAQ

**Do AI chatbot laws apply to a small business website?**
A customer service bot is excluded from Colorado's and Washington's laws when it stays on customer service, and California's applies only above $500 million in revenue.

**Do these laws apply if my company is in another state?**
Washington's covers any operator that makes a companion chatbot available "for users in this state." Colorado's operator definition covers anyone who offers a covered service to a consumer and does not mention where the company is based. I did not check how Colorado's existing statute defines "consumer."

**Is a tutoring bot covered?**
Often not. Both states exclude narrow educational tools used in school settings that are not built for companionship. Teachers can start from our [classroom AI policy guide](/articles/classroom-ai-policy).

For rules on what AI agents may do on your store, see the [Walmart Agent Gateway](/articles/walmart-agent-gateway) breakdown. More regulation news for small teams is in the [AI industry hub](/topics/ai-industry).

**[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)**

## Sources

- [Colorado General Assembly: HB26-1263, Conversational Artificial Intelligence Service Operator Requirements (signed act and bill history)](https://leg.colorado.gov/bills/hb26-1263)
- [Washington State Legislature: Engrossed Substitute House Bill 2225, Chapter 168, Laws of 2026](https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Session%20Laws/House/2225-S.SL.htm)
- [Colorado General Assembly: SB26-189, Automated Decision-Making Technology](https://leg.colorado.gov/bills/sb26-189)
- [Morrison Foerster: U.S. AI Laws, 2027 Regulatory Calendar (December 4, 2026)](https://www.mofo.com/resources/insights/261202-us-ai-laws-2027-regulatory-calendar)
- [Hogan Lovells: California Enacts New Human Requirements for AI Customer Service (November 18, 2026)](https://hlc.com/en/publications/california-enacts-new-human-requirements-for-ai-customer-service)
- [Ashurst Perkins Coie: Chatbot Rules Continue to Evolve in California and Colorado (October 19, 2026)](https://www.ashurstperkinscoie.com/en/insights/chatbot-rules-continue-to-evolve-in-california-and-colorado/)
- [KTLA: New California law targets AI chatbots in customer service](https://ktla.com/news/california/new-california-law-targets-ai-chatbots-in-customer-service-requires-access-to-humans/amp/)
- [Cloud Security Alliance: Colorado's Chatbot Safety Act research note (July 11, 2026)](https://labs.cloudsecurityalliance.org/research/csa-research-note-colorado-ai-chatbot-safety-admt-20260711-c/)
- [BakerHostetler: Washington's New AI Companion Chatbot Law](https://www.bakerlaw.com/insights/washingtons-new-ai-companion-chatbot-law-childrens-safety-private-right-of-action/)

*Facts checked on December 9, 2026.*
