import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment FORECAST" call to action of the "Experts vs chance" reel.
const PATH = '/ai-news/judge-a-prediction';

export const metadata: Metadata = pageMetadata({
  title: "How to judge a prediction: a free five-minute guide",
  description: "Philip Tetlock tracked 82,361 expert forecasts. Here is what he found, and seven questions to ask before you trust any prediction.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The study", "Philip Tetlock tracked 284 experts who made 82,361 forecasts between 1987 and 2003, then checked which ones came true."],
  ["Specialists", "Specialists did no better than non-specialists."],
  ["Formulas", "Simple statistical formulas matched or beat the experts."],
  ["The fair summary", "On average, the experts did about as well as random guessing."],
];

const LIST_1: [string, string][] = [
  ["1. Is it specific?", "“The market will struggle” cannot be wrong. “The index will be lower on 31 December” can. Only a specific claim can be checked."],
  ["2. Does it have a date?", "A prediction with no deadline can always be “not yet”. Ask: by when?"],
  ["3. How sure are they?", "“70% likely” is more honest than “definitely”. Be wary of anyone who is certain about the future."],
  ["4. Have they kept score?", "Ask how their past predictions turned out. Someone who tracks their own hits and misses is worth more than someone who only remembers the hits."],
  ["5. What usually happens?", "Before you weigh the story, ask how often this kind of thing happens in general. Most new restaurants, startups and diets follow a pattern; start from that."],
  ["6. Would a simple rule do as well?", "Try a dumb baseline, such as “next year will look like this year”. If the expert cannot explain why they beat it, they may not."],
  ["7. Do they change their mind?", "Good forecasters update when the facts change. If new evidence never moves them, the forecast is an opinion."],
];

const LIST_2: [string, string][] = [
  ["Write it down", "Next time you make a prediction, write it with a date and a percentage."],
  ["Check it later", "Put a reminder in your calendar for the deadline."],
  ["Keep a tally", "After ten predictions, count how often your 70% calls came true. That is your real track record."],
];

const SOURCES = [
  { label: "The New Yorker (2005): Everybody’s an expert, a review of Tetlock’s study", href: "https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert" },
  { label: "Vox (2015): Philip Tetlock on forecasting", href: "https://www.vox.com/2015/8/20/9179657/tetlock-forecasting" },
];

export default function JudgeAPredictionPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "How to judge a prediction", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · Experts vs chance</span>
          <h1 className="fde-title">How to judge a prediction</h1>
          <p className="fde-lede">One researcher spent 16 years scoring expert forecasts, and the experts did about as well as random guessing. Here is what he found, and a short checklist for the next prediction you hear.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What the study found">
          <h2 className="fr-h2"><span className="fde-num">01</span>What the study found</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {STORY.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Read it carefully">
          <div className="fde-note">
            <span className="eyebrow">Read it carefully</span>
            <p className="fde-big">About as well as chance, not worse than chance.</p>
            <p>You may have heard that experts lost to a dart-throwing chimp. The chimp is a metaphor for random guessing, and the experts roughly equalled chance rather than clearly losing to it. That is still a striking result: years of expertise did not buy much forecasting skill.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Seven questions to ask of any prediction">
          <h2 className="fr-h2"><span className="fde-num">02</span>Seven questions to ask of any prediction</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Do it yourself in five minutes">
          <h2 className="fr-h2"><span className="fde-num">03</span>Do it yourself in five minutes</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_2.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fr-today" aria-label="Your turn">
          <span className="eyebrow">Your turn</span>
          <p>Who would you trust more with a forecast: an expert, or a simple formula? Comment FORECAST under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Main study: P. Tetlock, Expert Political Judgment (2005): 284 experts, 82,361 forecasts, 1987 to 2003.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Forecasts are cheap. A working first version tells you more: describe your idea in a sentence and Youmake builds it.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
