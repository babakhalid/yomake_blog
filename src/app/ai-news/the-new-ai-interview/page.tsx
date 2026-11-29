import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment HIRED" call to action of the "AI killed the take-home test" reel.
const PATH = '/ai-news/the-new-ai-interview';

export const metadata: Metadata = pageMetadata({
  title: "The new AI job interview: a free prep guide",
  description: "One startup killed its take-home test because everyone was cheating with AI. How the new live, AI-allowed interview works, and how to prepare.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The company", "Warp, a New York startup that automates payroll, compliance and benefits, dropped its take-home technical assessment (Business Insider, Nov 2026)."],
  ["Why", "COO Gabriella Garcia: “We’ve killed the take-home because everybody was cheating on it.” Results began looking “absolutely identical”."],
  ["The new format", "Interviews are now 75-minute live exercises where candidates must use AI, followed by in-person final rounds."],
];

const LIST_1: [string, string][] = [
  ["1. Practise out loud", "Solve problems with an AI tool while explaining what you are doing. Interviewers want to hear your thinking."],
  ["2. Lead the tool", "Break the problem down yourself, then ask the AI for specific pieces. Do not paste the whole task and hope."],
  ["3. Check its work", "Run it, test it, and say what you are checking. Catching an AI mistake is a strong signal."],
  ["4. Explain every line", "If you cannot explain something the AI wrote, rewrite it until you can."],
  ["5. Watch the clock", "Seventy-five minutes goes fast. Get something working first, then improve it."],
  ["6. Prepare for the room", "In-person finals may mean no tools. Make sure you still know the basics without help."],
];

const LIST_2: [string, string][] = [
  ["How the team uses AI", "Which tools, for what, and what is off limits?"],
  ["How they judge it", "What separates a good AI-assisted answer from a weak one?"],
];

const SOURCES = [
  { label: "Business Insider (Nov 2026): Warp stopped its take-home assessment", href: "https://www.businessinsider.com/warp-ai-job-interview-stopped-take-home-assessment-2026-11" },
];

export default function TheNewAiInterviewPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "The new AI job interview", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free guide · AI today</span>
          <h1 className="fde-title">The new AI job interview</h1>
          <p className="fde-lede">One startup scrapped its take-home test because the answers all looked the same. Now candidates solve problems live, with AI. Here is what changed, and how to prepare.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What changed">
          <h2 className="fr-h2"><span className="fde-num">01</span>What changed</h2>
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
            <p className="fde-big">Warp the payroll startup.</p>
            <p>This is Warp, the payroll and compliance startup, not the company that makes the Warp terminal app.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="How to prepare for a live, AI-allowed interview">
          <h2 className="fr-h2"><span className="fde-num">02</span>How to prepare for a live, AI-allowed interview</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Questions to ask them">
          <h2 className="fr-h2"><span className="fde-num">03</span>Questions to ask them</h2>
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
          <p>Should job interviews let you use AI? Comment HIRED under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Business Insider, Nov 2026 (Warp, the payroll startup).</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>Show, don’t tell: bring something you built to your next interview. Describe it in a sentence and Youmake builds a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
