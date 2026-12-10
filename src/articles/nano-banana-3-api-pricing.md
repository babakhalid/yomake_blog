---
title: "Nano Banana 3 API Pricing: $0.034 per Image, $0.34 at 8K"
description: "Nano Banana 3 API pricing starts at $0.0336 per 1K image, with no free tier. See the cost at each size, the rate limits and how to build an image app on it."
date: "2026-12-10"
author: "Khalid BABA"
tags: ["Nano Banana 3", "Gemini API", "AI Pricing", "AI Image Generation"]
topic: "ai-agents-tools"
keywords: ["nano banana 3 api pricing", "nano banana 3 api", "nano banana 3 price per image", "gemini nano banana 3"]
image: "/images/blog/nano-banana-3-api-pricing.jpg"
published: true
---

Google released Nano Banana 3, its newest image model, on December 8, 2026. Nano Banana 3 API pricing is $0.0336 for a 1K image, $0.0504 at 2K, $0.113 at 4K and $0.3402 at the new 8K size. There is no free API tier.

The 1K and 2K prices match Nano Banana 2.1. The new part is the editing: the model can cut an object onto a transparent background, split a flat image into layers and return an editable SVG. Many shops hand those jobs to a separate tool or a designer today. If you sell anything with pictures, that is a product feature you can ship, and the app around it (uploads, sign-in, saved results, payments) is the part you can describe and build in [Youmake](https://www.youmake.dev/).

## What Google released

These facts come from [Google's announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) and the Gemini API [image generation guide](https://ai.google.dev/gemini-api/docs/image-generation), both fetched on December 10, 2026.

- The API model ID is `gemini-nano-banana-3`.
- It isolates an object from a tap, a doodle or a prompt, so you can edit one thing and leave the rest of the scene alone.
- It splits a flat image into 3 to 6 full-size PNG layers in one request. Layer 0 is the background with the hidden areas filled in.
- It exports subjects, stickers and icons with a transparent background. This works in PNG only. Asking for a transparent JPEG returns an error.
- Through the API or Google Flow, it can return a layered SVG with editable text, plus a flat PNG preview.
- It outputs 1K and 2K natively and upscales to 4K and 8K.
- One request can mix up to 14 reference images. The guide says the model keeps the likeness of up to 4 characters and 10 objects in a workflow.
- Every image carries an invisible SynthID watermark, and Google's announcement adds C2PA Content Credentials.

For builders, Google lists three ways in: the Gemini API on the paid tier, Google AI Studio with a paid API key or a Google AI Pro or Ultra plan, and Google Antigravity.

## Nano Banana 3 API pricing at each size

Prices are in US dollars, from Google's [Gemini API pricing page](https://ai.google.dev/gemini-api/docs/pricing) on December 10, 2026. The per-image price is the image output rate ($30 per million tokens) times the tokens each size uses.

| Output size | Tokens per image | Standard | Batch |
|---|---|---|---|
| 1K | 1,120 | $0.0336 | $0.0168 |
| 2K | 1,680 | $0.0504 | $0.0252 |
| 4K | 3,780 | $0.113 | $0.0567 |
| 8K | 11,340 | $0.3402 | $0.1701 |

Three more lines on the same page affect your bill:

- Input costs $1.50 per million tokens for text, images and video. A 200-token prompt is $0.0003, so input stays small next to the image itself.
- Text and thinking output costs $7.50 per million tokens. The guide says the interim "thought images" the model makes while thinking are not charged.
- Grounding with Google Search has 5,000 free requests a month, shared across Gemini 3 and newer models, then costs $14 per 1,000 requests.

An 8K image costs about ten times a 1K image. Batch is half price at every size.

## What an image feature costs per month

Take an assumed 200 images a day, which is a small shop tool or an early product with a few dozen active users. This counts image output only.

| Output size | Per day | Over 30 days | Over 30 days on Batch |
|---|---|---|---|
| 1K | 200 x $0.0336 = $6.72 | $201.60 | $100.80 |
| 2K | 200 x $0.0504 = $10.08 | $302.40 | $151.20 |
| 4K | 200 x $0.113 = $22.60 | $678.00 | $340.20 |
| 8K | 200 x $0.3402 = $68.04 | $2,041.20 | $1,020.60 |

The size your users pick decides the bill. A product listing rarely needs more than 2K. If you offer 8K as a default, you pay $2,041 a month for the same 200 images that cost $202 at 1K. Make 1K the default and charge extra for the big sizes.

Retries cost money as well. Every "try again" click is a new image at full price, and the guide warns that the model does not always return the exact number of images you ask for.

## Rate limits and who can use it

Google's [rate limits page](https://ai.google.dev/gemini-api/docs/rate-limits) lists Nano Banana 3 as not supported on the free tier. The paid tiers on December 10, 2026:

| Tier | How you qualify | Requests per minute | Requests per day |
|---|---|---|---|
| Tier 1 | Billing set up (prepay: at least $5) | 100 | 1,000 |
| Tier 2 | $100 paid | 1,000 | 15,000 |
| Tier 3 | $1,000 paid | 5,000 | No daily cap |

Google says these limits are not guaranteed and capacity may vary. On Tier 1, 1,000 requests a day is the ceiling. That covers a launch. It will not cover a busy week, so know how you reach Tier 2 before you need it.

## What to do now

1. **Pick one image job your customers already pay for.** Background removal for product photos, a sticker or icon maker, a listing image in five sizes, or a banner with editable text.
2. **Set the default size to 1K or 2K.** Offer 4K and 8K as paid upgrades, priced above your cost.
3. **Use Batch for anything that can wait.** A nightly run over a catalog costs half.
4. **Keep the API key on the server.** Our piece on the [Railway breach and stolen AI API keys](/articles/railway-breach-ai-api-keys) shows what a leaked key costs. Add a daily image cap in your own code.
5. **Set a long timeout.** Google recommends 300 seconds or more for complex layer splits and for 4K and 8K output at the high thinking level.
6. **Tell users the images are watermarked.** SynthID is on every output, and you cannot turn it off.

You do not have to write the upload form, the gallery and the billing page by hand. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt below.

## How to build a Nano Banana 3 app with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes web apps, mobile apps and slide decks from a description, with a live preview and an agent chat for changes. You publish to your own domain, and you can [export the code or sync it to GitHub](https://www.youmake.dev/features/code-ownership) when a developer joins.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into Youmake for a product photo tool aimed at small online shops:

> Build a web app where a shop owner uploads a product photo and gets back a cutout of the product on a transparent background as a PNG, plus the same product on a plain white background. Include sign-up, an upload page, a gallery of past results with download buttons, and a usage page. Store users and images in Supabase. Put the AI call in a server-side function that calls the Gemini API, reads the API key and the model name from environment variables, requests a transparent background in PNG format, and uses a 300 second timeout. Default to 1K output and offer 2K and 4K as paid upgrades. Record the size and the cost of every image in a usage table, give each user a monthly image allowance I can edit, and block new requests when a daily limit is reached.

Then:

1. Paste the prompt into the composer and check the first preview.
2. Ask the agent chat to connect Supabase for sign-in and image storage, and Stripe if you plan to sell image packs or a monthly plan.
3. In Google AI Studio, create a paid API key. Add it as an environment variable and set the model name to `gemini-nano-banana-3`.
4. Run 20 real product photos through the app. Look at the edges of each cutout, note how long each took, and count the retries.
5. Run the security scan, then connect your domain.

If you have never shipped an app, start with [how to build an app without coding](/articles/how-to-build-app-without-coding). For text models, compare [Gemini 4 Argon API pricing](/articles/gemini-4-argon-api-pricing), [Amazon Ergo API pricing](/articles/amazon-ergo-api-pricing) and [Claude Fable 5.2 API pricing](/articles/claude-fable-5-2-api-pricing). More coverage lives in the [AI Agents & Tools hub](/topics/ai-agents-tools).

## Honest limits

- I have not tested Nano Banana 3. Google's launch post gives no benchmark scores, so judge the quality on your own images.
- The monthly table uses assumed volume and counts image output only. Prompts, input images, thinking and retries add to it.
- Search grounding does not use real photos of people from the web, according to the guide.
- The guide lists 15 languages for best results. Test yours before you promise text rendering in it.
- Youmake builds the app around the model. The image call depends on your Gemini key and the generated server function, so read that code and test it before you invite users.
- Prices and limits change. Check Google's pricing page on the day you ship.

## FAQ

### How much does the Nano Banana 3 API cost per image?

$0.0336 at 1K, $0.0504 at 2K, $0.113 at 4K and $0.3402 at 8K on the standard tier. Batch is half of each.

### Is the Nano Banana 3 API free?

No. Google's pricing and rate limits pages list no free tier for `gemini-nano-banana-3`. You need a paid API key, or a Google AI Pro or Ultra plan to use it inside Google AI Studio.

### Can I use Nano Banana 3 in an app built with Youmake?

Yes. Youmake builds the app, the sign-in and the payments. You connect Nano Banana 3 through a server-side function with your own Gemini API key.

[Start a 3-day Youmake trial for $1 and build your first image app](https://www.youmake.dev/).

## Sources

- [Nano Banana 3 announcement (Google, The Keyword)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [Nano Banana 3 in Google Search (Google, The Keyword)](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/)
- [Gemini API pricing (Google)](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API image generation guide (Google)](https://ai.google.dev/gemini-api/docs/image-generation)
- [Gemini API rate limits (Google)](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Nano Banana 3 launch and API pricing report (i10X)](https://i10x.ai/news/nano-banana-3-launch-gemini-api-pricing-8k-layers-availability)

*Facts checked on December 10, 2026.*
---
