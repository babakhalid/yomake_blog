import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment RESKILL" call to action of the "SAP weighs 10,000 cuts" reel.
const PATH = '/ai-news/is-your-job-on-the-list';

export const metadata: Metadata = pageMetadata({
  title: "Is your job on the list? A free AI job-risk checklist",
  description: "SAP is reportedly weighing at least 10,000 job cuts in an AI-driven restructuring. A five-minute checklist to see how exposed your own work is, and what to do.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["26 Nov 2026", "Bloomberg reported that SAP is weighing cutting at least 10,000 jobs in an AI-driven restructuring, citing people familiar with the matter."],
  ["The scale", "SAP employs about 113,000 people, so 10,000 would be roughly 9% (Reuters)."],
  ["Not the first time", "SAP restructured around 10,000 positions in 2024. This would be its second such overhaul in less than three years."],
];

const LIST_1: [string, string][] = [
  ["Repeat work", "Most of my week is tasks that follow the same steps each time."],
  ["Text and data", "My main output is documents, reports, summaries, data entry or standard replies."],
  ["Templates", "A new colleague could do most of my work from a written guide."],
  ["Volume", "I am measured mainly on how much I produce, not on decisions or results."],
  ["Screen only", "My work rarely needs me in a room, on site or talking a customer through a problem."],
  ["Already touched", "Software or AI tools already do part of my job, and that part is growing."],
];

const LIST_2: [string, string][] = [
  ["0 to 2", "Your work leans on judgment, people or physical presence. Keep learning the AI tools your company uses so you are the one directing them."],
  ["3 to 4", "Parts of your job are exposed. Move your time toward the parts that need judgment: exceptions, customers, decisions."],
  ["5 to 6", "Act now. List your tasks, automate one yourself, and show your manager the time it frees. Being the person who runs the tool is safer than being the task it replaces."],
  ["Whatever you scored", "Keep a written record of your results, update your CV and stay in touch with people outside your company. It costs little and helps in any market."],
];

const SOURCES = [
  { label: "Reuters (27 Nov 2026): SAP seeks to cut sizeable number of jobs, sources say", href: "https://www.reuters.com/business/world-at-work/sap-seeks-cut-sizeable-number-jobs-sources-say-2026-11-27/" },
  { label: "Calcalist: report on SAP’s planned cuts", href: "https://www.calcalistech.com/ctechnews/article/al8iwkfjx" },
];

export default function IsYourJobOnTheListPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "Is your job on the list?", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free checklist · AI today</span>
          <h1 className="fde-title">Is your job on the list?</h1>
          <p className="fde-lede">SAP is reported to be weighing at least 10,000 job cuts as it restructures around AI. Here is what we know, and a five-minute checklist to see which parts of your own job are exposed.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What we know">
          <h2 className="fr-h2"><span className="fde-num">01</span>What we know</h2>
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
            <p className="fde-big">Weighing, not announced.</p>
            <p>The report rests on anonymous sources and SAP has not confirmed it. SAP has not fired 10,000 people. Treat it as a signal of where large companies are heading, not a done deal.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="The checklist: score one point for each yes">
          <h2 className="fr-h2"><span className="fde-num">02</span>The checklist: score one point for each yes</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="What your score means, and what to do">
          <h2 className="fr-h2"><span className="fde-num">03</span>What your score means, and what to do</h2>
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
          <p>Which part of your job do you think AI will take first? Comment RESKILL under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Original report: Bloomberg, 26 Nov 2026 (via Reuters and Calcalist). SAP has not confirmed it. The checklist is a self-assessment, not a prediction.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>The safest place to stand is behind the tool. Describe something you want to build and Youmake makes a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
