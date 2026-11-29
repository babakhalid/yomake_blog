import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment PORTFOLIO" call to action of the "A cat beat the fund managers" reel.
const PATH = '/ai-news/index-funds-in-five-minutes';

export const metadata: Metadata = pageMetadata({
  title: "Index funds in five minutes: a free beginner’s guide",
  description: "In 2012 a cat beat professional stock pickers in a newspaper challenge. What that does and does not show, and index funds explained in five minutes.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The challenge", "In 2012 The Observer gave each team a notional £5,000 to invest in five stocks from the FTSE All-Share index. They could swap stocks every three months."],
  ["The teams", "Three professional investors, students from John Warner School, and Orlando the ginger cat, who picked stocks by throwing his toy mouse onto a grid of numbers."],
  ["The result", "The cat ended at £5,542.60 and the professionals at £5,176.60. The students came last."],
  ["The twist", "The professionals were ahead in September and lost in the final quarter."],
];

const LIST_1: [string, string][] = [
  ["What an index is", "A list of companies, such as the FTSE All-Share in the UK or the S&P 500 in the US, used to track how a market is doing."],
  ["What an index fund is", "A fund that buys the companies in an index, so you own a small slice of all of them instead of picking a few."],
  ["Why people use them", "You spread your risk across many companies, fees are usually low, and you do not have to guess which stocks will win."],
  ["The catch", "When the market falls, your fund falls with it. Index funds are for money you can leave alone for years."],
];

const LIST_2: [string, string][] = [
  ["1. Save a cushion first", "Keep some easy-to-reach savings for emergencies before you invest."],
  ["2. Pick an account", "Use a tax-friendly account if your country has one, such as an ISA or pension in the UK, or a 401(k) or IRA in the US."],
  ["3. Choose a broad, low-cost fund", "Look for a fund that tracks a wide index and check its yearly fee (often called the ongoing charge or expense ratio). Lower is better."],
  ["4. Invest regularly", "Set up a fixed monthly amount. You buy more when prices are low and less when they are high, and you never have to time the market."],
  ["5. Leave it alone", "Check once or twice a year, not every day. Selling in a panic is the most common way to lose money."],
];

const SOURCES = [
  { label: "The Guardian (13 Jan 2013): the Observer stock-picking challenge", href: "https://www.theguardian.com/money/2013/jan/13/investments-stock-picking" },
];

export default function IndexFundsInFiveMinutesPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "Index funds in five minutes", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · A cat beat the fund managers</span>
          <h1 className="fde-title">Index funds in five minutes</h1>
          <p className="fde-lede">In 2012 a ginger cat beat professional investors at picking stocks. It was a stunt, but it points at a real question: why pick stocks at all? Here is the story, and index funds explained simply.</p>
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
            <p className="fde-big">A stunt, not a study.</p>
            <p>One year, five stocks, one cat. It proves nothing on its own. It is a fun reminder that short-term stock picking involves a lot of luck.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Index funds, explained">
          <h2 className="fr-h2"><span className="fde-num">02</span>Index funds, explained</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="How to start, in five steps">
          <h2 className="fr-h2"><span className="fde-num">03</span>How to start, in five steps</h2>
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
          <p>Next year, would you bet on the cat or the professionals? Comment PORTFOLIO under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">The Observer stock-picking challenge, 2012. This page is general information, not financial advice; investments can fall as well as rise.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Start small and keep going: it works for savings and for products. Describe an idea in a sentence and Youmake builds a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
