---
title: "OpenAI Agent Builder Shutdown: 3 Paths if You Missed the Export"
description: "OpenAI Agent Builder shutdown took effect November 30, 2026. See what still works, three ways to rebuild a workflow, and how to ship it as an app in Youmake."
date: "2026-12-06"
updated: "2026-12-27"
author: "Khalid BABA"
tags: ["OpenAI", "Agent Builder", "AI Agents", "Migration", "Youmake"]
topic: "ai-agents-tools"
image: "/images/blog/openai-agent-builder-shutdown.jpg"
keywords: ["openai agent builder shutdown", "agent builder alternative", "migrate from agent builder", "openai agent builder deprecated", "rebuild agent builder workflow"]
published: true
---

OpenAI shut down Agent Builder on November 30, 2026, about 14 months after it launched. The Evals dashboard and API and saved prompts went away the same day. If you built a support triage flow or a lead qualifier on the canvas, the OpenAI Agent Builder shutdown leaves you with whatever code you exported, or with nothing but your memory of how the flow worked.

OpenAI's migration guide covers both cases and names three places to go. This article walks through them and adds a fourth that the guide leaves out: many canvas workflows were small apps with one or two model calls in them, and you can rebuild those as an app you own with [Youmake](https://www.youmake.dev/).

## What shut down on November 30, and what still works

OpenAI introduced Agent Builder on October 6, 2025 as part of AgentKit, describing it as a visual canvas for designing agent logic, connecting tools and setting guardrails. Its deprecations page shows the notice went out on June 3, 2026, with these entries:

| Feature | Shutdown date | Replacement OpenAI lists |
|---|---|---|
| Agent Builder | November 30, 2026 | Agents SDK or ChatGPT Workspace Agents |
| Evals API and dashboard, including Datasets, the prompt optimizer and eval graders | November 30, 2026 | Promptfoo and fine-tuning |
| Saved prompts (`/v1/prompts` and reusable prompt objects) | November 30, 2026 | Move prompts into code |

Three things survived:

- The Agents SDK, which is the code library the canvas export was written for.
- ChatKit, the embeddable chat interface. OpenAI's Agent Builder page now says that to run the agent behind your chat UI on your own server, you use a custom ChatKit integration.
- The Responses API, which Pickaxe's write-up notes is not part of this deprecation.

One more date matters if you kept an export. The same deprecations page lists `gpt-5`, `gpt-5-mini`, `gpt-5-nano` and `o3` for shutdown on December 11, 2026. Search your exported code for model names before you deploy it. If it calls GPT-4o or GPT-4.1, follow our [GPT-4o API shutdown](/articles/gpt-4o-api-shutdown) checklist before January 14.

## What are your options after the OpenAI Agent Builder shutdown?

The migration guide describes three routes.

| Path | Fits you if | What you need |
|---|---|---|
| Agents SDK | You have the TypeScript or Python export, or a developer who can write the agents, tools and orchestration by hand | A server to run it on, plus your own handling of tools, authentication, permissions and deployment |
| ChatGPT Workspace Agents | Your team works inside ChatGPT and you want to describe the workflow in plain language | A ChatGPT Business, Enterprise or Edu workspace with workspace agents enabled and permission to create them |
| Agents API | You need a long-running session that OpenAI hosts | A fresh implementation. The guide says to start from your requirements, because the export targets the Agents SDK |

Read two warnings in the guide before you choose. Workflows with strong determinism at their core may not migrate faithfully to a workspace agent. Connected apps, authentication, publishing and permissions all need a separate review in ChatGPT. Absolute Geeks, which covered the shutdown on the day, reported the same thing from the other side: API keys and OAuth connections do not travel with the export, so every integration has to be reconnected and tested.

The determinism warning points to the fourth route. If your canvas was mostly "if the ticket mentions billing, send it here, otherwise send it there", the model was doing one small job inside a set of fixed rules. Fixed rules are ordinary application code.

## What to do if you never exported your workflow

The guide's answer is to rebuild from requirements. It does not describe any way to get an export once the dashboard is gone, and Pickaxe's write-up says the workflow objects, with their IDs and version history, go away with the product. So write the workflow down before the details fade.

1. List the trigger. What started a run: a chat message, a form, a webhook?
2. Write each branch as a sentence. "If the request is a refund over $100, ask a human." OpenAI's guide asks you to include what happens when a tool fails or a user declines an action.
3. Mark which steps needed a model. Classifying, summarizing and drafting need one. Routing, looking up a record and sending an email do not.
4. Recover your prompts. Saved prompts shut down too, so look in old pull requests, documents and chat logs for the text.
5. List every outside connection: the CRM, the help desk, the spreadsheet. Each one needs new credentials wherever you land.
6. Collect ten real inputs and the outputs you expected. With Evals gone, these ten cases are your test suite.

When you finish, count the steps you marked in step 3. If the count is one or two, you are describing an app. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build it from the list you just wrote.

## How to rebuild an Agent Builder workflow with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders): you describe a web app, watch it appear in a live preview and change it by chatting with the agent. It does not read an Agent Builder export. It builds what the workflow stood in for: a form, a queue and a few rules.

![The Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Here is a sample prompt for the most common case, a support triage flow. Replace the rules with the sentences from your own list.

```
Build a support triage web app.
Public page: a form with name, email, order number and message.
On submit, save the request, then apply these rules in order:
1. If the message mentions a refund over $100, set status to "Needs human" and stop.
2. Otherwise send the message to an AI model to label it as billing, shipping or product, and to draft a reply.
3. Save the label and the draft with the request.
Staff page (login required): a table of requests with filters by label and status, the draft reply in an editable box, and Approve and Reject buttons. Nothing is sent to the customer until a staff member approves.
Keep the AI call on the server and read the API key from an environment variable.
```

Then work through these steps.

1. Connect Supabase so requests and staff logins live in a database project under your own account.
2. Add your model API key as an environment variable. You pay the model provider for those calls separately. Keep the key out of the code: the [Railway breach](/articles/railway-breach-ai-api-keys) showed what leaked AI keys cost.
3. Run your ten test inputs through the live preview and compare each result with what you expected. Fix the rules in chat. Each agent reply shows the credits it used.
4. Run the security scan, then publish to your own domain.
5. Sync the project to GitHub. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership), the rules and prompts sit in a repository you hold, so a vendor closing a product no longer takes your logic with it.

If the workflow served clients of an agency, the same build works as a [client portal](https://www.youmake.dev/use-cases/client-portal) with one login per client. New to this kind of project? Start with [how to build an app without coding](/articles/how-to-build-app-without-coding).

## What this shutdown teaches builders

Agent Builder lasted about 14 months. It is one of three closures we have covered this week: [custom GPTs retire](/articles/custom-gpts-retiring-teachers) on December 11, and the [Rocket.new shutdown](/articles/rocket-new-shutdown) ends on December 31. Each one costs less if your logic already sits in files you control.

For agent work, that means prompts in your repository, rules in code and test cases in a folder. The [Agent Skills open standard](/articles/agent-skills-open-standard) applies the same idea to instructions. When you compare tools, our guide to [AI app builders that let you export your code](/articles/ai-app-builder-code-export) shows how eight of them handle it.

## Honest limits

- Youmake is not a visual agent canvas or an agent runtime. If your workflow had several agents handing work to each other, long-running sessions or tool approvals in the middle of a run, the Agents SDK on your own server is the closer match.
- Youmake does not import an Agent Builder export. You rebuild from your written rules.
- We could not check what the Agent Builder dashboard shows after shutdown. The statements here about exports come from OpenAI's documentation and press coverage.
- Youmake is a paid product. The trial is 3 days for $1 with a card, and Starter is $20 a month with 40 credits. Model API usage is billed by the provider on top of that.

## FAQ

**Can I still export my Agent Builder workflow?**
OpenAI's migration guide does not describe a way to export after November 30. It tells teams without an export to rebuild from their workflow requirements. If you need the old workflow, ask OpenAI support, and start the written list in the meantime.

**Does ChatKit still work?**
Yes. OpenAI's documentation says ChatKit still exists. To run the agent behind it you now use a custom ChatKit integration on your own server.

**Is the Agents SDK being shut down too?**
No. OpenAI's deprecations page lists the Agents SDK as a recommended replacement for Agent Builder.

For more on agents, models and developer tools, see the [AI Agents and Tools hub](/topics/ai-agents-tools).

[Start a 3-day Youmake trial for $1 and rebuild your workflow as an app](https://www.youmake.dev/)

## Sources

- OpenAI, "Deprecations": https://developers.openai.com/api/docs/deprecations
- OpenAI, "Migrate from Agent Builder": https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder
- OpenAI, "Agent Builder" guide: https://developers.openai.com/api/docs/guides/agent-builder
- OpenAI, "Introducing AgentKit" (October 6, 2025, with a later update on the wind-down): https://openai.com/index/introducing-agentkit/
- Absolute Geeks, "OpenAI just killed Agent Builder, and your workflows won't survive intact" (November 30, 2026): https://www.absolutegeeks.com/?p=179019
- Pickaxe, "OpenAI Agent Builder deprecation": https://pickaxe.co/post/openai-agent-builder-deprecation

*Facts checked on December 6, 2026.*
