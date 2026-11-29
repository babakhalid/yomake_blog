import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment SEARCH" call to action of the "Excite passed on Google" reel.
const PATH = '/ai-news/spotting-the-next-big-thing';

export const metadata: Metadata = pageMetadata({
  title: "Spotting the next big thing: a free guide",
  description: "In the late 1990s Excite passed on buying Google. Why the deal really died, and six questions to ask when something new looks too small to matter.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The offer", "In the late 1990s Larry Page and Sergey Brin tried to sell their search engine to Excite."],
  ["The price", "Excite CEO George Bell says it was about $750,000 in cash plus roughly 1% of Excite."],
  ["The go-between", "Investor Vinod Khosla set up the deal."],
  ["Why it died", "Bell says the deal fell apart because Page insisted Excite replace its own search technology with Google’s."],
];

const LIST_1: [string, string][] = [
  ["1. Do people use it even though it is rough?", "Users who put up with bugs and missing features are telling you the core is valuable."],
  ["2. Is it much better at one thing?", "Not a bit better at everything: clearly better at one job people care about."],
  ["3. Do users tell others?", "Growth from word of mouth is a stronger signal than growth from advertising."],
  ["4. Would saying yes mean replacing something I built?", "That is often the hardest yes. Judge the new thing on its merits, not on what it would cost your pride."],
  ["5. What if it keeps improving?", "Imagine it ten times better in a few years. Would it still be a toy?"],
  ["6. What is the cost of a small bet?", "You rarely have to bet everything. A small try, a pilot or a partnership keeps you in the game."],
];

const SOURCES = [
  { label: "Internet History Podcast (2014): the real reason Excite turned down buying Google", href: "https://www.internethistorypodcast.com/2014/11/the-real-reason-excite-turned-down-buying-google-for-750000-in-1999/" },
];

export default function SpottingTheNextBigThingPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "Spotting the next big thing", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · Excite passed on Google</span>
          <h1 className="fde-title">Spotting the next big thing</h1>
          <p className="fde-lede">In the late 1990s Google’s founders tried to sell their search engine to Excite, and Excite said no. The price was not the whole story. Here is what happened, and how to spot something big while it still looks small.</p>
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
            <p className="fde-big">Not only about the price.</p>
            <p>The story is often told as Excite refusing a bargain. By Bell’s account, the sticking point was replacing Excite’s own technology. The exact year is also uncertain, so we say “the late 1990s”.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Six questions when something new looks small">
          <h2 className="fr-h2"><span className="fde-num">02</span>Six questions when something new looks small</h2>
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
          <p>Would you have replaced your own search engine to buy Google? Comment SEARCH under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">03</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">George Bell interview, Internet History Podcast, 2014.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>The next big thing usually starts as a rough first version. Describe yours in a sentence and Youmake builds it.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
