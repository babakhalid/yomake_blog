---
title: "EU AI Act for Small Business: What Applies on December 2"
description: "Two EU AI Act rules apply from December 2, 2026. Which ones reach a small business or app builder outside Europe, and a five-step checklist to follow."
date: "2026-12-01"
updated: "2026-12-16"
author: "Khalid BABA"
tags: ["EU AI Act", "AI Regulation", "Small Business", "AI Apps", "Youmake"]
topic: "ai-industry"
keywords: ["eu ai act small business", "eu ai act december 2026", "eu ai act article 50", "ai generated content labeling", "eu ai act for startups"]
image: "/images/blog/eu-ai-act-small-business.jpg"
published: true
---

Two parts of the EU AI Act start to apply on December 2, 2026. The first bans AI systems that produce sexual images of real people without their consent, or child sexual abuse material. The second ends a four-month grace period: generative AI products that were already on the market before August 2 must now mark what they produce as AI-generated, in a form software can read.

This guide covers the EU AI Act for a small business: which duties reach a shop, a freelancer or a three-person app team, including one based in the United States, and what to change this week. Most fixes are a sentence on a page or a label under an image. If your site or app runs on [Youmake](https://www.youmake.dev/), you can make each of them from the chat, and the prompt is further down.

## What changes on December 2, 2026?

The dates come from the AI Omnibus, the amending law the EU adopted this summer. The European Commission says it entered into force on July 27, 2026. Law firm Cooley identifies it as Regulation (EU) 2026/1744, published on July 24.

| Date | What applies | Who it reaches |
|---|---|---|
| August 2, 2026 (already in force) | Transparency rules: tell people they are talking to an AI, label deepfakes | Anyone offering a chatbot or publishing AI-made media in the EU |
| December 2, 2026 | New ban on AI systems that generate non-consensual sexual content or child sexual abuse material | Makers and users of image, video and audio tools |
| December 2, 2026 | Machine-readable marking of AI output for generative products launched before August 2, 2026 | Companies that offer a generative AI product under their own name |
| December 2, 2027 | High-risk rules for uses such as hiring, education and biometrics | Postponed by the Omnibus |

Products launched on or after August 2, 2026 got no grace period. For them the marking duty applied from day one.

## Does the EU AI Act apply to a small business outside the EU?

Often, yes. Article 2 covers providers that put an AI system on the EU market "irrespective of whether those providers are established or located within the Union or in a third country." It also covers providers and deployers outside the EU "where the output produced by the AI system is used in the Union."

What matters is where your customers are. A Texas studio whose avatar app has paying users in Germany is in scope. A person using AI for a "purely personal non-professional activity" is not.

The law gives you one of two roles:

- **Provider**: you offer an AI system under your own name. In my reading, that includes a small team that wraps someone else's model in its own app and sells it.
- **Deployer**: you use an AI system in your work, such as a support chatbot on your site or an image tool for your ads.

A bakery that posts AI-made product photos is a deployer. A startup that sells an AI headshot generator is a provider, and the December 2 marking deadline is aimed at providers.

## What a small business has to do

### Tell people when they are talking to an AI

This has applied since August 2. If your site has a chatbot or voice agent, people must be told it is an AI unless that is obvious to a reasonably well-informed person. That includes a phone agent: see what the data says about an [AI receptionist for small business](/articles/ai-receptionist-for-small-business). Article 50 says the notice must arrive "at the latest at the time of the first interaction." In the United States, three state [AI chatbot laws take effect on January 1, 2027](/articles/ai-chatbot-laws-2027), and most support bots are exempt from them.

### Label realistic AI-made media

If you publish a deepfake, meaning AI-generated or edited image, audio or video that looks real, you must disclose that it was generated or manipulated. Clearly artistic, satirical or fictional work gets a lighter version of the rule. AI-written text published to inform the public on matters of public interest must be disclosed too, unless a person reviewed it and someone holds editorial responsibility. The Commission has published icons you can use for these labels.

### If you ship a generative feature, check the marking

Article 50(2) requires that outputs are "marked in a machine-readable format and detectable as artificially generated or manipulated." A visible caption does not cover it. In practice the marking is embedded metadata or a watermark that travels with the file.

Small teams usually rely on the model they call. Ask your model provider in writing what marking it applies, then test whether your own pipeline keeps it. Resizing, compressing or re-exporting an image can strip metadata.

The Commission's Code of Practice on marking and labelling AI-generated content, listed as final on June 10, 2026, describes how to comply. Signing it is voluntary, but the Article 50 duties are law either way.

### If your app edits photos of people, add safeguards

The new ban is wider than "nudify" apps. It covers a system where producing that material is "the intended purpose," and also one where it is "a reasonably foreseeable and reproducible outcome" and the system lacks adequate safeguards. Cooley notes there is no exemption for systems already on the market.

If your photo editor, virtual try-on or avatar generator accepts photos of real people, write down what stops misuse: your model provider's filters, your own upload rules and a way to report abuse.

**[Put your AI disclosure page live today: start a 3-day Youmake trial for $1 →](https://www.youmake.dev/ai-website-builder)**

## What are the fines for a small business?

| Breach | Maximum fine |
|---|---|
| Prohibited practices, including the new ban | EUR 35 million or 7% of worldwide annual turnover |
| Transparency duties under Article 50 | EUR 15 million or 3% of worldwide annual turnover |

For large companies the higher figure applies. For small and medium-sized businesses and startups, Article 99 says the fine is capped at "whichever thereof is lower." A company with EUR 500,000 in turnover therefore faces a ceiling of EUR 15,000 for a transparency breach, because 3% of its turnover is the lower figure. National authorities set the actual amount below that ceiling.

## How to add EU AI Act disclosures with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders): you describe a site or app, watch it change in a live preview beside the agent chat, and publish to your own domain. Open your project and work through these steps.

1. **List where AI touches your customers.** Chatbot, generated images, AI-written articles, photo uploads. Ten minutes on paper.
2. **Paste this prompt and edit the brackets:**

   *"Add an 'AI use' page linked from the footer. Explain in plain language that [our support chat] is an AI assistant, that [product images marked 'AI-generated'] were made with AI, and how to reach a person at [email]. Put a one-line notice above the chat's first message: 'You are chatting with an AI assistant.' Add a small visible 'AI-generated' label under every image in the [gallery] section. On the photo upload form, add a required checkbox: 'I have the consent of every person in this photo', and a 'Report misuse' link that opens a contact form."*

![The Youmake prompt box for web apps, mobile apps and slides](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

3. **Check the preview on a phone.** The chat notice has to be visible before the first reply, without scrolling.
4. **Run the security scan and publish to your own domain.**
5. **Keep a record.** Sync the project to GitHub or [export the code](https://www.youmake.dev/features/code-ownership) so you can show when each notice went live.

If you have no site yet, [Youmake's AI website builder](https://www.youmake.dev/ai-website-builder) can build one with the AI use page included from the first prompt. Teachers can use the same approach: see [how to write a classroom AI policy](/articles/classroom-ai-policy).

## Honest limits

This article is general information, not legal advice. Whether you count as a provider or a deployer depends on facts about your product, and a lawyer should confirm it.

The labels and notices above are things people can see. Youmake does not watermark or tag the output of an AI model you call from your app, so the machine-readable marking in Article 50(2) has to come from your model provider or your own code.

I could not find Commission guidance that says how regulators will treat a small app built on a third-party model, or how strong "adequate" safeguards must be.

A consent checkbox does not prevent misuse. It is one layer on top of model filters and a working report channel.

Youmake is paid from the first day: the trial is 3 days for $1 with a card, then Starter is $20 a month.

## FAQ

**Does the EU AI Act apply to US companies?**
Yes, when you put an AI system on the EU market or its output is used in the EU.

**Do I have to label every AI-generated image on my website?**
The disclosure duty for deployers covers deepfakes: realistic AI-made or AI-edited image, audio or video. Labeling every AI image is still the simplest policy to follow.

**I only use ChatGPT to draft emails. Does any of this apply to me?**
Almost none of it. The duties above concern public chatbots, published realistic media and companies that offer generative tools.

For two related jobs, see what the [Walmart Agent Gateway](/articles/walmart-agent-gateway) means for a small store's terms, and how to [claim your profile in Businesses in ChatGPT](/articles/businesses-in-chatgpt). More regulation and company news for small teams is in the [AI industry hub](/topics/ai-industry).

**[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)**

## Sources

- [European Commission: AI Act regulatory framework and application timeline](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [European Commission AI Act Service Desk: Article 2 (scope)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2)
- [European Commission AI Act Service Desk: Article 5 (prohibited practices)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5)
- [European Commission AI Act Service Desk: Article 50 (transparency obligations)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)
- [European Commission AI Act Service Desk: Article 99 (penalties)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99)
- [European Commission AI Act Service Desk: Article 111 (transitional rules)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111)
- [European Commission: Code of Practice on marking and labelling of AI-generated content](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content)
- [Cooley: Digital AI Omnibus Delays Key Deadlines, Introduces New Rules (August 3, 2026)](https://cdp.cooley.com/digital-ai-omnibus-delays-key-deadlines-introduces-new-rules/)
- [The Hans India: Upcoming AI Updates in December 2026 (December 1, 2026)](https://www.thehansindia.com/tech/upcoming-ai-updates-in-december-2026-google-openai-and-more-1147442)

*Facts checked on December 1, 2026.*
