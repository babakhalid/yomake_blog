import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment TASTE" call to action of the "Wine tasters fooled by dye" reel.
const PATH = '/ai-news/how-your-eyes-trick-you';

export const metadata: Metadata = pageMetadata({
  title: "How your eyes trick your judgment: a free guide",
  description: "Wine students described a dyed white wine with red-wine words. What the 2001 study found, and five ways to judge things more fairly.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The study", "Morrot, Brochet and Dubourdieu, “The Color of Odors”, published in Brain and Language in 2001 (University of Bordeaux)."],
  ["The trick", "A white wine was coloured red with an odourless dye."],
  ["The result", "A panel of 54 tasters described its smell with words they normally use for red wine."],
  ["Who they were", "The tasters were undergraduate students of oenology, the science of wine."],
];

const LIST_1: [string, string][] = [
  ["1. Hide the label", "Cover the brand, price or name before you judge. Blind tests take the label out of the decision."],
  ["2. Decide what matters first", "Write down what you are judging (taste, quality, fit) before you look. It is harder to move the goalposts."],
  ["3. Compare side by side", "Judge two options at the same time instead of one after the other."],
  ["4. Write before you hear others", "Note your own view before anyone else gives theirs, so their opinion does not become yours."],
  ["5. Ask someone who does not know", "Get a second opinion from a person who has not seen the label, the price or your choice."],
];

const LIST_2: [string, string][] = [
  ["Set up", "Pour two drinks you think you can tell apart into identical cups. Ask a friend to label the bottoms."],
  ["Taste", "Taste both and write down which is which, and how sure you are."],
  ["Check", "Look at the labels. Swap roles and try again."],
];

const SOURCES = [
  { label: "PubMed: Morrot, Brochet and Dubourdieu, The color of odors (2001)", href: "https://pubmed.ncbi.nlm.nih.gov/11712849/" },
];

export default function HowYourEyesTrickYouPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "How your eyes trick your judgment", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · Wine tasters fooled by dye</span>
          <h1 className="fde-title">How your eyes trick your judgment</h1>
          <p className="fde-lede">Researchers coloured a white wine red, and wine students described it with red-wine words. Here is what the study found, and simple ways to stop your eyes deciding for you.</p>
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
            <p className="fde-big">Wine students, not sommeliers.</p>
            <p>The tasters were students, not professional sommeliers, and they were describing smells. The point is not that experts are frauds; it is that what we see shapes what we think we smell.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Five ways to judge more fairly">
          <h2 className="fr-h2"><span className="fde-num">02</span>Five ways to judge more fairly</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Try it at home: a blind taste test">
          <h2 className="fr-h2"><span className="fde-num">03</span>Try it at home: a blind taste test</h2>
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
          <p>Would you have spotted the white wine? Comment TASTE under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Morrot, Brochet and Dubourdieu, Brain and Language, 2001.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Judge an idea by trying it, not by how it looks on paper. Describe it in a sentence and Youmake builds a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
