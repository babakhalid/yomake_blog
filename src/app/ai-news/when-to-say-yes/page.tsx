import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment OFFER" call to action of the "Yahoo refused Microsoft's billions" reel.
const PATH = '/ai-news/when-to-say-yes';

export const metadata: Metadata = pageMetadata({
  title: "When to say yes to an offer: a free guide",
  description: "Yahoo turned down $44.6 billion from Microsoft in 2008; its core business later sold for $4.48 billion. Seven questions to ask before you turn down any offer.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["1 Feb 2008", "Microsoft offered $31 per share for Yahoo, about $44.6 billion."],
  ["11 Feb 2008", "Yahoo’s board rejected it. CEO Jerry Yang said the bid “substantially undervalues Yahoo”."],
  ["June 2017", "Verizon completed its purchase of Yahoo’s core internet business for $4.48 billion."],
];

const LIST_1: [string, string][] = [
  ["1. What is my number?", "Write down the lowest offer you would accept before the offer arrives, so the moment does not decide for you."],
  ["2. What is my real alternative?", "Not the best case: the likely case if you walk away. Compare the offer with that."],
  ["3. What could change in a year?", "Markets, competitors and your own situation move. Ask whether the offer is likely to be there, or higher, later."],
  ["4. Is “too low” a no, or a counter?", "If the offer undervalues you, say what would work. A counter-offer keeps the door open; a flat no closes it."],
  ["5. Who else is deciding?", "Pride, history and other people’s opinions can drive a no. Name them so you can set them aside."],
  ["6. What does an outsider think?", "Ask someone with nothing at stake what they would do."],
  ["7. Can I live with the downside?", "If you say no and things go badly, will you be fine? If not, take that seriously."],
];

const SOURCES = [
  { label: "Reuters (2008): Yahoo rejects Microsoft bid as too low", href: "https://www.reuters.com/article/world/china/yahoo-rejects-microsoft-bid-as-too-low-idUSN11617754/" },
  { label: "CNBC (13 Jun 2017): Verizon completes Yahoo acquisition", href: "https://www.cnbc.com/2017/06/13/verizon-completes-yahoo-acquisition-marissa-mayer-resigns.html" },
];

export default function WhenToSayYesPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "When to say yes to an offer", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · Yahoo refused Microsoft’s billions</span>
          <h1 className="fde-title">When to say yes to an offer</h1>
          <p className="fde-lede">In 2008 Yahoo turned down about $44.6 billion from Microsoft. Nine years later its core business sold for $4.48 billion. Here is the story, and seven questions to ask before you say no to any offer, from a buyout to a job.</p>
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
            <p className="fde-big">$4.48 billion bought the core business only.</p>
            <p>Yahoo’s stakes in Alibaba and Yahoo Japan were kept separately and were not part of the Verizon price. So the two numbers are not a like-for-like comparison, though the drop in the core business is still huge.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Seven questions before you say no">
          <h2 className="fr-h2"><span className="fde-num">02</span>Seven questions before you say no</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fr-today" aria-label="Your turn">
          <span className="eyebrow">Your turn</span>
          <p>Would you have taken Microsoft’s $44.6 billion? Comment OFFER under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">03</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Reuters and CNBC: Microsoft bid of 1 Feb 2008; Verizon deal, June 2017.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Ideas lose value while they wait. Describe yours in a sentence and Youmake builds a working first version today.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
