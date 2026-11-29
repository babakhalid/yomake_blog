import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment COMEBACK" call to action of the "Fired for AI, rehired later" reel.
const PATH = '/ai-news/skills-companies-hire-back';

export const metadata: Metadata = pageMetadata({
  title: "The skills companies hire back after AI cuts (free guide)",
  description: "Gartner predicts 30% of workers replaced by AI will be rehired by 2029. What that means, and the skills that make you hard to replace.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The prediction", "Gartner, 28 Oct 2026: by 2029, 30% of employees terminated and replaced by AI will be rehired, often at a higher cost, if organizations don’t overhaul workforce planning."],
  ["The gap", "A July 2026 Gartner survey of 297 HR chiefs found only 19% have effective workforce planning for AI."],
  ["It is already happening", "In an SHL survey reported by Fortune in Nov 2026, 19.1% of US respondents said they had been replaced by AI and then asked back."],
];

const LIST_1: [string, string][] = [
  ["How things really work", "The steps nobody wrote down, why a process exists, who to call when it breaks. AI can only use what is documented."],
  ["Relationships", "Customers, suppliers and colleagues who trust you personally. Trust does not transfer to a tool."],
  ["Handling exceptions", "The odd case that does not fit the rules. Routine work is easiest to automate; the exceptions still need a person."],
  ["Checking AI output", "Spotting when an answer is wrong, incomplete or risky. Someone has to be accountable for what the tool produces."],
  ["Setting up the tools", "Choosing, configuring and teaching others to use AI. The people who run the tools are part of the plan, not the cut."],
];

const LIST_2: [string, string][] = [
  ["Write down what only you know", "Keep a private list of the things you fix, the people you know and the history you carry. It is your case for your value."],
  ["Practise checking AI", "Use an AI tool on a task you know well and note every mistake it makes. That skill is in demand."],
  ["Own one relationship", "Become the person a customer or another team asks for by name."],
  ["Leave well if you leave", "If you are let go, stay professional and keep in touch. Being asked back starts with a door that stayed open."],
];

const SOURCES = [
  { label: "Gartner press release (28 Oct 2026): 30% of employees replaced by AI will be rehired by 2029", href: "https://www.gartner.com/en/newsroom/press-releases/2026-10-28-gartner-predicts-30-percent-of-employees-replaced-by-ai-will-be-rehired-by-2029-if-organizations-dont-overhaul-workforce-planning" },
  { label: "Fortune (9 Nov 2026): workers replaced by AI being asked back", href: "https://fortune.com/2026/11/09/ai-rebounding-20-us-workers-replaced-higher-pay-job-security/" },
];

export default function SkillsCompaniesHireBackPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "The skills companies hire back", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · AI today</span>
          <h1 className="fde-title">The skills companies hire back</h1>
          <p className="fde-lede">Gartner predicts that many workers replaced by AI will be asked back, often at a higher cost. Here is what the prediction says, and the kinds of knowledge that are hard to replace.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What the numbers say">
          <h2 className="fr-h2"><span className="fde-num">01</span>What the numbers say</h2>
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
            <p className="fde-big">A prediction with a condition.</p>
            <p>Gartner predicts the rehiring; it has not measured it. And the prediction only holds if companies don’t change how they plan their workforce. Read it as a warning to employers, not a promise to workers.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Knowledge that is hard to replace">
          <h2 className="fr-h2"><span className="fde-num">02</span>Knowledge that is hard to replace</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="What to do this week">
          <h2 className="fr-h2"><span className="fde-num">03</span>What to do this week</h2>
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
          <p>If your company replaced you with AI, would you go back if they asked? Comment COMEBACK under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Gartner press release, 28 Oct 2026; SHL survey via Fortune.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Be the person who runs the tools. Describe something you want to build and Youmake makes a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
