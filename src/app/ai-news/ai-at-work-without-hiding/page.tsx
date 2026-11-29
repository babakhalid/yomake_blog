import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment HIDE" call to action of the "Over half hide their AI use" reel.
const PATH = '/ai-news/ai-at-work-without-hiding';

export const metadata: Metadata = pageMetadata({
  title: "Using AI at work without hiding it: a free guide",
  description: "57% of employees who use AI hide it. Six steps to use AI openly and safely at work, with words you can say to your manager.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The study", "The University of Melbourne and KPMG surveyed more than 48,000 people in 47 countries in 2025."],
  ["Hiding", "57% of employees who use AI say they hide their use and present AI-generated work as their own."],
  ["Not checking", "66% rely on AI output without checking it, and 56% have made mistakes at work because of AI."],
  ["Not trained", "Only 47% have received AI training."],
];

const LIST_1: [string, string][] = [
  ["1. Read the policy", "Find your company’s AI policy, or ask your manager if there is one. Know which tools are approved."],
  ["2. Protect data", "Never paste customer data, passwords or confidential documents into a tool your company has not approved."],
  ["3. Check everything", "Verify facts, numbers, names and quotes before you send anything. You are responsible for the result, not the tool."],
  ["4. Say how you used it", "Add a short note, such as: “First draft with AI, checked and edited by me.”"],
  ["5. Own the work", "If something is wrong, it is your mistake to fix. That is the deal for using the tool."],
  ["6. Ask for training", "If your company offers none, ask for it. It shows you are taking the tool seriously."],
];

const LIST_2: [string, string][] = [
  ["To your manager", "“I’ve been using AI to draft reports faster. I check every number. Is there a tool or policy you want me to follow?”"],
  ["On a shared document", "“AI helped with the first draft; I’ve checked the figures against the source.”"],
  ["When you are not sure", "“Is it OK to use AI for this task, or does it contain anything sensitive?”"],
];

const SOURCES = [
  { label: "KPMG press release (2025): Trust of AI remains a critical challenge", href: "https://kpmg.com/xx/en/media/press-releases/2025/04/trust-of-ai-remains-a-critical-challenge.html" },
];

export default function AiAtWorkWithoutHidingPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "Using AI at work without hiding it", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · AI today</span>
          <h1 className="fde-title">Using AI at work without hiding it</h1>
          <p className="fde-lede">A global study found that most employees who use AI at work hide it, and many do not check what it gives them. Here is what it found, and how to use AI openly without getting into trouble.</p>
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
            <p className="fde-big">57% of AI users, not 57% of all workers.</p>
            <p>The 57% is among employees who use AI at work. It does not mean more than half of all workers hide AI.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Six steps to use AI openly">
          <h2 className="fr-h2"><span className="fde-num">02</span>Six steps to use AI openly</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Words you can use">
          <h2 className="fr-h2"><span className="fde-num">03</span>Words you can use</h2>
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
          <p>Do you tell your boss when you use AI? Comment HIDE under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">University of Melbourne and KPMG, Trust in AI study, 2025.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Use AI in the open and put your name on what it makes. Describe something you want to build and Youmake makes a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
