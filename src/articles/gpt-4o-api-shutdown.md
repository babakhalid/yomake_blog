---
title: "GPT-4o API Shutdown on January 14: 4 Settings to Change First"
description: "The GPT-4o API shutdown is January 14, 2027. See which model names stop, the 4 settings to change for GPT-6 Luna, the cost math, and how to test your app."
date: "2026-12-27"
updated: "2027-01-01"
author: "Khalid BABA"
tags: ["OpenAI", "GPT-4o", "AI API", "Migration"]
topic: "ai-agents-tools"
image: "/images/blog/gpt-4o-api-shutdown.jpg"
keywords: ["gpt-4o api shutdown", "gpt-4o deprecation", "gpt-4o api replacement", "gpt-4.1 api shutdown", "gpt-6 luna migration"]
published: true
---

The GPT-4o API shutdown happens on January 14, 2027, which is 18 days from today. GPT-4o mini, GPT-4.1 and GPT-4.1 mini go the same day. If your app has a chatbot, a summary button or a "write this for me" feature that calls one of those names, it stops answering unless you change the name first.

OpenAI's suggested replacement for all four is GPT-6 Luna. It is cheaper per token than any of them, but it reasons by default and bills that reasoning as output, so a one-word swap can still raise a small bill. Four settings decide how the switch goes. You can change them by hand, or describe the change in plain English to an app builder such as [Youmake](https://www.youmake.dev/).

## Which models does the GPT-4o API shutdown remove?

OpenAI's deprecations page lists the short names as well as the dated versions. The notice went out on October 14, 2026.

| Name in your code | Also listed | OpenAI's replacement |
|---|---|---|
| `gpt-4o` | `gpt-4o-2024-08-06`, `gpt-4o-2024-11-20` | `gpt-6-luna` |
| `gpt-4o-mini` | `gpt-4o-mini-2024-07-18` | `gpt-6-luna` |
| `gpt-4.1` | `gpt-4.1-2025-04-14` | `gpt-6-luna` |
| `gpt-4.1-mini` | `gpt-4.1-mini-2025-04-14` | `gpt-6-luna` |

Three neighbors are easy to miss:

- **Fine-tuned models** shut down with the model they were trained from. Luna does not support fine-tuning, so a tuned GPT-4o mini needs a new prompt with examples in it, and time to test.
- **Voice output** goes earlier. `tts-1`, `tts-1-hd` and `gpt-4o-mini-tts` stop on January 6. Our [OpenAI TTS shutdown](/articles/openai-tts-shutdown) guide covers what to save first and what replaces them.
- **Transcription** goes later. `whisper-1` and `gpt-4o-transcribe` stop on February 26.

If you call these models through Microsoft Azure, you are on another calendar. Microsoft's schedule shows April 14, 2027 for the same GPT-4o, GPT-4o mini, GPT-4.1 and GPT-4.1 mini versions. The older `2024-05-13` version of GPT-4o retires there on January 14.

## Why a one-word swap can go wrong

GPT-4o answers straight away. Luna is a reasoning model with its effort set to `medium` unless you say otherwise. OpenAI's reasoning guide says those hidden tokens are billed as output, and that a request can hit its output limit before any visible text appears. You would pay for that request and show your user a blank box.

So change these four settings together:

1. **Model name.** Replace the old name with `gpt-6-luna`. Move it into an environment variable while you are there, because this will happen again.
2. **Reasoning effort.** Set it to `none` to stay closest to how GPT-4o behaved. Luna accepts `none`, `low`, `medium`, `high`, `xhigh` and `max`. Raise it only for tasks that fail your tests.
3. **Sampling settings.** If you use any effort other than `none`, OpenAI's migration guide says to remove `temperature`, `top_p` and `top_logprobs`, plus `logprobs` on Chat Completions. Many older code samples set `temperature`, so search for it.
4. **Function calls.** If your assistant looks up orders or books slots, check which endpoint it uses. On Chat Completions, Luna calls functions only with effort set to `none`. To reason and call functions in the same request, move to the Responses API.

Plain text requests can stay on Chat Completions. OpenAI says it remains supported.

## What will GPT-6 Luna cost compared with GPT-4o?

These are OpenAI's standard prices per million tokens, checked today. The monthly column is my own example: 1,000 requests a day for 30 days, each with 1,500 input tokens and 400 output tokens, with no caching.

| Model | Input | Output | Example month |
|---|---|---|---|
| GPT-4o | $2.50 | $10.00 | $232.50 |
| GPT-4.1 | $2.00 | $8.00 | $186.00 |
| GPT-4.1 mini | $0.40 | $1.60 | $37.20 |
| GPT-4o mini | $0.15 | $0.60 | $13.95 |
| GPT-6 Luna, effort `none` | $0.10 | $0.50 | $10.50 |
| GPT-6 Luna, 1,000 reasoning tokens per request | $0.10 | $0.50 | $25.50 |

Coming from GPT-4o or GPT-4.1, you save money in either Luna row. Coming from GPT-4o mini, the last row raises your bill by 83%. In this example the break-even is 230 reasoning tokens per request, and above that Luna costs more than GPT-4o mini did.

The 1,000 figure is an assumption, so read the real number from the usage data in your API responses. If Luna misses on quality, GPT-6.1 Terra is the next step up at $1 in and $5 out. Our [GPT-6.3 Astra API pricing guide](/articles/gpt-6-3-astra-api-pricing) runs the same math for the larger OpenAI models.

If your AI feature lives in code you can't easily change, this is a good week to rebuild it somewhere you can. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and begin with the prompt further down.

## What to do now, in order

1. **Search your code for `gpt-4`.** Check environment variables, database settings, scheduled jobs and automation tools too. A nightly report can fail for days before anyone looks.
2. **Ask whoever hosts your AI feature.** If you use a chatbot plugin or a builder's built-in AI, you may not control the model name. Ask the vendor which model it calls and when they switch.
3. **Save 20 real inputs with today's answers.** Do this before January 14. Afterward you can't ask GPT-4o for a comparison.
4. **Run the same 20 through Luna** at effort `none`. Compare tone, length, formatting and any JSON your app parses.
5. **Switch, then watch for a week.** Log the model name, tokens and errors for every call. Our guide to [monitoring a vibe-coded app in production](/articles/monitor-vibe-coded-app-production) covers the error log.
6. **Put the next date in your calendar.** OpenAI's model data includes a `shutdown_date` field you can check by script. Its policy promises at least six months' notice for generally available models unless safety or compliance needs a faster timeline. This notice gave three, and the page does not explain why.

## How to handle the GPT-4o shutdown with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders). You describe a web app, see it in a live preview, and change it by chatting with the agent. If your existing app is in a GitHub repository, you can import it and ask for the change there.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into the agent chat:

```
Find every place this app calls an OpenAI model and list them for me before changing anything.
Then:
1. Move all AI calls into one server-side function. Read the API key, model name and reasoning effort from environment variables.
2. Set the defaults to model gpt-6-luna and reasoning effort none.
3. Remove temperature, top_p and logprobs from any request whose effort is not none.
4. If a call fails or comes back empty, show the user a clear message with a retry button, and save the error.
5. Save the model name, input tokens, output tokens and reasoning tokens for every call.
6. Add an admin-only test page where I paste an input and its old answer, and see the new answer beside it.
```

Then finish the job:

1. Read the list the agent returns and compare it with your own search for `gpt-4`.
2. Add your OpenAI key as an environment variable, and keep it out of the code. The [Railway breach](/articles/railway-breach-ai-api-keys) shows what leaked AI keys cost.
3. Paste your 20 saved inputs into the test page and fix prompts in chat where the new answer is worse.
4. Run the security scan and publish to your own domain.
5. Sync to GitHub with Youmake's [code export and ownership features](https://www.youmake.dev/features/code-ownership), so the next model change is an edit in a repository you hold.

Agencies can sell this as a fixed-price job: check a client's site for retiring models, switch it, and hand over the before and after answers in a [client portal](https://www.youmake.dev/use-cases/client-portal).

## Honest limits

- I have not benchmarked Luna against GPT-4o. OpenAI recommends it as the replacement, and only your own inputs can tell you whether it fits.
- Youmake writes and edits the code around the model. OpenAI bills you separately for API usage.
- An imported project may need work beyond a model swap. Review the agent's changes in the preview before you publish.
- Youmake has no free tier. The trial is $1 for 3 days with a card, then Starter is $20 a month with 40 credits.

## FAQ

### Is GPT-4o being removed from ChatGPT on January 14?

No, it already left. OpenAI removed GPT-4o from ChatGPT on February 13, 2026. The January date covers apps that call the API.

### What happens if I do nothing?

OpenAI says a model is no longer accessible after its shutdown date, so plan for those requests to fail. OpenAI's sales team may offer dedicated capacity after shutdown in some cases, and its page makes no guarantee.

### Do I have to use GPT-6 Luna?

No. Any current model will do if it passes your tests. If you are comparing vendors, [Gemini 3.8 Flash pricing](/articles/gemini-3-8-flash-pricing) also changes on January 1, so budget with the new rate.

If you also built on OpenAI's workflow canvas, read our [Agent Builder shutdown](/articles/openai-agent-builder-shutdown) guide. More coverage is in the [AI Agents & Tools hub](/topics/ai-agents-tools).

[Start a 3-day Youmake trial for $1 and move your AI feature before January 14](https://www.youmake.dev/)

## Sources

- OpenAI, "Deprecations": https://developers.openai.com/api/docs/deprecations
- OpenAI, "GPT-6 Luna" model page: https://developers.openai.com/api/docs/models/gpt-6-luna
- OpenAI, "Pricing": https://developers.openai.com/api/docs/pricing
- OpenAI, GPT-6 migration quickstart: https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra
- OpenAI, "Reasoning" guide: https://developers.openai.com/api/docs/guides/reasoning
- OpenAI, "Migrate to the Responses API": https://developers.openai.com/api/docs/guides/migrate-to-responses
- Microsoft, "Model retirement schedule" (updated December 16, 2026): https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
- Digital Applied, "GPT-4o and GPT-4.1 Leave OpenAI's API on January 14, 2027": https://www.digitalapplied.com/blog/gpt-4o-gpt-4-1-api-shutdown-january-2027
- Times of AI, coverage of the GPT-4 series API shutdown: https://timesof.ai/2026/10/openai-gpt4-series-api-deprecation-jan-2027

*Facts checked on December 27, 2026.*
