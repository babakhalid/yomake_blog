import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment TRADES" call to action of the "AI pays electricians triple" reel.
const PATH = '/ai-news/ai-proof-trades';

export const metadata: Metadata = pageMetadata({
  title: "Trades AI can’t replace, and what they pay (free list)",
  description: "AI data centers are competing for electricians and plumbers. A list of hands-on trades, how people get into them, and how to find real pay figures.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The rush", "CNBC, 28 Nov 2026: tech companies are competing for electricians, plumbers and other skilled trades to build AI data centers."],
  ["One contractor’s view", "Scotty Wristen, a master electrician in Abilene, Texas, says data center jobs “pay at least triple what I can pay”, and that he knows of “one company that lost 42 guys in one day”."],
  ["The shortage", "Associated Builders and Contractors estimates US construction needs 349,000 net new workers in 2026."],
];

const LIST_1: [string, string][] = [
  ["Electrician", "Installs and maintains wiring and power systems. Usually learned through an apprenticeship; many places require a licence."],
  ["Plumber and pipefitter", "Installs water, gas and cooling pipework. Data centers need large cooling systems."],
  ["HVAC technician", "Heating, ventilation and air conditioning: keeps buildings, and the machines inside them, at the right temperature."],
  ["Welder", "Joins metal for structures, pipes and equipment. Often trained through a college course or on the job."],
  ["Line worker", "Builds and repairs the power lines that carry electricity to sites."],
  ["Construction worker and site supervisor", "General building work, and the people who organise it."],
];

const LIST_2: [string, string][] = [
  ["Use official data", "Look up the trade in your government’s job statistics (in the US, the Bureau of Labor Statistics) for typical pay in your area."],
  ["Ask local contractors", "Call two or three firms and ask what an apprentice and a fully qualified worker earn."],
  ["Check apprenticeships", "Many apprenticeships pay while you train. Ask unions, colleges and employers near you."],
  ["Look at the whole package", "Overtime, travel, safety and how long a project lasts matter as much as the hourly rate."],
];

const SOURCES = [
  { label: "CNBC (28 Nov 2026): AI data center construction worker shortage in Texas", href: "https://www.cnbc.com/2026/11/28/ai-data-center-construction-worker-shortage-texas.html" },
];

export default function AiProofTradesPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "Trades AI can’t replace, and what they pay", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free list · AI today</span>
          <h1 className="fde-title">Trades AI can’t replace, and what they pay</h1>
          <p className="fde-lede">AI needs data centers, and data centers need people who can wire, plumb and build them. Here is what is happening, a list of hands-on trades, and how to find out what they really pay where you live.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What is happening">
          <h2 className="fr-h2"><span className="fde-num">01</span>What is happening</h2>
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
            <p className="fde-big">“Triple” is one contractor’s claim.</p>
            <p>The triple-pay figure comes from one electrician describing his local market, not a pay survey. And the 349,000 estimate covers all US construction, not only data centers.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Hands-on trades to look at">
          <h2 className="fr-h2"><span className="fde-num">02</span>Hands-on trades to look at</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="How to find what they really pay">
          <h2 className="fr-h2"><span className="fde-num">03</span>How to find what they really pay</h2>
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
          <p>Would you switch to a trade for triple the pay? Comment TRADES under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">CNBC, 28 Nov 2026; Associated Builders and Contractors.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Every trade has a business in it. Describe your service in a sentence and Youmake builds a working first version of its website or booking app.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
