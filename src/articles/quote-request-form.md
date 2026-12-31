---
title: "Quote request form for a machine shop, with a copyable prompt"
description: "Build a quote request form that pairs drawings with quantities and revisions. Try the sample RFQ, then test how your shop handles a revised part."
date: "2026-12-30"
author: "Khalid BABA"
tags: ["Manufacturing", "RFQ", "Youmake"]
topic: "future-of-work"
keywords: ["quote request form", "machine shop RFQ template", "request for quotation form"]
published: true
---

A customer asks for a price on 50 brackets. Ten minutes later, they send a new drawing and ask for a second price at 200 units. Which drawing should your estimator use for the first price?

A useful **quote request form** keeps the drawing revision beside each quantity. You can [build a first version in Youmake](https://www.youmake.dev/) with the prompt below. Start with a fictional job so you can test what happens when a customer changes their mind.

## What belongs on a machine shop quote request form?

Separate the details that apply to the whole request from those that change with each part. A buyer should only need to enter their email once. They should be able to specify a different material for every part.

| Field | Example entry | What the estimator needs to know |
| --- | --- | --- |
| Contact | Sam, buyer@example.com | Who can clarify the drawing? |
| Delivery | Montréal, pickup | Should the quote include shipping? |
| Part and revision | BR-17, Rev B | Which design is current? |
| Drawing | BR-17-B.pdf | Does the file agree with the revision? |
| Units | Millimetres | How should the shop read the dimensions? |
| Material | 6061-T6 aluminum | What stock should the shop price? |
| Quantity options | 50 or 200 | Does the buyer want two prices or one batch of 250? |
| Finish | Please advise | What still needs a conversation? |
| Requested date | February 12, 2027 | When does the buyer need the parts? |

Give buyers an explicit "Please advise" option for a finish. A blank field leaves the estimator guessing whether the customer skipped it or wants the part unfinished.

## How to build the form with Youmake

Open [Youmake's app builder](https://www.youmake.dev/) and paste this brief. If this is your first build, the [guide to building an app without coding](/articles/how-to-build-app-without-coding) explains how to review the first version.

> Build a mobile-friendly RFQ form for a machine shop using fictional data. Ask for contact email, delivery method and requested date once. Let buyers add parts. Each part needs a part number, revision, drawing filename, units, material, finish and one or more alternative quantities. Label the button "Add another price break". Show each price break separately on a review screen. Never add the quantities together.
>
> Give estimators a private queue. Show the current revision beside each quantity. When a buyer revises a drawing, preserve the old record and ask which quantities the revision applies to. Flag unanswered questions and pause pricing on affected lines until an estimator reviews them. Use mock filenames only. Do not send emails or calculate prices.

![Youmake composer with the web app option](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

On the review screen, read the request back as a sentence. "Quote 50 or 200 brackets to Rev B" is clear. "Quantity 250" means the form changed the order.

## Test a revision before inviting a buyer

Try this example in the preview. Submit BR-17 at 50 units using Rev A. Add a second option for 200 units. Then replace the drawing with Rev B for the larger run only.

The estimator should see two lines:

- 50 units, Rev A, original drawing.
- 200 units, Rev B, awaiting review.

Now try changing the drawing without selecting a quantity. The form should ask which price break needs the change. If it silently updates both, ask Youmake to keep the revision on each price break and repeat the test.

## When should you add a customer login?

An occasional buyer may only need a confirmation number. A repeat buyer who revises parts every week may want to see open requests and retrieve earlier versions. The [client portal guide](/articles/client-portal-builder) covers the extra work involved in giving customers their own accounts.

Before accepting real drawings, set up private file storage and enforce access permissions on the server. Test with two fictional companies. Sign in as the second company and try opening a direct file link from the first. Keep uploads disabled until that request is denied and your team has reviewed how it handles confidential files.

For more examples, browse [workplace tools](/topics/future-of-work). If your buyers already ask which revision you quoted, [start with a client portal in Youmake](https://www.youmake.dev/use-cases/client-portal) and add the revision test above.
