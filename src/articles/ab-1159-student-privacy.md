---
title: "AB 1159 Student Privacy Law: $500 per Violation From January 1"
description: "AB 1159, California's student privacy law, changes on January 1, 2027 who counts as an edtech operator. See who is covered and 6 fixes for your student app."
date: "2026-12-28"
author: "Khalid BABA"
tags: ["AI in Education", "Student Privacy", "California", "EdTech"]
topic: "ai-education"
image: "/images/blog/ab-1159-student-privacy.jpg"
keywords: ["ab 1159 student privacy", "ab 1159", "california student data privacy law 2027", "kopipa", "edtech ai training ban"]
published: true
---

The AB 1159 student privacy rules start on January 1, 2027 for preschool and K-12 products in California. If you make a quiz app, reading tool or student portal for schools, you can no longer use student data to train AI, you need a written retention policy, and families can sue you. College products follow on July 1.

The safest student app is one that collects almost nothing. You can build that version with [Youmake](https://www.youmake.dev/), and there is a prompt for it below. This article is a builder's summary, not legal advice.

## What AB 1159 changes

Governor Newsom signed the bill on September 10, 2026. It updates two existing California laws, KOPIPA for K-12 and ELPIPA for preschool, and creates a third, HESIPA, for higher education.

| Rule | What it means for an app |
|---|---|
| AI training | No using identifiable student data to train generative AI or develop an AI system |
| Sensitive data | No processing data on reproductive or sexual health, immigration status, sexual orientation or gender identity |
| Retention | Keep data only as long as its specific purpose needs, then delete it |
| Written policy | You must have a data retention policy, and K-12 operators can't keep data longer than the school does |
| Lawsuits | The greater of actual damages or $500 per plaintiff, per violation, plus possible punitive damages and legal fees |

Selling student data and targeting ads with it were already banned under KOPIPA, with some exceptions. Enforcement was thin: the bill's sponsor, Privacy Rights Clearinghouse, counts one public enforcement action in the decade those protections have existed. Now a student or parent can bring the case.

You get a warning first. Law firm Venable says a plaintiff must send written notice at least 60 days before filing and demand a fix. Two other firms, F3 Law and LCW, say the right to sue belongs to students who suffered actual harm.

## Does AB 1159 cover your app?

Two wording changes bring in more builders. The old law covered services used "primarily" for K-12 school purposes that were "designed and marketed" for them. AB 1159 drops "primarily" and changes "and" to "or." An app you designed for classrooms can count even if you never advertised it to schools.

You still need actual knowledge that the app is used for school purposes. General-audience sites that are not designed or marketed for students stay exempt, according to the Assembly privacy committee's analysis from January.

- **Quiz, homework or reading app pitched to schools:** probably covered. Your contractors can be too, because the definition now includes entities working on an operator's behalf.
- **Tool for accredited colleges or vocational programs:** covered from July 1, 2027.
- **Schools, teachers and families:** the sponsor says the duties fall on the companies, not on them.
- **Private course for adults, or a tutor's own website:** less clear. KOPIPA defines school purposes as activities that customarily happen at a school's or teacher's direction. If schools send you students, ask a lawyer.

The law protects California students. If you sell to schools in other states, check their rules separately.

## 6 things to fix in a student app now

1. **List every field you collect.** Include what arrives without a form: device identifiers, search activity, voice recordings, location. The law's definition of covered information is broad, and the committee analysis lists all of these.
2. **Delete fields you can't justify.** If a quiz works without a last name or birthday, remove them. Check open text boxes and surveys for questions that invite health, immigration or gender identity answers.
3. **Read your AI provider's data terms.** If your app sends student writing to a model, find the clause on training for the exact plan and API you use. Save a dated copy. A consumer chat account may have different terms from a business API.
4. **Check your other vendors.** Analytics is the one people forget. The sponsor told the committee that some edtech companies had been found sharing student names and email addresses with Google Analytics.
5. **Write a one-page retention policy.** For each type of data, say why you hold it, when you delete it and who does the deleting. Then test that deletion works.
6. **Give notices an address.** Publish a privacy contact and check it. You may have only 60 days to fix a problem, so a notice sitting unread costs you time.

Personalized learning is still allowed. Stanford's summary says a company can keep a student's math performance to tailor that student's later lessons. It can't feed the same record into model training. Training on deidentified data remains possible, but you must protect against reidentification, bind anyone you share it with by contract, and let schools review your process.

If your app has no reason to store student data, rebuilding it without accounts may be less work than all six steps. [Start a 3-day Youmake trial for $1](https://www.youmake.dev/) and try that version first.

## How to build a low-data student app with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders): you describe the app, watch a live preview, and change it by chatting with the agent. The aim here is a practice app that never stores student data.

![Youmake workspace with live preview and agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

Paste this and replace the brackets:

> Build a web app called "[Grade 6 Fractions] Practice". Home page: one card per topic ([Equivalent fractions, Adding, Comparing]). Each topic opens a 10-question quiz using only the questions and answers I paste in. Score it in the browser and show the result with a short explanation for each question. No accounts, no name or email fields, no free-text boxes, no analytics, no ads, no chatbot and no AI calls. Do not save scores after the tab closes. Add a "Privacy" page that says what the app collects, how long it is kept, and how to contact [name, email]. Large type, works on phones and Chromebooks.

Then check the result yourself:

1. **Ask the agent for an inventory.** "List every place this app stores data or sends it to another service, including cookies, fonts and scripts." Compare the answer with your Privacy page.
2. **Use made-up students while testing.** Never paste real names, grades or student work into a builder prompt, Youmake included.
3. **Run the security scan**, then publish to your own domain.
4. **Keep a copy of the code.** With [code export and GitHub sync](https://www.youmake.dev/features/code-ownership), a school's IT team can inspect what the app does.

If teachers later need saved scores, add accounts as a separate step. Youmake integrates with Supabase for that. Store a class code and a nickname before you store a full name, and ask the agent for a "delete this class" button in the same change.

Our guide to an [AI quiz maker for teachers](/articles/ai-quiz-maker-for-teachers) covers writing and checking the questions. For a paid course, see how to [build a course website with AI](/articles/build-course-website-with-ai). If you want a chatbot in the app, read what the [AI chatbot laws for 2027](/articles/ai-chatbot-laws-2027) ask for first.

## Limits of this guide

- California's official bill page would not load for me today. The details come from law firm summaries, the sponsor, Stanford and a committee analysis of the January 2026 draft, which was amended later. Read the final text (Chapter 182, Statutes of 2026) before you rely on a definition.
- Building with Youmake does not make an app compliant. That depends on what you collect, which vendors you connect and what you do with the data.
- A no-account app can't show a teacher who finished the work. Some classes need that, and then the full list above applies.
- Federal rules such as COPPA and FERPA still apply alongside this law.
- Youmake is paid: $1 for the 3-day trial with a card, then Starter at $20 a month.

## FAQ

**When does AB 1159 take effect?**
January 1, 2027 for preschool and K-12 products. The higher education part, HESIPA, starts on July 1, 2027.

**Can an edtech app still use AI under AB 1159?**
Yes. The ban is on training generative AI or developing AI systems with identifiable student data. An app can still offer AI features and personalized practice, as long as neither you nor your AI vendor trains on what students enter.

**What is the penalty under AB 1159?**
A student who was harmed can seek the greater of actual damages or $500 per violation, plus an injunction, punitive damages and legal fees. They must give you 60 days' written notice first.

For more guides for teachers and course creators, visit the [AI in Education hub](/topics/ai-education).

[Start a 3-day Youmake trial for $1 and build a student app that keeps no student data](https://www.youmake.dev/)

## Sources

- [Assembly Committee on Privacy and Consumer Protection: AB 1159 analysis (January 13, 2026)](https://apcp.assembly.ca.gov/system/files/2026-01/ab-1159-addis-apcp-analysis.pdf)
- [Privacy Rights Clearinghouse, bill sponsor: AB 1159 explainer](https://privacyrights.org/ab1159)
- [Privacy Rights Clearinghouse: Governor signs AB 1159](https://privacyrights.org/resources-tools/articles/governor-signs-prc-sponsored-ab-1159-law-strengthening-privacy-protections)
- [Venable: California AB 1159 Expands Student Data Privacy (October 19, 2026)](https://www.venable.com/insights/publications/2026/10/california-ab-1159-expands-student-data-privacy)
- [LCW: AB 1159 summary (November 10, 2026)](https://www.lcwlegal.com/news/ab-1159-expands-student-data-privacy-protections-and-restricts-the-use-of-student-information-for-artificial-intelligence/)
- [F3 Law: New California Law Limits Technology Companies' Use of Student Data in AI Systems](https://www.f3law.com/insights/new-california-law-limits-technology-companies-use-of-student-data-in-ai-systems-102o16i/)
- [Stanford Graduate School of Education: New education laws for 2027 (December 15, 2026)](https://ed.stanford.edu/news/guaranteed-human-teachers-and-other-new-education-laws-2027)

*Facts checked on December 28, 2026.*
