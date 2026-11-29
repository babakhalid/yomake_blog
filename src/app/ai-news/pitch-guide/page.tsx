import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment PITCH" call to action of the "Blockbuster laughed at Netflix" reel.
const PATH = '/ai-news/pitch-guide';

export const metadata: Metadata = pageMetadata({
  title: "How to pitch so no one laughs: a free guide",
  description: "In 2000 Blockbuster laughed Netflix out of the room. Here is the story, and a five-part pitch structure you can use today.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["2000", "Netflix co-founders Reed Hastings and Marc Randolph offered to sell Netflix to Blockbuster for $50 million."],
  ["The answer", "Blockbuster CEO John Antioco declined. According to Randolph, he thought the dot-com hysteria was completely overblown."],
  ["The room", "Randolph says Blockbuster “laughed us out of the room”."],
  ["Later", "Blockbuster once had 9,000 stores; by 2023 one remained. In 2023 Fortune put Netflix’s value at over $150 billion."],
];

const LIST_1: [string, string][] = [
  ["1. The problem", "Start with a problem your listener already feels, in their words, not yours. One or two sentences."],
  ["2. Who has it", "Say who has the problem and how you know: people you spoke to, sign-ups, sales, anything real."],
  ["3. What you do", "One plain sentence: “We help X do Y without Z.” If you need jargon, it is not ready."],
  ["4. Proof", "Show something that works: a demo, a screenshot, a customer. Only use numbers you can back up."],
  ["5. The ask", "Say exactly what you want: money, a meeting, a pilot, an introduction. End there."],
];

const LIST_2: [string, string][] = [
  ["Know their objection", "Blockbuster’s boss thought the internet hype was overblown. Guess the biggest reason they will say no, and answer it before they raise it."],
  ["Make it about them", "Explain what changes for them if they say yes, and what it costs them to wait."],
  ["Keep it short", "Practise it in two minutes. You can always go longer if they ask questions."],
  ["Test it on a sceptic", "Pitch to the most critical friend you have. Fix whatever made them frown."],
  ["Plan for a no", "Ask what would change their mind, write it down, and keep building. A no is information."],
];

const SOURCES = [
  { label: "Fortune (14 Apr 2023): Marc Randolph recalls Blockbuster rejecting the chance to buy Netflix", href: "https://fortune.com/2023/04/14/netflix-cofounder-marc-randolph-recalls-blockbuster-rejecting-chance-to-buy-it/" },
];

export default function PitchGuidePage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "How to pitch so no one laughs", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · Blockbuster laughed at Netflix</span>
          <h1 className="fde-title">How to pitch so no one laughs</h1>
          <p className="fde-lede">In 2000 the founders of Netflix offered their company to Blockbuster for $50 million, and were laughed out of the room. Here is what happened, and a simple way to build a pitch that gets taken seriously.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What happened">
          <h2 className="fr-h2"><span className="fde-num">01</span>What happened</h2>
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
            <p className="fde-big">Over $150 billion, not $300 billion.</p>
            <p>Social posts often say Netflix is worth $300 billion. We could not verify that figure, so this page uses Fortune’s “over $150 billion” from 2023. The lesson is the same: the idea was good, and it still got laughed at.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="A pitch in five parts">
          <h2 className="fr-h2"><span className="fde-num">02</span>A pitch in five parts</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Before you walk in">
          <h2 className="fr-h2"><span className="fde-num">03</span>Before you walk in</h2>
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
          <p>Have you ever been laughed at for an idea that later worked? Comment PITCH under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Also: M. Randolph, That Will Never Work (2019).</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>The best proof in a pitch is something that works. Describe your idea in a sentence and Youmake builds a working first version you can show.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
