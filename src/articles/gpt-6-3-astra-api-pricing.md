---
title: "GPT-6.3 Astra API Pricing: $8 In, $40 Out, 3 Ways to Overpay"
description: "GPT-6.3 Astra API pricing stays at $8 in and $40 out per million tokens. See the three settings that double the bill, the monthly math, and what to build."
date: "2026-12-14"
updated: "2026-12-27"
author: "Khalid BABA"
tags: ["OpenAI", "AI API", "AI Pricing", "AI Agents"]
topic: "ai-agents-tools"
keywords: ["gpt-6.3 astra api pricing", "gpt-6.3 astra pricing", "gpt-6.3 astra api", "gpt-6.3 astra persistent mode", "gpt-6.3 astra for apps"]
image: "/images/blog/gpt-6-3-astra-api-pricing.jpg"
published: true
---

OpenAI put GPT-6.3 Astra in its API on December 11, 2026. GPT-6.3 Astra API pricing is $8 per million input tokens and $40 per million output tokens, the same as GPT-6.2 Astra, which shipped 24 days earlier. OpenAI says the new model serves 25% faster and adds a Persistent mode that can work on one request for hours.

The list price did not move, so the bill now depends on three settings: how much context you send, which speed tier you pick, and whether you let the model run for a day. The app around the model (sign-in, screens, saved results, a usage page) is the part you can describe and build in [Youmake](https://www.youmake.dev/), then point at whichever OpenAI model your numbers support.

## What OpenAI released on December 11

These facts come from OpenAI's [model release notes](https://help.openai.com/en/articles/9624314-model-release-notes), its [launch post](https://openai.com/index/introducing-gpt-6-3-astra/) and the [GPT-6.3 Astra model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra), all fetched on December 14, 2026.

- The API model ID is `gpt-6.3-astra`. It works with the Responses, Chat Completions and Batch endpoints. The model page lists fine-tuning and the Realtime API as unsupported.
- The context window is 1,050,000 tokens: up to 922,000 in and 128,000 out. The knowledge cutoff is May 18, 2026.
- OpenAI says API serving speed is up 25% in both standard and fast modes.
- The model takes audio and video as input directly, through the Responses API and the Agents API.
- Persistent mode, in Codex and the Responses API, gives the model more time on a single request than `max` effort does. OpenAI says it can work for hours, sometimes more than a day.
## GPT-6.3 Astra API pricing, line by line

Prices are in US dollars per million tokens, from OpenAI's [pricing page](https://developers.openai.com/api/docs/pricing) on December 14, 2026.

| Line | Input | Cached input | Output |
|---|---|---|---|
| Standard, up to 272K input tokens | $8 | $0.40 | $40 |
| Standard, above 272K input tokens | $16 | $0.80 | $60 |
| Batch | $4 | $0.20 | $20 |
| Fast | $16 | $0.80 | $80 |

Cache writes are billed separately: $10 per million tokens for 30-minute retention and $20 for 12-hour retention at short context. The pricing page says GPT-6.3 Astra does not support Flex processing.

The cheaper models on the same page are where most requests belong. GPT-6.2 Sol costs $2 in and $10 out. GPT-6.1 Terra costs $1 and $5. GPT-6 Luna costs $0.10 and $0.50.

## Three ways the same price turns into a bigger bill

**The 272K line.** Above 272,000 input tokens, the long-context rate applies to the whole request, according to the model page. A request with 270,000 input tokens and 5,000 output tokens costs 0.27 x $8 + 0.005 x $40 = $2.36. Add 30,000 tokens of context and the same request costs 0.3 x $16 + 0.005 x $60 = $5.10. A 1M window makes it tempting to paste a whole codebase into every call, and above the line each call costs more than twice as much.

**Fast mode.** It is twice the standard rate on every line. Standard serving already got 25% faster with this release, so test standard first and pay for Fast only where a user is watching a spinner.

**Persistent mode.** OpenAI lists no separate price for it, so you pay for the tokens the run uses. In OpenAI's own evaluations the model was given up to 24 hours per problem, and the launch post reports 78.5% on hard math research problems in Persistent mode against 67.3% at `max` effort. The post does not say what those runs cost, so set a spending limit before your first one.

## What a GPT-6.3 Astra feature costs per month

Take assumed traffic of 1,000 requests a day, each with 2,000 input tokens and 500 output tokens. That is 2 million input tokens and 0.5 million output tokens a day.

| Model | Cost per day | Cost over 30 days |
|---|---|---|
| GPT-6.3 Astra, standard | 2 x $8 + 0.5 x $40 = $36 | $1,080 |
| GPT-6.3 Astra, Batch | 2 x $4 + 0.5 x $20 = $18 | $540 |
| GPT-6.2 Sol | 2 x $2 + 0.5 x $10 = $9 | $270 |
| GPT-6.1 Terra | 2 x $1 + 0.5 x $5 = $4.50 | $135 |
| GPT-6 Luna | 2 x $0.10 + 0.5 x $0.50 = $0.45 | $13.50 |

On this traffic Astra costs eight times what Terra does. The reasoning effort setting (`low` to `max`) changes how many tokens a request uses, so read the token counts in each API response and replace my assumptions with your own logs.

If you already run GPT-6.2 Astra, the upgrade is a one-line change at the same price. If you run Sol or Terra and your users are happy, this release gives you no reason to move.

## What to do now

1. **Log tokens per request.** Store input, cached and output tokens with the model name for every call.
2. **Cap input size in code.** Reject or trim any request that would cross 272,000 input tokens unless a person chose a "long document" option.
3. **Route by task.** Send chat replies, tagging and short summaries to Terra or Luna. Keep Astra for the requests the cheaper models fail.
4. **Cache the repeated part of the prompt.** A cached read costs $0.40 per million tokens instead of $8.
5. **Send work that can wait to Batch.** Nightly reports and bulk processing cost half there.
6. **Put Persistent mode behind a button and a budget.** Run it in a sandbox with limited permissions. OpenAI's safety notes say the model was "more likely to continue past warnings" in some evaluations, mainly in lower-severity cases.
7. **Check your old model IDs.** OpenAI's deprecations page lists `gpt-5`, `gpt-5-mini`, `gpt-5-nano` and `o3` as shut down on December 11, 2026, and `gpt-4o` and `gpt-4.1` on January 14, 2027. Our [GPT-4o API shutdown guide](/articles/gpt-4o-api-shutdown) lists the settings to change.

You can build an app that does the first six without writing the plumbing yourself. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt in the next section.

## How to build a GPT-6.3 Astra app with Youmake

Your users still need a place to submit work, see past results and pay. Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes web apps, mobile apps and slide decks from a description, with a live preview and an agent chat for changes. You can publish to your own domain, or [export the code and sync it to GitHub](https://www.youmake.dev/features/code-ownership) so a developer can take over later.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into Youmake:

> Build a web app where a user uploads a spreadsheet or PDFs and gets a written analysis with key findings and risks. Include sign-up and a history page. Store users and results in Supabase. Put the AI call in a server-side function that uses the OpenAI Responses API and reads the API key and two model names from environment variables: a default model and a premium model. Add a "Deep analysis" button that uses the premium model. Before each call, estimate input tokens and refuse anything above a limit I can edit, set to 250,000 by default. Record the model and the input, cached and output tokens for every request in a usage table, show each user their usage this month, and block new requests when a daily spend limit I can edit is reached.

Then:

1. Paste the prompt into the composer and check the first preview.
2. Ask the agent chat to connect Supabase for sign-in and storage, and Stripe if you want to charge for deep analyses.
3. Add your OpenAI API key as an environment variable. Set the default model to `gpt-6.1-terra` and the premium model to `gpt-6.3-astra`.
4. Run 20 real files through both buttons and compare the usage table with your own token math.
5. Run the security scan, then connect your domain.

If this is your first build, read [how to build an app without coding](/articles/how-to-build-app-without-coding) first. Agencies building this for clients can add a [client portal](https://www.youmake.dev/use-cases/client-portal) so each client sees only their own analyses and usage.

## How it compares with other flagship models

OpenAI's launch table puts GPT-6.3 Astra first in seven of nine rows against Claude Opus 5.5, Claude Fable 5.2 and Gemini 4 Neon. Those are OpenAI's figures. [DataCamp's review](https://www.datacamp.com/blog/gpt-6-3-astra) notes that Vals AI ranks the model first of 31 on its overall index, but 10th on its Finance Index and 8th on its Legal Index. Test it on your own task before you pay flagship rates.

The same budgeting method works across vendors. See our guides to [Claude Fable 5.2 API pricing](/articles/claude-fable-5-2-api-pricing), [Gemini 4 Argon API pricing](/articles/gemini-4-argon-api-pricing) and [Nano Banana 3 API pricing](/articles/nano-banana-3-api-pricing). For a cheaper tier with a deadline attached, see how [Gemini 3.8 Flash pricing](/articles/gemini-3-8-flash-pricing) changes on January 1. For voice features, [Gemini Live API pricing](/articles/gemini-live-api-pricing) is billed by the minute and needs its own math. If you built on OpenAI's retired workflow tool, read the [OpenAI Agent Builder shutdown](/articles/openai-agent-builder-shutdown) guide. More coverage sits in the [AI Agents & Tools hub](/topics/ai-agents-tools).

## Honest limits

- The benchmark and speed figures are OpenAI's unless I name another source. I have not run my own comparison.
- The monthly costs use assumed volumes. Yours depend on prompt length, reasoning effort and caching.
- OpenAI has not published a typical cost for a Persistent mode run, and I found no documented time limit on its pages.
- Youmake builds the app around the model. The AI call depends on your API key and the generated server function, so read and test that code before you invite users.
- Prices change. Check OpenAI's pricing page on the day you ship.

## FAQ

### How much does the GPT-6.3 Astra API cost?

$8 per million input tokens, $0.40 per million cached input tokens and $40 per million output tokens at the standard rate. Batch is $4 and $20. Fast is $16 and $80.

### Is GPT-6.3 Astra more expensive than GPT-6.2 Astra?

No. OpenAI's pricing page lists identical rates for both models on the Standard, Batch and Fast tiers.

### What happens above 272K input tokens?

The whole request moves to the long-context rate: $16 in, $0.80 cached and $60 out per million tokens at the standard tier.

## Build the product around the model

This upgrade arrived 24 days after the last one. That pace is easy to absorb when the model name is a setting and every request is logged. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build the app with its usage table and spend cap.

## Sources

- OpenAI Help Center, Model Release Notes (December 11, 2026 entry): https://help.openai.com/en/articles/9624314-model-release-notes
- OpenAI, Introducing GPT-6.3 Astra: https://openai.com/index/introducing-gpt-6-3-astra/
- OpenAI API docs, GPT-6.3 Astra model page: https://developers.openai.com/api/docs/models/gpt-6.3-astra
- OpenAI API docs, Pricing: https://developers.openai.com/api/docs/pricing
- OpenAI API docs, Deprecations: https://developers.openai.com/api/docs/deprecations
- DataCamp, GPT-6.3 Astra: New Features and How It Compares: https://www.datacamp.com/blog/gpt-6-3-astra

*Facts checked on December 14, 2026.*
