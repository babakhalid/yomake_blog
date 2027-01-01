---
title: "Gemini Live API Pricing: $0.023 a Minute, or $0.09 for Duplex"
description: "Gemini Live API pricing after December 16: Live 1 tops out near $0.023 a minute of audio, Duplex 1 bills $0.09. The monthly math and what to build first."
date: "2026-12-18"
updated: "2027-01-01"
author: "Khalid BABA"
tags: ["Google", "Voice AI", "AI API", "AI Pricing", "AI Agents"]
topic: "ai-agents-tools"
keywords: ["gemini live api pricing", "gemini live 1 pricing", "gemini live duplex 1 pricing", "gemini live api", "voice agent for apps"]
image: "/images/blog/gemini-live-api-pricing.jpg"
published: true
---

On December 16, 2026, Google released two voice models for developers: Gemini Live 1 and Gemini Live Duplex 1. Gemini Live API pricing now has two shapes. Live 1 bills by the token, which Google converts to $0.005 per minute of audio in and $0.018 per minute of audio out. Duplex 1 bills $0.09 for every minute a session is open, whether anyone is talking or not.

So the same three-minute conversation costs at most about 7 cents on one model and at least 27 cents on the other. At 9,000 minutes a month, the gap is $600 or more. The app around the voice (the page with the microphone button, sign-in, the transcript history, a usage cap) is the part you can describe and build in [Youmake](https://www.youmake.dev/), then point at the model your numbers support.

## What did Google release on December 16?

These facts come from Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/), its Live API docs and the Duplex 1 model card, all fetched on December 18, 2026.

| | Gemini Live 1 | Gemini Live Duplex 1 |
|---|---|---|
| Model ID | `gemini-live-1` | `gemini-live-duplex-1` |
| How it talks | Takes turns, handles interruptions | Listens, watches and speaks at the same time |
| Languages | 70+ | Optimized for English |
| Voices | 2,000+ preset, voice replication on Tier 3 | 2,000+ preset, no voice replication |
| Status in the docs | Stable | "Released on v1beta" |
| Connection | Live Interactions API or the older WebSocket endpoint | Live Interactions API only |
| Tools | Async function calls, Google Search | Async function calls, Google Search |

Both can be tried in Google AI Studio. Google says Live 1 reached 88.0% task completion on Sierra's Tau-Bench 3.0 Voice, up from 79.2% for the previous model. That is Google's own figure.

The docs carry two warnings about Duplex 1. It is "not intended for always-on applications", and the concurrent session caps run from 1 to 50 depending on your tier.

## Gemini Live API pricing, line by line

Prices are in US dollars from Google's pricing page on December 18, 2026. Token prices are per million tokens. The per-minute equivalents are Google's.

| Line | Gemini Live 1 | Gemini Live Duplex 1 |
|---|---|---|
| Audio in | $3.00 (about $0.005 a minute) | Included in session time |
| Audio out | $12.00 (about $0.018 a minute) | Included in session time |
| Video in, 1 frame a second | $1.00 (about $0.015 a minute) | Session rate rises to $0.105 a minute |
| Session time | None | $0.09 a minute, billed per second |
| Text in / out | $0.75 / $4.50 | $1.50 / $7.50, for "thinking" tokens |
| Cached input | 95% off, applied automatically | 95% off thinking input |
| Google Search grounding | 5,000 requests a month included, then $14 per 1,000 | Same |
| Free tier | Free of charge | Free of charge |

Two Duplex details change the bill:

- Silence is billed. Google's page says "an open session bills at the full session rate even when nobody is speaking." A $0.02 standby rate is listed as coming soon.
- Idle or detached sessions end on their own after 60 seconds, which limits the damage from a forgotten tab.

## What does a voice feature cost per month?

Take assumed traffic of 100 conversations a day at three minutes each. That is 300 minutes a day and 9,000 minutes over 30 days.

| Setup | Math | 30 days |
|---|---|---|
| Live 1, audio, model speaks half the time | 9,000 x $0.005 + 4,500 x $0.018 | $126 |
| Live 1, audio, model speaks the whole time | 9,000 x $0.023 | $207 |
| Live 1 with camera or screen | 9,000 x $0.038 | $342 |
| Duplex 1, audio | 9,000 x $0.09 | $810, plus thinking tokens |
| Duplex 1 with camera or screen | 9,000 x $0.105 | $945, plus thinking tokens |

The Live 1 rows are estimates. It bills by the token, and Google's page does not say how earlier turns in a long session are counted, only that caching is automatic. Read the usage numbers in your own API responses before you trust my table.

On this traffic Duplex 1 costs about four to six times as much as Live 1. What you pay for is a model that keeps hearing and seeing while it speaks. A language tutor that corrects you mid-sentence needs it, and so does a repair guide watching your camera. A booking assistant that asks four questions does not.

## What should you do now?

1. Start on Live 1. It is the stable model, it covers 70+ languages, and it is the cheaper one by a wide margin.
2. Test Duplex 1 in AI Studio before you write code. Interrupt it and talk over it. If your use case feels the same on Live 1, stay there.
3. Never put your API key in the browser. Google's docs say the frontend should connect with "short-lived ephemeral tokens minted by your backend."
4. Cap session length in your own code. On Duplex every open second costs money.
5. Log seconds and tokens per session next to the user ID.
6. Keep customer audio off the free tier. Google's pricing page marks free-tier content as used to improve its products for most models. Check the row for yours.
7. Tell users they are talking to an AI. Google embeds a SynthID watermark in the audio, but a caller cannot hear a watermark. Three state [AI chatbot laws take effect on January 1, 2027](/articles/ai-chatbot-laws-2027), and a spoken disclosure takes one sentence.

You can build an app that does steps 3 to 5 without writing the plumbing yourself. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt in the next section.

## How to build a Gemini Live voice app with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes websites, web apps and mobile apps from a description, with a live preview and an agent chat for changes. You publish to your own domain, and you can [export the code or sync it to GitHub](https://www.youmake.dev/features/code-ownership) when a developer needs to take over.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into Youmake:

> Build a web app for a language school where a signed-in student practices spoken Spanish with an AI tutor. Include sign-up, a "Start practice" button with a microphone permission screen, a live transcript, and a history page of past sessions. Store users and sessions in Supabase. Add a server-side function that reads my Gemini API key and a model name from environment variables and returns a short-lived ephemeral token for the Gemini Live Interactions API, so the browser connects over WebRTC without ever seeing the key. Show "You are talking to an AI tutor" before each session. End every session after a limit I can edit, set to 5 minutes. Record the model, seconds and tokens for every session in a usage table, show each student their minutes this month, and block new sessions when a monthly minute limit I can edit is reached.

Then:

1. Paste the prompt into the composer and check the first preview.
2. Ask the agent chat to connect Supabase for sign-in and storage, and Stripe if you sell practice minutes.
3. Add your Gemini API key as an environment variable and set the model to `gemini-live-1`.
4. Hold ten real conversations and compare the usage table with Google's billing page.
5. Run the security scan, then connect your domain.

If this is your first build, read [how to build an app without coding](/articles/how-to-build-app-without-coding) first. A business that only needs a site can start from [Youmake's AI website builder](https://www.youmake.dev/ai-website-builder).

## Where does a voice agent fit, and where does it fail?

Voice works when the user's hands are busy or when speaking is the point, as in language practice. It does not replace a form. Our piece on the [AI receptionist for small business](/articles/ai-receptionist-for-small-business) covers data from 313 million calls: businesses with a phone AI switched on still missed 55.3% of after-hours calls. Keep a written way in beside the microphone. If your app only reads text aloud, you don't need a live model, and our guide to [replacing OpenAI TTS](/articles/openai-tts-shutdown) before January 6 compares per-minute costs.

The budgeting method here is the one we used for [GPT-6.3 Astra API pricing](/articles/gpt-6-3-astra-api-pricing), [Gemini 4 Argon API pricing](/articles/gemini-4-argon-api-pricing) and [Nano Banana 3 API pricing](/articles/nano-banana-3-api-pricing). If your app also calls a Flash text model, note that [Gemini 3.8 Flash pricing doubles on January 1, 2027](/articles/gemini-3-8-flash-pricing). More guides sit in the [AI Agents & Tools hub](/topics/ai-agents-tools).

## Honest limits

- I have not run my own latency or quality tests.
- The monthly costs use assumed volumes. Live 1 is billed by the token, so your real per-minute cost depends on how long sessions run and how much is cached.
- The Duplex 1 model card lists a 64K-token context window, a January 2025 knowledge cutoff and occasional slowness or timeouts.
- Youmake builds the app around the model. The token function and the WebRTC connection are generated code that depends on your API key, so read and test them before you invite users.
- Prices change, and the Duplex standby rate is not live. Check Google's pricing page on the day you ship.

## FAQ

### How much does the Gemini Live API cost per minute?

For Gemini Live 1, Google lists about $0.005 per minute of audio input and $0.018 per minute of audio output. Gemini Live Duplex 1 costs $0.09 per minute of session time for audio, or $0.105 with video, plus thinking tokens.

### Is there a free tier for Gemini Live 1 and Duplex 1?

Yes. Google's pricing page lists both as free of charge on the free tier. Duplex 1 has tiered caps on concurrent sessions.

### Should I use Gemini Live 1 or Gemini Live Duplex 1?

Use Live 1 for most voice agents, and for anything outside English. Choose Duplex 1 when the model has to listen or watch while it is speaking, and you can afford $0.09 a minute.

## Build the app, then pick the model

Both models run on the Live Interactions API, so the choice can wait until you have real conversations to measure. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build the practice app with its session timer and usage table.

## Sources

- Google, Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1 (December 16, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
- Google AI Studio docs, Gemini API pricing: https://aistudio.google.com/docs/pricing
- Google AI Studio docs, Live API: https://aistudio.google.com/docs/live-api
- Google DeepMind, Gemini Live Duplex 1 model card: https://deepmind.google/models/model-cards/gemini-live-duplex-1/
- The Neuron, Everything That Happened in AI Today, December 17, 2026: https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-17-2026/
- Agent Tools Today, 17 Dec 2026: https://munderdiffl.in/blog/agent-tools-today-2026-12-17/

*Facts checked on December 18, 2026.*
