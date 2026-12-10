---
title: "Amazon Ergo API Pricing: $1 In, $3 Out and the Monthly Math"
description: "Amazon Ergo API pricing on Bedrock is $1 in and $3 out per million tokens. See the monthly cost, the license terms, the limits and how to build an app on it."
date: "2026-12-02"
updated: "2026-12-10"
author: "Khalid BABA"
tags: ["Amazon Ergo", "AI API", "AI Pricing", "Open-Weight Models"]
topic: "ai-agents-tools"
keywords: ["amazon ergo api pricing", "amazon ergo pricing", "amazon ergo bedrock", "amazon ergo open weights license"]
image: "/images/blog/amazon-ergo-api-pricing.jpg"
published: true
---

Amazon released Ergo on December 1, 2026 at AWS re:Invent. It is an open-weight model built for coding and agent work. Amazon Ergo API pricing on Bedrock is $1 per million input tokens and $3 per million output tokens, and the weights are free to download from Hugging Face.

That is half the input price of Claude Sonnet 5.5. On Amazon's own held-out coding test, Ergo also scores about 20 points below Claude Opus 5.5. So the job for a builder is to find the requests where a cheaper model is good enough. The app around the model (sign-in, screens, saved results, a usage page) is the part you can describe and build in [Youmake](https://www.youmake.dev/), with the model name kept as a setting you can change.

## What Amazon released

These facts come from the [Bedrock model card for Ergo-1.0](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html), the [Amazon Ergo Open-Weights License](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html) and [Amazon's announcement](https://www.aboutamazon.com/amazon-ergo), all fetched on December 2, 2026.

- Ergo-1.0 is a mixture-of-experts model with 1.1 trillion total parameters, 55 billion of them active per token.
- The context window is 1M tokens and the output limit is 128K tokens. The knowledge cutoff is May 2026.
- It is text in, text out. It does not read images.
- Amazon says it runs at over 400 output tokens per second on Bedrock.
- Bedrock serves it with zero data retention, and Amazon says your data is not used to train models.
- It works through OpenAI-style Responses and Chat Completions APIs as well as Converse, with tool use, structured outputs and prompt caching.

## Amazon Ergo API pricing, line by line

Prices are in US dollars per million tokens, from the Bedrock model card on December 2, 2026.

| Inference option | Input | Output | Cache read | Cache write (30 min) |
|---|---|---|---|---|
| Global cross-Region | $1.00 | $3.00 | $0.03 | $1.25 |
| US cross-Region | $1.10 | $3.30 | $0.033 | $1.375 |

The model card says the Standard, Flex and Batch tiers all cost the same, so batch work gets no discount. Peter DeSantis, who leads the AWS unit that built Ergo, said "this is not introductory or promotional pricing," according to [tbreak's report](https://tbreak.com/amazon-ergo-open-weight-ai-model-trainium3sr/).

## What an Ergo feature costs per month

Take assumed traffic of 1,000 requests a day, each with 2,000 input tokens and 500 output tokens. That is 2 million input tokens and 0.5 million output tokens a day. Claude prices come from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked on December 2, 2026.

| Model | Cost per day | Cost over 30 days |
|---|---|---|
| Ergo, global | 2 x $1 + 0.5 x $3 = $3.50 | $105 |
| Claude Sonnet 5.5 | 2 x $2 + 0.5 x $10 = $9 | $270 |
| Claude Opus 5.5 | 2 x $4 + 0.5 x $20 = $18 | $540 |

Treat the table as a rough guide, for two reasons. Each model counts tokens with its own tokenizer, so the same text is a different number of tokens on each. Ergo also reasons before it answers. Amazon's sample code notes that reasoning uses part of the output budget and that a reasoning effort of "none" returns an error. You pay for that thinking, so read the output token count from each response.

Our breakdown of [Claude Fable 5.2 API pricing](/articles/claude-fable-5-2-api-pricing) runs the same traffic through Anthropic's top model.

## How good is Ergo compared with closed models?

Every number below is Amazon's. I have not tested Ergo.

On FMR-Bench AI SWE, a held-out set whose tasks Amazon keeps out of training, Ergo scores 65.4. Claude Opus 5.5 scores 85.3 and GPT-6 Astra scores 80.8. Kimi K3.1 Pro, another open-weight model, scores 58.6.

Amazon's headline claim is that Ergo "ranks first among U.S. open-weights models" on the seven coding benchmarks it reports. The qualifier matters: its own tables put Kimi K3.1 Pro ahead on DeepSWE and AutomationBench-AA.

Cost per finished task tells you more than price per token. On the held-out test, Amazon says Ergo "averages 14.3 minutes and $1.41 per task." A cheap model that needs three attempts can cost more than an expensive one that needs a single pass, so measure finished tasks on your own work.

## What the Ergo license allows

The license grants the right to "use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, sublicense, and/or sell copies of the Model," free of charge, as long as you keep the license with every copy and follow the acceptable use policy. The conditions a builder should know:

- If you run a "Model as a Service business" (selling API or hosted access to models) and your group's gross revenue passes $20 million in any 12-month period, you need a separate written agreement with Amazon first.
- Using Ergo "as a component to power features of the Licensee's own product or service" is outside that rule. An app that calls Ergo for its own features is fine at any revenue.
- The policy says Ergo is "not intended for individuals under the age of 18" and is not designed or validated for uses the EU AI Act classifies as high-risk.

If you sell into Europe, our guide to the [EU AI Act for small business](/articles/eu-ai-act-small-business) explains which uses count as high-risk.

Self-hosting is allowed, but Amazon's pages name no minimum hardware. A model with 1.1 trillion parameters needs server hardware that most small teams do not own. For a small team, Bedrock is the practical route, as it was for [Reflection Beam](/articles/reflection-beam-for-app-builders).

## What to do now

1. **List your AI requests by difficulty.** Tagging, summaries, extraction and first drafts are candidates for Ergo. Keep the requests where a wrong answer costs you a customer on the model you trust today.
2. **Run 20 real tasks through both.** Compare the answers yourself, record tokens and seconds for each, and count retries before you compare bills.
3. **Check where your data may go.** Ergo has no in-Region option. The US profile keeps requests in US Regions, and the global profile can route anywhere it is offered. There is no EU-only profile today.
4. **Make the model a setting.** Put the model ID, the endpoint and the key in environment variables on your server. The IDs are `us.amazon.ergo-1.0` and `global.amazon.ergo-1.0`.
5. **Cache the repeated part of the prompt.** A cache read costs $0.03 per million tokens instead of $1.
6. **Cap daily spend in your own code.** Our piece on the [Railway breach and stolen AI API keys](/articles/railway-breach-ai-api-keys) shows what an uncapped key can cost.

You can build an app that does this without writing the plumbing by hand. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt below.

## How to build an Amazon Ergo app with Youmake

Your users still need somewhere to send requests, see past results and pay. Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes web apps, mobile apps and slide decks from a description, with a live preview and an agent chat for changes. You can publish to your own domain, or [export the code and sync it to GitHub](https://www.youmake.dev/features/code-ownership) so a developer can take over later.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into Youmake for a support-inbox app that sends cheap work to a cheap model:

> Build a web app where a small team pastes or forwards customer support messages. For each message, show a category, an urgency level, a two-sentence summary and a draft reply the agent can edit before sending. Include sign-up, an inbox view and a history page. Store users and messages in Supabase. Put the AI call in a server-side function that uses an OpenAI-compatible Chat Completions client and reads the base URL, API key and two model names from environment variables: a default model and a premium model. Add an "Escalate" button that reruns the draft with the premium model. Record the model, input tokens and output tokens for every request in a usage table, show usage for this month, and block new requests when a daily limit that I can edit is reached.

Then:

1. Paste the prompt into the composer and check the first preview.
2. Ask the agent chat to connect Supabase for sign-in and storage, and Stripe if you plan to charge per seat.
3. In the AWS console, create a Bedrock API key. Add it as an environment variable, set the base URL to your Region's Bedrock OpenAI-compatible endpoint from the model card, and set the default model to `us.amazon.ergo-1.0`.
4. Run 20 real messages through the app, then run the security scan and connect your domain.

If this is your first build, read [how to build an app without coding](/articles/how-to-build-app-without-coding) first. For Google's prices, see [Gemini 4 Argon API pricing](/articles/gemini-4-argon-api-pricing), and find more coverage in the [AI Agents & Tools hub](/topics/ai-agents-tools).

## Honest limits

- The benchmark and speed figures are Amazon's. Independent results may rank Ergo differently.
- Ergo is text only, and the model card lists Bedrock Knowledge Bases as not supported. For image features, see our breakdown of [Nano Banana 3 API pricing](/articles/nano-banana-3-api-pricing).
- Youmake builds the app around the model. The AI call depends on your Bedrock key and the generated server function, so read that code and test it before you invite users.

## FAQ

### How much does the Amazon Ergo API cost?

On Bedrock, $1 per million input tokens and $3 per million output tokens through the global profile, or $1.10 and $3.30 through the US profile.

### Is Amazon Ergo free for commercial use?

The weights are free to download and use commercially under the Amazon Ergo Open-Weights License. You need a separate agreement with Amazon only if you sell hosted access to models and your group's revenue exceeds $20 million in a 12-month period.

### Can I use Amazon Ergo in an app built with Youmake?

Yes. Youmake builds the app, sign-in and payments, and you connect Ergo through a server-side function with your own Bedrock API key.

[Start a 3-day Youmake trial for $1 and build your first Ergo-powered app](https://www.youmake.dev/).

## Sources

- [Amazon Ergo-1.0 model card (Amazon Bedrock User Guide)](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [Amazon Ergo Open-Weights License (Amazon Bedrock User Guide)](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html)
- [Amazon Ergo announcement (Amazon Frontier Model Research)](https://www.aboutamazon.com/amazon-ergo)
- [2026 AWS re:Invent news briefing (About Amazon)](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)
- [Amazon releases open-weight AI model (CNBC)](https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html)
- [Amazon launches Ergo, an open-weight AI model for coding (tbreak)](https://tbreak.com/amazon-ergo-open-weight-ai-model-trainium3sr/)
- [Pricing (Claude Platform docs)](https://platform.claude.com/docs/en/about-claude/pricing)

*Facts checked on December 2, 2026.*
