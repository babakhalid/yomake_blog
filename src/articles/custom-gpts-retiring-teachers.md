---
title: "Custom GPTs Retiring Dec 11: What Teachers Should Save Now"
description: "Custom GPTs retire on December 11, 2026 and shared links stop working. See what moves to a plugin, what to save, and how to rebuild a class study hub."
date: "2026-12-05"
updated: "2026-12-13"
author: "Khalid BABA"
tags: ["AI in Education", "ChatGPT", "Teachers", "Custom GPTs"]
topic: "ai-education"
image: "/images/blog/custom-gpts-retiring-teachers.jpg"
keywords: ["custom gpts retiring", "custom gpt retirement", "custom gpt alternative for teachers", "migrate custom gpt to plugin", "class study website"]
published: true
---

OpenAI is retiring custom GPTs on Friday, December 11, 2026. On that date every GPT and its page become inaccessible, on all ChatGPT plans. If you built a quiz helper, a syllabus bot or a writing coach and gave students the link, that link stops working the same day. With custom GPTs retiring, you have two jobs this week: save what you built, then decide where it lives next. For the tools only you use, that is a ChatGPT plugin. For anything students open by link, a small class site built with [Youmake](https://www.youmake.dev/) is often the simpler home.

## What is happening with custom GPTs retiring

OpenAI's help center FAQ sets the schedule. Custom GPTs retire on December 11, 2026. FedRAMP workspaces and Enterprise workspaces with an approved deferral get until February 28, 2027. In affected Enterprise workspaces, creating new GPTs already ended on October 26.

The replacement is plugins. A plugin bundles instructions, reference files and connected apps, and OpenAI gives GPT owners a "Migrate to plugin" option under My GPTs. Here is what that option does, according to the FAQ:

| Part of your GPT | What happens on migration |
|---|---|
| Instructions | Become a skill inside the new plugin |
| Knowledge files | Copied as plugin reference files |
| Connected apps | Added as apps |
| Model you picked | Does not carry over |
| Custom actions | Do not transfer. You rebuild them, which may need an MCP server |
| Drafts and unpublished edits | Left behind. Only the latest published version migrates |
| Public sharing settings | Do not carry over. The plugin starts private |
| Past conversations | Stay in each user's ChatGPT history |

After you migrate, the original GPT becomes read-only until it retires.

Universities have sent their own notices, and the dates differ. Clemson and the University of Iowa told ChatGPT Edu users to migrate before December 11. USC and the University of Utah told theirs February 11. USC also says plugins are not yet enabled in its workspace, so its faculty cannot migrate today. Your workspace notice is the date that counts for you.

## Why the sharing change matters most for teachers

Most of what a GPT contains survives migration. The shared link is the part you lose.

A class GPT worked because a student could open one URL and start. OpenAI's FAQ is direct about what replaces that: an individually migrated plugin starts private, people who used the GPT do not get the plugin automatically, and making a personal plugin public needs a separate submission process. It also says access to an original GPT does not guarantee access to its replacement.

Inside a school workspace, sharing exists but reaches fewer people. Iowa's guidance says plugins can be shared with colleagues who hold a ChatGPT Edu license. It does not mention students.

So the question to ask about each GPT is who opened it. If the answer is "me," migrate it and move on. If the answer is "my students, by link," plan for that link to be dead after Friday and for no replacement link to exist yet.

## What to do before December 11

1. **List your GPTs.** Open My GPTs and write down each one, who uses it and how they reach it.
2. **Copy the instructions.** Open each GPT's Configure tab and paste the full instructions, the conversation starters and the names of the knowledge files into a document. Do this even if you plan to migrate. A copy you hold works in any tool.
3. **Find the original files.** Locate the question banks, rubrics and readings you uploaded and put them in one folder.
4. **Publish any drafts.** Migration only takes the latest published version.
5. **Migrate what you use yourself.** Choose "Migrate to plugin," then test it with a few prompts you know well and one hard case. OpenAI says plugins can answer differently from the GPT.
6. **Check your school's date.** Read the notice from your IT office. If plugins are not enabled in your workspace, ask when they will be.
7. **Tell students.** One line is enough: "The class GPT link stops working on December 11. Here is where to go instead."

Step 7 needs a place to send them. If you want that place to be a page you control, [start a 3-day Youmake trial for $1](https://www.youmake.dev/) and build it this weekend.

## How to rebuild a class GPT as a study hub with Youmake

Look at what your class GPT did all day. For many teachers it answered the same syllabus questions, quizzed students from a question bank and explained how an assignment would be graded. All three work as a website, and a website opens from a link on any device with no ChatGPT account.

Youmake is an [AI app builder](/articles/best-ai-app-builders): you describe a website or web app, watch a live preview and change it by chatting with the agent.

![Youmake prompt box for describing a website, web app, mobile app or slide deck](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

Paste this prompt, replace the bracketed parts, and add the instructions you saved in step 2:

> Build a website called "[Ms. Rivera's Biology] Study Hub". Home page: a "Start here" note and a card for each unit ([Cells, Genetics, Ecology]). Each unit page has a short summary, key terms with definitions, and a practice quiz of multiple-choice questions that shows the correct answer and a one-line explanation after each response, then a score at the end. Add a "Course questions" page with a search box over a list of questions and answers about deadlines, grading and late work. Add a "How your work is graded" page that shows the rubric as a table. No sign-up and no student data stored. Large readable type, works on phones and Chromebooks. Here are the instructions my old class assistant followed, use them for tone and rules: [paste instructions].

Then:

1. **Load your real content.** Paste questions and answers from your saved files into the chat, one unit at a time, and check the preview after each.
2. **Read every answer key.** The agent can draft explanations. You are the one who knows whether they are right. For a quiz-only build, follow our guide to an [AI quiz maker for teachers](/articles/ai-quiz-maker-for-teachers).
3. **Keep it account-free.** A quiz that scores in the browser collects nothing. If you later want saved progress, Youmake integrates with Supabase, but read your [classroom AI policy](/articles/classroom-ai-policy) and district data rules first.
4. **Run the security scan** before publishing.
5. **Publish to your own domain** and ask IT to confirm the address passes the school filter.

The [Youmake AI website builder](https://www.youmake.dev/ai-website-builder) page shows what small sites like this look like. You can also export the code or sync it to GitHub, described under [code ownership](https://www.youmake.dev/features/code-ownership), so the hub does not depend on one vendor's roadmap the way your GPT did. If this is your first build, read [how to build an app without coding](/articles/how-to-build-app-without-coding) first.

Course creators and tutors can fold the same pages into a full course site. Our guide on how to [build a course website with AI](/articles/build-course-website-with-ai) covers sign-ups and payments.

## Honest limits

- A study hub is not a chatbot. It will not hold an open conversation or respond to a student's essay. If that was your GPT's main job, a plugin inside your school's ChatGPT workspace is the closer match, once your school enables sharing.
- You can put an AI model inside an app you build, but that takes your own API key, a per-use cost and a privacy review. Do not do it for minors without your district's approval.
- OpenAI says its target dates are not guaranteed and vary by workspace. The FAQ lists February 28, 2027 for deferred workspaces while two universities told users February 11.
- Youmake is a paid product. The trial is 3 days for $1 with a card, and Starter is $20 a month. Ask whether your department will cover it.

## FAQ

**Do I lose my chats when custom GPTs retire?**
No. OpenAI says conversations with custom GPTs stay accessible after retirement and you do not need to do anything to keep them. You lose the GPT itself.

**Can students use my migrated plugin?**
Not automatically. A migrated plugin starts private. Sharing depends on your workspace settings, and a public plugin needs a separate submission to OpenAI. Ask your IT office what your school allows.

**I only use other people's GPTs. Do I need to act?**
You cannot migrate a GPT you did not create. Ask its creator whether a replacement is coming, and save any output you rely on.

For more guides for teachers and trainers, see the [AI in Education hub](/topics/ai-education). Two that pair with this one: what [AI training for teachers](/articles/ai-training-for-teachers) should cover, and how to build a [class research hub](/articles/google-ai-overviews-schools) that survives changes to school search.

[Start a 3-day Youmake trial for $1 and publish your class study hub](https://www.youmake.dev/)

## Sources

- OpenAI Help Center, "Custom GPT retirement and migration FAQ": https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq
- EdTech Innovation Hub, "OpenAI to retire custom GPTs in December as creators move to plugins" (October 1, 2026): https://www.edtechinnovationhub.com/news/openai-to-retire-custom-gpts-in-december-as-creators-move-to-plugins
- Clemson University CCIT, "OpenAI to retire custom GPTs; move to plugins before Dec. 11" (November 11, 2026): https://blogs.clemson.edu/ccit/2026/11/11/openai-to-retire-custom-gpts-move-to-plugins-before-dec-11/
- University of Iowa ITS, "How to Use ChatGPT Edu": https://its.uiowa.edu/services/chatgpt-edu/how-use-chatgpt-edu
- USC Information Technology Services, "ChatGPT EDU at USC": https://itservices.usc.edu/ai/chatgpt-edu-at-usc/
- University of Utah, "Guidance on the OpenAI Custom GPT Transition" (October 29, 2026): https://ai.utah.edu/blog/posts/2026/guidance-custom-gpt-migration.php

*Facts checked on December 5, 2026.*
