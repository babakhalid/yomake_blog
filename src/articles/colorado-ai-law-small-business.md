---
title: "Colorado AI Law: If Your App Scores People, Build 4 Screens"
description: "The Colorado AI law starts January 1, 2027, with no small-business exemption. See which apps it covers, the deadlines, and the four screens to build."
date: "2026-12-31"
author: "Khalid BABA"
tags: ["AI Regulation", "Small Business", "Colorado", "App Building", "Youmake"]
topic: "ai-industry"
keywords: ["colorado ai law", "colorado ai law small business", "sb 26-189", "colorado admt rules", "automated decision-making notice"]
image: "/images/blog/colorado-ai-law-small-business.jpg"
published: true
---

Colorado's new AI law, SB 26-189, applies to decisions made from January 1, 2027. It covers software that scores, ranks or recommends people for things like a job, an apartment or a loan. The signed act has no exemption for small businesses. The attorney general has said his office won't enforce it for the first three months.

So if your app rates tenants or shortlists applicants, you have some time to add what it lacks: a notice, a message for people who are turned down, a request form and a queue where a human can overrule the result. With [Youmake](https://www.youmake.dev/), an [AI app builder](/articles/best-ai-app-builders), you can describe those four screens in one prompt. There is one below to copy.

## Does the Colorado AI law cover your app?

The act calls these tools automated decision-making technology, or ADMT. Yours is covered when two things are true.

**The decision is in a listed area.** Those are education, employment, buying or leasing a home in Colorado, financial or lending services, insurance, health care, and essential government services. Health care providers and others under HIPAA mostly follow separate terms in the act.

**The output affects the result.** It has to be more than a minor factor. Under the attorney general's rules, a score, ranking or recommendation about a person is presumed to count if someone looks at it while deciding. Law firm Ogletree Deakins says a human making the final call doesn't rebut that presumption by itself.

| App feature | Likely covered? |
|---|---|
| Rental form that gives each applicant an AI score | Yes |
| Careers page that shortlists the "top five" candidates | Yes |
| Course application that AI marks accept or reject | Yes |
| AI that summarizes an application without scoring or recommending | Generally no |
| Booking, scheduling or customer service triage | Generally no |
| Product recommendations, ads and search | Generally no |
| Spreadsheet with no AI that a person reads and analyzes | No |

The table is my reading of the act's definitions. Row four is your way out of most of this work: an app can organize information for a person to read, as long as it doesn't tell them whom to pick.

The act also excludes chat assistants that aren't meant for these decisions, provided an acceptable use policy bans using their output that way. If your app has one, put that sentence in your terms.

## Are you the deployer or the developer?

A **deployer** uses the tool to make decisions. A landlord scoring applicants is one. Deployers owe the notices.

A **developer** makes a covered tool commercially available to others. A freelancer who sells a screening app to a Colorado property manager could be one. Developers must give each deployer:

- the intended uses, and known harmful or inappropriate ones
- the categories of data used to train the tool, as far as they know them
- its known limitations and risks
- instructions for use, monitoring and human review

They also have to tell deployers about material updates. Both sides keep compliance records for at least three years. A business that builds a tool only for its own use isn't a developer under the act, but it is still a deployer.

## What the law asks for, and by when

| Moment | What the person gets | Deadline |
|---|---|---|
| Before the tool is used | A clear notice that ADMT is used, and how to learn more | Before use |
| After an adverse outcome | A plain-language account of the decision and the tool's role, plus their rights | 30 days |
| They ask for details | Tool name and version, inputs, and sources of their data | 15 days |
| They ask for human review | A reply saying how you will proceed | 10 days |
| Review goes ahead | A decision from someone who can overturn the first one | 45 days, extendable once |

The first two rows come from the act. The other three come from the rules adopted in November, as summarized by Ogletree and Wiley.

Human review is required "to the extent commercially reasonable." The size of your business is one factor in that test. If you refuse a review, write down why.

**[Add the notice and review screens to your app: start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)**

## When will Colorado start enforcing it?

Probably not before mid-April. In a December 11 letter, Attorney General Phil Weiser said his office would hold off for three months. Law firm Littler puts the end of that period at April 14, 2027, counting from the date the rules take effect, January 14.

A lawsuit could push that later. An April 27 order in xAI's case against the state stops the attorney general from enforcing the earlier 2024 law, or 2026 legislation replacing it, over conduct up to 14 days after a ruling on xAI's request for an injunction. I found no report of that ruling. One legal commentary says the order reaches SB 26-189, while a trade publication calls that unclear.

After that, the attorney general generally has to send a notice and allow 60 days to fix a violation, if it can be fixed. Knowing or repeated violations don't get that window. The act creates no new right for individuals to sue, but existing discrimination law still applies today.

I'd treat January 1 as the real date and use the pause for testing.

## What to do this month

1. **List every place your app judges a person.** Look for scores, ranks, tags such as "high risk," and automatic rejections.
2. **Ask whether you need the score.** If a person reads every application anyway, dropping it may drop most of these duties.
3. **Name the tool.** Record the model, version, vendor and each source of personal data.
4. **Pick a reviewer.** They need training, access to the original evidence and the authority to change the result.
5. **Start a decision log.** Three years of records is much easier to keep if you begin with the first decision.

## How to do this with Youmake

In Youmake you can start a new app from a description or import an existing GitHub repo.

1. **Paste this prompt and replace the brackets:**

   *"My app helps [a property manager] review [rental applications]. An AI tool called [name, version, vendor] gives each application a score. Add four screens. (1) A notice directly above the Submit button saying we use automated decision-making technology in this decision, with a link to a page explaining the tool, the data it uses and how to ask for more information. (2) A decision message for people who are declined: the decision in plain language, the role the tool played, and links to request details, correct their data or ask for human review. Do not send it until a staff member approves it. (3) A request form with those three choices that emails [address]. (4) A staff-only review queue showing the original application first and the AI score hidden until the reviewer has written their own notes, with buttons to approve, change or uphold the decision. Show due dates of 10, 15, 30 and 45 days. Log every decision, tool version, notice, request and reviewer with a timestamp. Make all public pages keyboard friendly and add a [Spanish] version."*

![The Youmake workspace with the live preview beside the agent chat](/images/blog/youmake-workspace-live-preview-agent-chat.webp)

2. **Test it as someone you turned down.** Submit a fake application, decline it, then ask for a review. Check that you could follow every step on a phone.
3. **Lock down the staff side.** Sign out and try to open the queue. Run the security scan before publishing, since these records hold personal data.
4. **Keep the history.** Sync to GitHub or [export the code](https://www.youmake.dev/features/code-ownership), so you can show which version was live on a given date.

Hiding the score is my suggestion. The act says a reviewer can't default to the system's output, and this makes that easier to show.

For client work, a [client portal](/articles/client-portal-builder) gives you one place for the developer documentation and update notices.

## Honest limits

This is general information, not legal advice. I read the signed act. I couldn't open the attorney general's site today, so details of the final rules and the December 11 letter come from law firm summaries.

Youmake can build the screens, but it can't tell you whether your scoring is fair or your wording is enough. Have a lawyer check the notice and the decline message.

Youmake is paid: the trial is $1 for 3 days with a card, then Starter is $20 a month.

## FAQ

**Does the Colorado AI law apply to small businesses?**
Yes. The act covers anyone doing business in Colorado who deploys a covered tool, and sets no minimum size.

**What if my company is in another state?**
You can still be covered. The test is doing business in Colorado, and the people protected include Colorado residents who apply for jobs.

**Is this the same as Colorado's chatbot law?**
No. That is HB 26-1263, which also starts January 1. Our guide to the [AI chatbot laws for 2027](/articles/ai-chatbot-laws-2027) explains which bots are exempt.

If you hire in Illinois too, its [AI hiring law](/articles/illinois-ai-hiring-law) has a separate notice. The [EU AI Act guide for small business](/articles/eu-ai-act-small-business) covers Europe, and more rules for small teams are in the [AI industry hub](/topics/ai-industry).

**[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)**

## Sources

- [Colorado General Assembly: SB26-189, signed act (PDF)](https://leg.colorado.gov/bill_files/116489/download)
- [Colorado General Assembly: SB26-189 bill page and summary](https://leg.colorado.gov/bills/sb26-189)
- [National Law Review: Colorado AI Rules Take Effect January 14, 2027, Amid AG Concerns](https://natlawreview.com/article/colorado-ai-rules-take-effect-january-14-2027-amid-ag-concerns)
- [Ogletree Deakins: Colorado Adopts New Automated Decisionmaking Technology Rules](https://ogletree.com/insights-resources/blog-posts/colorado-adopts-new-automated-decisionmaking-technology-rules/)
- [Wiley: Colorado's AI Rules Are Here](https://wiley.law/alert-Colorados-AI-Rules-Are-Here-Key-Dates-and-Steps-for-ADMT-and-Chatbot-Compliance)
- [Littler, via Legal 500: Colorado's New ADMT Regulations and a Compliance Grace Period](https://www.legal500.com/intelligence/united-states/employment-and-hr/colorados-new-admt-regulations-new-obligations-important-clarifications-and-a-compliance-grace-period)
- [Hoog Law: When Can Colorado Enforce Its AI Law? The xAI Court Order](https://hooglaw.com/ai-compliance/colorado-ai-law-enforcement-stay-final-rules.html)
- [PPC Land: Court blocks Colorado AI law enforcement until 14 days after xAI ruling](https://ppc.land/court-blocks-colorado-ai-law-enforcement-until-14-days-after-xai-ruling/)

*Facts checked on December 31, 2026.*
