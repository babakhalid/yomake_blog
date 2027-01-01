---
title: "OpenAI TTS Shutdown on January 6: Save Your Audio Files First"
description: "The OpenAI TTS shutdown hits tts-1 and gpt-4o-mini-tts on January 6, 2027. See which voices vanish, what each minute costs next, and what to fix first."
date: "2027-01-01"
author: "Khalid BABA"
tags: ["OpenAI", "Text to Speech", "AI API", "Migration"]
topic: "ai-agents-tools"
image: "/images/blog/openai-tts-shutdown.jpg"
keywords: ["openai tts shutdown", "tts-1 deprecation", "gpt-4o-mini-tts shutdown", "openai tts alternative", "openai tts replacement"]
published: true
---

The OpenAI TTS shutdown is on January 6, 2027, five days from today. `tts-1`, `tts-1-hd` and `gpt-4o-mini-tts` all stop. If your app has a "listen to this" button, a narrated lesson or a spoken reply that uses one of them, new audio requests will fail.

Changing the model name won't fix it. OpenAI's suggested replacement does not run on the same endpoint, and three of the old voices don't come with it. But audio you have already generated is an ordinary file, and it keeps playing. So save your fixed audio in the current voice first, then replace the live part. You can do both in code, or describe the change to an app builder such as [Youmake](https://www.youmake.dev/).

## What stops in the OpenAI TTS shutdown?

OpenAI gave notice on October 1, 2026. Its deprecations page names one replacement for all three models: `gpt-realtime-2.1-mini`.

| | Today | After January 6 |
|---|---|---|
| Models | `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` and its dated versions | `gpt-realtime-2.1-mini` |
| How you call it | One request to `/v1/audio/speech` | A Realtime API session |
| What comes back | An MP3 by default | Chunks of audio that your code joins together |
| Exact wording | Reads the text you send | "May not match your text word for word" |
| Voices lost | | `fable`, `nova`, `onyx` |

OpenAI's own sample opens a WebSocket, collects the audio pieces in order, then writes a WAV file. That is a rewrite of the audio function, plus a conversion step if your player or storage expects MP3.

Look hardest at the wording row. The old models read your script. The replacement is a conversational model that you instruct to read a script. OpenAI says that if you need an exact reading, you should compare the complete recording with the source text. For a bedtime story a changed word is harmless. In a dosage instruction or a language lesson it's a bug.

**On Azure, check a different calendar.** Microsoft's schedule retires `tts` and `tts-hd` on January 20, along with the March 2025 version of `gpt-4o-mini-tts`. The December 2025 version runs until June 15, 2027.

## Save the audio you already have

Sort every spoken thing in your app into two piles.

**Fixed audio** is the same for every listener: lessons, article narration, onboarding, phone greetings. Generate all of it before January 6, in the voice your users know, and store the files. This matters most if you use `nova`, `onyx` or `fable`, because you can't make another clip in those voices on OpenAI's Realtime API.

**Live audio** depends on the user: a chatbot reply, a personalized summary, a name. This is the only part that needs a new provider.

Check whether your app generates fixed audio again on every play, because you pay each time. Here is my own example: a course with 200 lessons of 4 minutes each, played 5,000 times a month, at the $0.024 per minute worked out below:

- Generate on every play: 20,000 minutes, or $480 a month.
- Generate once and store: 800 minutes, or $19.20 once, plus file storage.

If you only have time for one job before Tuesday night, do this one.

## What will text to speech cost after January 6?

The listed prices come from the official pricing pages, checked today. Unless marked, the per-minute figures are my arithmetic for audio output only. Text input adds a little.

| Model | Listed price | About per minute of speech |
|---|---|---|
| `tts-1` (ends January 6) | $15 per 1M characters | $0.011 |
| `tts-1-hd` (ends January 6) | $30 per 1M characters | $0.023 |
| `gpt-4o-mini-tts` (ends January 6) | $12 per 1M audio output tokens | $0.015 (Micdrop's estimate) |
| `gpt-realtime-2.1-mini` | $20 per 1M audio output tokens | $0.024 |
| Gemini 3.8 Flash TTS | $18 per 1M audio output tokens | $0.027 |
| Gemini 3.8 Flash-Lite TTS | $12 per 1M audio output tokens | $0.018 |

The `tts-1` rows assume 750 characters a minute, so a slow or fast script moves them. OpenAI counts one output token per 50 milliseconds of audio. Google counts 25 tokens per second.

Coming from `tts-1`, expect to pay roughly twice as much per minute on OpenAI's replacement. From `tts-1-hd`, the cost barely changes.

Both Gemini prices doubled today, so a comparison written in December will show half the current rate. The same step hit the text model, as covered in our [Gemini 3.8 Flash pricing](/articles/gemini-3-8-flash-pricing) guide.

## Which OpenAI TTS replacement fits your app?

Choose by what the audio has to do.

- **Exact scripts, such as lessons or instructions:** try a dedicated speech model. Google's documentation says Gemini 3.8 TTS treats the text field "strictly as a verbatim transcript," and a normal request returns a complete WAV file. That is closer to how `tts-1` worked.
- **You want to stay with OpenAI:** use `gpt-realtime-2.1-mini`. OpenAI recommends the `marin` and `cedar` voices for quality. Store the transcript and compare it with your script.
- **Two-way conversation:** you need a voice agent, which is a different build. Our [Gemini Live API pricing](/articles/gemini-live-api-pricing) breakdown covers that cost.
- **A simple "read this page" button:** browsers have built-in speech through the Web Speech API. There is no API bill, but the voices depend on the listener's device.

If the audio code sits in a project you can't easily edit, [start a 3-day Youmake trial for $1](https://www.youmake.dev/) (card required) and use the prompt below.

## How to replace OpenAI TTS with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders). You describe an app, check it in a live preview, and change it by chatting with the agent. If your current app is in a GitHub repository, you can import it.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this into the agent chat:

```
Find every place this app creates speech with tts-1, tts-1-hd, gpt-4o-mini-tts or /v1/audio/speech. List them before changing anything, and mark each one "fixed" (same audio for everyone) or "live" (depends on the user).
Then:
1. Add an admin-only page that generates every fixed clip once with the current model and voice, saves the file in Supabase storage, and shows which clips are missing.
2. Make the player use the saved file. Never generate fixed audio on play.
3. Move live speech into one server-side function. Read the provider, model, voice and API key from environment variables.
4. Save each live clip under a key made from its text and voice, so the same sentence is not paid for twice.
5. If speech fails, show the text and a retry button, and log the error.
6. Show "This voice is AI-generated" next to every player.
```

Then work in this order:

1. Read the list and correct any clip in the wrong pile.
2. Run the admin page before January 6 and play a sample of the saved files.
3. Choose the new provider for live speech and add its key as an environment variable.
4. Test 20 real sentences, including names, prices and dates. Listen to all of them.
5. Run the security scan, publish to your own domain, and sync to GitHub with [Youmake's code ownership features](https://www.youmake.dev/features/code-ownership).

Step 6 of the prompt is there for a reason. OpenAI's usage policies require you to tell listeners that the voice is AI-generated.

Starting from nothing? Our guide to [building a course website with AI](/articles/build-course-website-with-ai) covers the site these audio lessons would live on.

## Honest limits

- I have not compared how these voices sound. Test them with your own scripts and listeners.
- Saved clips can't be edited. If a lesson changes after January 6, you will re-record that clip in a new voice, and it may not match the others.
- Youmake writes the code around the speech model. Your speech provider bills you separately.
- Youmake has no free tier. After the $1 trial, Starter is $20 a month with 40 credits.

## FAQ

### Will my existing OpenAI audio files stop working?

No. An MP3 you generated and stored yourself doesn't call the API when it plays. Only requests for new audio are affected.

### Can I just swap tts-1 for gpt-realtime-2.1-mini?

No. OpenAI says the model isn't supported on `/v1/audio/speech`. You need to move the call to the Realtime API and handle the audio format yourself.

### Which OpenAI models shut down next?

`gpt-4o`, `gpt-4o-mini`, `gpt-4.1` and `gpt-4.1-mini` stop on January 14, and our [GPT-4o API shutdown](/articles/gpt-4o-api-shutdown) guide lists the settings to change. Older realtime and audio models follow on January 20, then `whisper-1` on February 26.

For more on models and APIs, see the [AI Agents & Tools hub](/topics/ai-agents-tools).

[Start a 3-day Youmake trial for $1 and save your audio before January 6](https://www.youmake.dev/)

## Sources

- OpenAI, "Deprecations": https://developers.openai.com/api/docs/deprecations
- OpenAI, "Text to speech" guide: https://developers.openai.com/api/docs/guides/text-to-speech
- OpenAI, "Realtime conversations" guide (voices): https://developers.openai.com/api/docs/guides/realtime-conversations
- OpenAI, "Realtime costs" guide: https://developers.openai.com/api/docs/guides/realtime-costs
- OpenAI, "Pricing": https://developers.openai.com/api/docs/pricing
- Google, "Gemini API pricing": https://ai.google.dev/gemini-api/docs/pricing
- Google, "Speech generation": https://ai.google.dev/gemini-api/docs/speech-generation
- Microsoft, "Model retirement schedule" (updated December 16, 2026): https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
- MDN, "SpeechSynthesis": https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis
- Micdrop, "OpenAI tts-1 Shutdown" (December 22, 2026): https://micdrop.dev/blog/openai-tts-deprecation-migration

*Facts checked on January 1, 2027.*
