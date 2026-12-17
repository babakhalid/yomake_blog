---
title: "Vibe Coding Core Web Vitals: 18.8% Pass. What 933 Got Right"
description: "A Chrome engineer measured 51,863 vibe-coded sites: 18.8% pass Core Web Vitals. See what the 933 fast ones share and the prompt to build yours that way."
date: "2026-12-17"
author: "Khalid BABA"
tags: ["Vibe Coding", "Core Web Vitals", "Web Performance", "SEO", "Youmake"]
topic: "vibe-coding"
keywords: ["vibe coding core web vitals", "vibe coded website speed", "ai built website core web vitals", "vibe coding seo", "lovable core web vitals"]
image: "/images/blog/vibe-coding-core-web-vitals.jpg"
published: true
---

Annie Sullivan, the Google Chrome engineer who leads the team behind Core Web Vitals, measured 51,863 sites built on six vibe-coding platforms. Only 18.8% passed all three metrics on Android, against 52.1% of comparable sites. She presented the data at the performance.now() conference in Amsterdam in November 2026, the video went up on December 11, and Search Engine Journal covered it on December 14.

So the vibe coding Core Web Vitals problem now has a number. The same data also holds a fix: 933 of those sites loaded faster than the rest of the web, and they share three traits you can ask for in a prompt. This guide covers what the study measured, what the fast sites did, and how to request the same build in [Youmake](https://www.youmake.dev/) and then check the result yourself.

## What the Chrome study measured

Sullivan combined two public datasets. The Chrome User Experience Report (CrUX) records how fast pages load for real Chrome users, and she used its September 2026 Android data. The HTTP Archive crawl from October 2026 shows how each site was built. She identified sites made with Lovable, Base44, Manus, v0, Bolt and Replit, then compared them with 50,500 other sites that get similar traffic.

| Metric (Android, September 2026) | Vibe-coding platform sites | Comparison sites | Google's "good" line |
|---|---|---|---|
| Pass all three Core Web Vitals | 18.8% | 52.1% | n/a |
| Largest Contentful Paint (LCP), mean | 3,697 ms | 2,415 ms | 2,500 ms or less |
| Interaction to Next Paint (INP), mean | 228 ms | 149 ms | under 200 ms |
| Cumulative Layout Shift (CLS), mean | 0.060 | 0.052 | under 0.1 |

Layout stability is fine on both sides. The gap is in loading and responsiveness: the main content of a typical vibe-coded page appears about 1.3 seconds later, and taps take longer to register.

The study does not rank the six platforms against each other, and it is not only about them. 73% of the platform sites ship the same stack of React, Tailwind CSS and shadcn/ui or Radix UI. Sites that use that stack outside the six platforms passed at 30.0%, still well under the comparison group. Our [roundup of the best vibe coding tools](/articles/best-vibe-coding-tools) covers who each product is for. This study says most of them start you from the same stack.

## Why are vibe-coded sites slow?

Mostly because they are built as apps when they are pages.

52.3% of the vibe-coded sites were client-rendered, against 15.0% of the comparison group. A client-rendered site sends the browser a nearly empty page plus a bundle of JavaScript, and the content appears only after that script downloads and runs. On a mid-range Android phone, that wait is the LCP number in the table.

That trade can pay off in a real app, where people click through many screens in one visit. Sullivan estimated that about 80% of page views would need to be those in-app clicks to justify the upfront cost. Only 1.9% of the vibe-coded sites reached that level. When she used Gemini to sort the sites by purpose, 89% would have worked as static or plain multi-page HTML.

Server rendering alone did not close the gap. Server-rendered vibe-coded sites had a mean LCP of 3,792 ms, slightly worse than the 3,713 ms of client-rendered ones. Static sites, where the HTML is built once and served as a file, came in at 2,502 ms. Only 4% of the vibe-coded sites were static.

## What the 933 fast sites got right

Sullivan filtered the vibe-coded sites down to the ones that followed three practices:

1. Static rendering. The page arrives as finished HTML.
2. The hero image is in the HTML and is not lazy-loaded. Among static sites whose largest element was an image, mean LCP was 2,375 ms when the image tag sat in the HTML without `loading="lazy"`, and 3,085 ms when it was lazy-loaded or injected by JavaScript. That is a 710 ms difference.
3. Less than 300 KB of JavaScript on the home page, which her slides credit with a further 152 ms.

933 sites met all three. Their mean LCP was 2,317 ms, faster than the 2,415 ms of the comparison group. The same platforms, models and stack can produce a fast site when the defaults are changed. Sullivan's closing slide says it in four words: "Today's defaults aren't inevitable."

## How to fix vibe coding Core Web Vitals on your site

These steps work with any tool.

1. Measure before you change anything. Run your live URL through Google's PageSpeed Insights and read the mobile tab. If your site has enough traffic, the top of the report shows field data from real users. Otherwise you get a lab estimate, which still flags a late hero image or a heavy bundle.
2. Decide whether you built a page or an app. A marketing site, a portfolio or a directory is pages, and pages should be static. A dashboard behind a login is an app.
3. Fix the hero image. Ask your tool to place it as a plain image tag in the HTML, with width and height set, and to remove lazy loading from it. Keep lazy loading for images further down.
4. Cut JavaScript on the home page. Carousels, animation libraries and chat widgets are the usual weight. Aim for under 300 KB.
5. Publish, then measure again. Field data in CrUX is a 28-day rolling window, so the real-user numbers move slowly. The lab score updates right away.

If the site keeps changing after launch, add speed to the monthly routine in our [upkeep plan for vibe coding technical debt](/articles/vibe-coding-technical-debt).

[Start a 3-day Youmake trial for $1 and build the fast version of your site →](https://www.youmake.dev/)

## How to build a fast site with Youmake

Youmake is an [AI app builder](/articles/best-ai-app-builders) that makes websites, web apps, mobile apps and slide decks from a description. Youmake was not one of the six platforms in the study, and we have not run Sullivan's analysis on Youmake sites, so we will not quote a pass rate. What you can do is put the three practices into the first prompt and then verify them.

1. Open the composer, choose a website and state the performance rules up front. Paste this and replace the bracketed parts:

```
Build a 5-page marketing website for [business and city]:
Home, Services, Pricing, About, Contact.

Performance rules, apply them to every page:
- These are content pages, not an app. Pre-render each page as static HTML.
  Do not use client-side routing to load page content.
- Put the home page hero image in the HTML as a plain <img> tag with
  width and height set. Do not lazy-load it or insert it with JavaScript.
- Lazy-load only the images below the first screen.
- Keep the JavaScript shipped on the home page under 300 KB.
  No carousel and no animation library.
When you finish, list the JavaScript files the home page loads and their sizes.
```

![The Youmake composer where you pick a website, web app, mobile app or slides and describe your idea](/images/blog/youmake-prompt-web-app-mobile-app-slides.webp)

2. Check the agent's answer in the chat. If the reported bundle is over the budget, ask which package is the largest and whether the page works without it. You see the credit cost of each change before you ask for the next one.
3. Open the code. With Youmake's [code ownership features](https://www.youmake.dev/features/code-ownership) you can export the project or sync it to GitHub, then search the home page for the hero image tag and confirm it has no `loading="lazy"`. Our guide to [AI app builders that let you export your code](/articles/ai-app-builder-code-export) explains what you get in an export.
4. Publish to your own domain and run PageSpeed Insights on the live URL, using the mobile results. The published page is what visitors and Google load, so test that one and not the preview.
5. Repeat the check after each large change. The [Youmake AI website builder](https://www.youmake.dev/ai-website-builder) page shows the small-business sites this fits.

## Honest limits

The study reports averages across groups. Sullivan said it is not guidance for any single site, and the slides show correlation. It covers Android Chrome users only, and only sites with enough traffic to appear in CrUX.

A prompt is a request. An agent can ignore a rule or drift from it ten changes later, which is the pattern the [Vibe Code Bench results](/articles/vibe-code-bench) measured for app updates. That is why the steps above end with a measurement.

Some projects are apps. A booking dashboard or an internal tool has good reasons to render in the browser, and static HTML is the wrong target there.

## FAQ

### Is vibe coding bad for SEO?

Not by itself. The study found that the default output of these tools is slow on phones, and that sites built on the same platforms with static HTML, an eager hero image and a small script bundle loaded faster than the comparison group.

### How do I check Core Web Vitals on my vibe-coded site?

Run the published URL through PageSpeed Insights and look at the mobile results. If you have verified the site in Google Search Console, its Core Web Vitals report groups your pages by status once there is enough traffic.

### Do Core Web Vitals affect Google rankings?

Google's documentation says it highly recommends good Core Web Vitals for success with Search, and that the metrics line up with what its core ranking systems try to reward. It does not promise a ranking gain. The surer payoff is the visitor: if you pay for an ad click and the headline takes 3.7 seconds to appear on a phone, some people leave before they read it.

More guides for people who build with AI are in the [vibe coding hub](/topics/vibe-coding).

[Start a 3-day Youmake trial for $1 →](https://www.youmake.dev/)

## Sources

- Annie Sullivan, "Does AI Build Fast Websites?" slides: https://docs.google.com/presentation/d/1lU6jNl1M4rO2ZK-jSH0Obt7knzNvoZQTKqUNWJ66D-k/
- Talk video, posted December 11, 2026: https://www.youtube.com/watch?v=Msc09f87CXI
- performance.now() 2026 speakers page: https://perfnow.nl/speakers.html
- Search Engine Journal, "4 In 5 Sites On Vibe-Coding Platforms Miss Core Web Vitals", December 14, 2026: https://www.searchenginejournal.com/vibe-coding-platforms-core-web-vitals/601593/
- Google Search Central, "Understanding Core Web Vitals and Google search results": https://developers.google.com/search/docs/appearance/core-web-vitals

*Facts checked on December 17, 2026.*
