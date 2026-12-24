---
title: "Gemini 3.8 Flash Pricing: $0.75 Becomes $1.50 on January 1"
description: "Gemini 3.8 Flash pricing doubles on January 1, 2027, and some apps on older Gemini models pay it too. See the monthly math and four ways to cut the bill."
date: "2026-12-24"
author: "Khalid BABA"
tags: ["Google", "Gemini", "AI API", "AI Pricing"]
topic: "ai-agents-tools"
keywords: ["gemini 3.8 flash pricing", "gemini 3.8 flash price increase", "gemini 3.8 flash api", "gemini helium vs gemini 3.8 flash", "gemini api pricing 2027"]
image: "/images/blog/gemini-3-8-flash-pricing.jpg"
published: true
---

Gemini 3.8 Flash pricing doubles on January 1, 2027. Input goes from $0.75 to $1.50 per million tokens, and output goes from $3.75 to $7.50. Google said so when it launched the model on September 2, in a footnote: "Introductory price expires on December 31, 2026."

If your app calls this model, you have a week. You may also be calling it without knowing, because Google now sends requests for some older models to the Flash models that are going up.

You can win some or all of it back with settings: a cheaper model for easy jobs, a lower thinking level, and a slower tier for work nobody is waiting on. If you build your app with [Youmake](https://www.youmake.dev/), you can ask for those settings in plain English. There is a prompt for it below.

## What changes in Gemini 3.8 Flash pricing on January 1?

These are paid-tier prices in US dollars per million tokens, from Google's pricing page on December 24, 2026.

| Line | Through December 31, 2026 | From January 1, 2027 |
|---|---|---|
| Standard input | $0.75 | $1.50 |
| Standard output, thinking included | $3.75 | $7.50 |
| Cached input | $0.075 | $0.15 |
| Cache storage, per million tokens per hour | $0.50 | $1.00 |
| Flex or Batch input / output | $0.375 / $1.875 | $0.75 / $3.75 |
| Priority input / output | $1.35 / $6.75 | $2.70 / $13.50 |

Gemini 3.6 Flash has the same prices and the same end date. The Gemini 3.8 Flash TTS and Flash-Lite TTS voice models double that day too.

The free tier stays free. Google uses its content to improve products, so keep customer data off it.

## Are you paying for it without choosing it?

Search your code and your environment variables for these model names:

- `gemini-3.8-flash` and `gemini-3.6-flash`: the price doubles.
- `gemini-3.7-flash`: deprecated. Requests go to 3.8 Flash automatically.
- `gemini-3.5-flash`: no longer offered in AI Studio. Requests go to 3.6 Flash automatically.
- `gemini-2.5-pro`: deprecated. Since December 1, requests go to 3.8 Flash at 3.8 Flash rates.

The last one is easy to miss. An app left alone on 2.5 Pro still has the old name in its code, and will be billed at the doubled rate next week.

`gemini-2.5-flash` went a different way. Its requests now go to Gemini 3.5 Flash-Lite, which has no January change on the pricing page.

## What does the increase do to a monthly bill?

Assume 1,000 requests a day, each with 3,000 tokens in and 500 tokens out. Over 30 days that is 90 million input tokens and 15 million output tokens.

| Setup | Input | Output | 30 days |
|---|---|---|---|
| 3.8 Flash, Standard, December | $67.50 | $56.25 | $123.75 |
| 3.8 Flash, Standard, January | $135.00 | $112.50 | $247.50 |
| 3.8 Flash, half the requests on Flex, January | $101.25 | $84.38 | $185.63 |
| 3.8 Flash, all on Flex or Batch, January | $67.50 | $56.25 | $123.75 |
| Gemini Helium, Standard | $135.00 | $112.50 | $247.50 |
| Gemini 3.5 Flash-Lite, Standard | $27.00 | $37.50 | $64.50 |

January's Flex price is exactly December's Standard price. Every request that can wait a few minutes keeps costing what it costs today.

## Should you switch to Gemini Helium?

Google released Gemini Helium on December 18 at $1.50 in and $7.50 out. Until New Year's Eve that is twice the price of 3.8 Flash. From January 1 the two cost the same, so price stops being a reason to stay on the older model.

Helium has two advantages on the bill. Its cached input costs $0.075, half of 3.8 Flash's new $0.15. It also has a `minimal` thinking level, which 3.8 Flash rejects with an error.

Here is the cache effect for a support chat with 1,000 replies a day, 6,000 tokens in and 300 out, where 5,000 of the input tokens are the same instructions every time. If every reply hits the cache, 3.8 Flash costs $135.00 a month from January and Helium costs $123.75. That is a small saving, before the cache-write charges below. Before you switch, check three things:

1. Helium thinks harder by default. It starts at `high`, while 3.8 Flash starts at `medium`. Thinking tokens bill as output, so a straight swap can raise your bill. Set the level yourself.
2. Cache writes stop being free. From January 12, Google bills them at 1.25 times the input rate on all Gemini 4 models, a group its docs put Helium in. Gemini 3 models are not affected. If your prompts are long and never repeat, turn writes off with `cache_control`.
3. Some code needs changes. Helium does not support explicit caching, ignores custom `temperature` and `top_p` values, and rejects `top_k` in the Interactions API.

## What should you do before January 1?

1. Find every Gemini call using the list above, and write down what each one does.
2. Move jobs nobody is waiting for to Flex. It takes one parameter, `service_tier: "flex"`. Google targets 1 to 15 minutes and calls availability best-effort, so add a retry. Batch costs the same and can take up to 24 hours.
3. Try Gemini 3.5 Flash-Lite on simple work such as summaries, translation and pulling fields out of text. Run 20 real examples through both models and compare the answers.
4. Lower the thinking level where quality holds. On 3.8 Flash, go from `medium` to `low`.
5. Set a monthly spend cap for the project in Google AI Studio. Google calls the feature experimental and says about 10 minutes of overage can slip through.
6. Check your own prices. If you sell a plan with AI included, work out the cost per customer at the January rate.

If the app doesn't exist yet, build these choices in from the first version. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt in the next section.

## How to do this with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes websites, web apps and mobile apps from a description. You see a live preview, ask an agent for changes in chat, and publish to your own domain. You can also [export the code or sync it to GitHub](https://www.youmake.dev/features/code-ownership).

![The Youmake composer, where you describe the app you want](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

This example is an inbox tool for a small service business. Paste it into Youmake:

> Build a web app for a cleaning company that turns customer emails into jobs. Staff sign in, paste an email, and get a summary, the address, the requested date and a draft reply they can edit. Store everything in Supabase. Call the Gemini API only from server-side functions, with the key in an environment variable. Create a settings page, visible to admins only, where I choose the model, thinking level and service tier separately for two tasks: "extract details" and "draft reply". Add a nightly job that summarizes the day's emails using the flex service tier, and retries up to three times if the request fails. Save the model, input tokens, cached tokens, output tokens and estimated cost of every call. Show me cost per day and cost per task, with token prices I can edit, and stop AI calls when a monthly budget I set is reached.

Then:

1. Check the first preview, and ask the agent chat to connect Supabase.
2. Add your Gemini API key. Set "extract details" to `gemini-3.5-flash-lite` and "draft reply" to `gemini-3.8-flash`.
3. Run 20 real emails and read the cost page.
4. Switch "draft reply" to `gemini-helium` on `low`, rerun the emails, and keep whichever gives good replies for less.
5. On January 1, update the token prices on the settings page.
6. Run the security scan, then connect your domain.

Next time a price changes, you pick another model on the settings page and leave the code alone. If you already have an app on GitHub, you can import the repo into Youmake and ask for the same page.

New to this? Start with [how to build an app without coding](/articles/how-to-build-app-without-coding).

## Honest limits

- I have not benchmarked these models against each other. The quality test in step 3 is yours to run.
- The monthly figures use traffic I made up, and they assume both models write answers of the same length. Real token counts will differ.
- Flex is a preview feature, and Google can drop those requests when it is busy. Don't put a live chat on it.
- Youmake generates the code that calls Gemini, and you pay Google for the API separately. Test the budget stop before you invite users.

For other vendors, see our guides to [GPT-6.3 Astra API pricing](/articles/gpt-6-3-astra-api-pricing) and [Claude Fable 5.2 API pricing](/articles/claude-fable-5-2-api-pricing). Voice features are billed differently, and [Gemini Live API pricing](/articles/gemini-live-api-pricing) covers them. More guides are in the [AI Agents & Tools hub](/topics/ai-agents-tools).

## FAQ

### How much does Gemini 3.8 Flash cost in 2027?

From January 1, 2027, the Standard paid tier costs $1.50 per million input tokens and $7.50 per million output tokens, including thinking tokens. Flex and Batch cost half that.

### Is Gemini 3.8 Flash being shut down?

Google's deprecations page lists no shutdown date for it. Only the introductory price is ending.

### Is Gemini Helium cheaper than Gemini 3.8 Flash?

Not in December, when it costs twice as much. From January 1 the input and output prices match, and Helium's cached input is half the price. Your bill still depends on how many thinking tokens each model uses.

## Build the switch into your app

Google has already dated its next Gemini change: paid cache writes on January 12. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build the inbox tool with its cost page this week.

## Sources

- Google, Introducing Gemini 3.8 Flash and 3.8 Flash Cyber (September 2, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/
- Google AI Studio docs, Gemini API pricing: https://aistudio.google.com/docs/pricing
- Google AI Studio docs, Deprecations: https://aistudio.google.com/docs/deprecations
- Google AI Studio docs, Changelog: https://aistudio.google.com/docs/changelog
- Google AI Studio docs, What's new in Gemini Helium: https://aistudio.google.com/docs/whats-new-gemini-helium
- Google AI Studio docs, Context caching: https://aistudio.google.com/docs/caching
- Google AI Studio docs, Flex inference: https://aistudio.google.com/docs/flex-inference
- Google AI Studio docs, Billing and spend caps: https://aistudio.google.com/docs/billing
- Bearly, Gemini API pricing (checked December 21, 2026): https://bearly.ai/guides/gemini-api-pricing
- Digital Applied, Gemini 3.8 Flash Costs the Same Until It Doubles in January: https://www.digitalapplied.com/blog/gemini-3-8-flash-costs-the-same-until-it-doubles-in-january

*Facts checked on December 24, 2026.*
