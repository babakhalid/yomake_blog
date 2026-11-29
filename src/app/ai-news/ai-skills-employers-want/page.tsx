import type { Metadata } from 'next';
import { JsonLd } from '@/components';
import { breadcrumbSchema, pageMetadata } from '@/utils/seo';
import { BUILDER_URL } from '@/utils/site';
import '@/styles/FdeRoadmap.css';
import '@/styles/FounderResource.css';

// Landing page for the "comment SKILLS" call to action of the "Gen Z skips AI skills" reel.
const PATH = '/ai-news/ai-skills-employers-want';

export const metadata: Metadata = pageMetadata({
  title: "The AI skills employers ask for: a free list",
  description: "A survey found only 18% of Gen Z office workers want to build AI skills. Seven practical AI skills worth having, and how to practise each in a week.",
  path: PATH,
});

const STORY: [string, string][] = [
  ["The survey", "Seramount surveyed more than 1,800 US white-collar employees; results were released in Nov 2026."],
  ["Who wants AI skills", "Want to develop or improve AI skills: Gen Z 18%, millennials 36%, Gen X 46%, baby boomers 43%."],
  ["Admitting it", "Only 27% of Gen Z feel comfortable admitting they used AI for a work task."],
];

const LIST_1: [string, string][] = [
  ["1. Clear instructions", "Give an AI tool context, a goal and an example, and get a useful answer in one or two tries. Practise: rewrite a vague request until the answer is good."],
  ["2. Checking output", "Spot wrong facts, made-up sources and weak reasoning. Practise: ask about a topic you know well and mark every error."],
  ["3. Knowing what not to share", "Keep confidential and personal data out of unapproved tools. Practise: read your company’s AI policy."],
  ["4. AI in everyday tools", "Use the AI features already in your email, documents and spreadsheets. Practise: summarise a long thread or clean a messy table."],
  ["5. Automating a repeat task", "Turn a weekly chore into a few steps a tool can do. Practise: pick one task and time it before and after."],
  ["6. Explaining how you used it", "Say plainly what the tool did and what you did. Practise: add a one-line note to your next AI-assisted piece of work."],
  ["7. Knowing when not to use it", "Some work needs your own judgment, a personal touch or certainty AI cannot give. Practise: name one task you will keep doing yourself, and why."],
];

const LIST_2: [string, string][] = [
  ["Show, don’t list", "Instead of “AI skills”, write what you did: “Used AI to cut weekly reporting from three hours to one.”"],
  ["Bring an example", "Have one task you can walk an interviewer through: the prompt, what was wrong, and how you fixed it."],
];

const SOURCES = [
  { label: "Fortune (21 Nov 2026): Gen Z workers and AI skills, Seramount survey", href: "https://fortune.com/2026/11/21/gen-z-workers-ai-skills-seramount-survey/" },
];

export default function AiSkillsEmployersWantPage() {
  return (
    <div className="fde-page">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: "The AI skills employers ask for", url: PATH }])} />
      <div className="container">
        <header>
          <span className="eyebrow">Free list · AI today</span>
          <h1 className="fde-title">The AI skills employers ask for</h1>
          <p className="fde-lede">A new survey found Gen Z office workers are the least likely to want to build AI skills. Here is what it found, and seven practical skills you can start practising this week.</p>
          <p className="fde-small">Updated 29 November 2026.</p>
        </header>

        <section className="fde-section" aria-label="What the survey found">
          <h2 className="fr-h2"><span className="fde-num">01</span>What the survey found</h2>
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
            <p className="fde-big">US office workers, not all of Gen Z.</p>
            <p>The survey covers US white-collar employees only. It says nothing about Gen Z students, trades workers or people in other countries.</p>
          </div>
        </section>

        <section className="fde-section" aria-label="Seven skills worth being able to show">
          <h2 className="fr-h2"><span className="fde-num">02</span>Seven skills worth being able to show</h2>
          <div className="fr-card">
            <ol className="fr-steps">
              {LIST_1.map(([title, body]) => (
                <li key={title}><div><b>{title}</b><span>{body}</span></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fde-section" aria-label="Put it on your CV">
          <h2 className="fr-h2"><span className="fde-num">03</span>Put it on your CV</h2>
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
          <p>Are you building AI skills, or skipping them? Comment SKILLS under the reel and say what you think.</p>
        </section>

        <section className="fde-section" aria-label="Sources">
          <h2 className="fr-h2"><span className="fde-num">04</span>Sources</h2>
          <ul className="fr-links">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="fde-small">Seramount survey, reported by Fortune, 21 Nov 2026.</p>
        </section>

        <section className="fde-cta" aria-label="Build it with Youmake">
          <span className="eyebrow">Build it with Youmake</span>
          <h2>Describe it. Ship it.</h2>
          <p>The best way to learn AI is to make something with it. Describe an idea in a sentence and Youmake builds a working first version.</p>
          <a className="fde-cta-btn" href={BUILDER_URL}>Build your first project</a>
          <span className="fde-cta-url">youmake.dev</span>
        </section>
      </div>
    </div>
  );
}
