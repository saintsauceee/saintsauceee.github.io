"use client";

import { Fragment } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AWARDS, EDUCATION, EXPERIENCES, PUBLICATIONS } from "@/data";

const ME = "Donghao Zeng";

const ease = [0.22, 1, 0.36, 1] as const;
const fade = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const LINKS = [
  { href: "https://github.com/saintsauceee", label: "GitHub" },
  { href: "https://www.linkedin.com/in/donghao-zeng/", label: "LinkedIn" },
];

function ExtLink({ href, label, size = 12 }: { href: string; label: string; size?: number }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: size }}
      className="group/link inline-flex items-center gap-1 font-mono font-medium uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--fg)] transition-colors duration-200">
      {label}
      <ArrowUpRight strokeWidth={1.75}
        className="h-[1.15em] w-[1.15em] text-[var(--faint)] transition-all duration-200 group-hover/link:text-[var(--accent)] group-hover/link:-translate-y-px group-hover/link:translate-x-px" />
    </a>
  );
}

function Chip({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--fg)] bg-[var(--bg)] px-3 py-[5px] font-mono font-medium text-[12px] uppercase tracking-[0.12em] text-[var(--fg)] shadow-[2px_2px_0_var(--fg)] transition-all duration-150 hover:translate-x-px hover:translate-y-px hover:shadow-[1px_1px_0_var(--fg)] hover:bg-[var(--pop)] hover:text-[var(--on-pop)]">
      {label}
      <ArrowUpRight strokeWidth={2} className="h-[1.15em] w-[1.15em]" />
    </a>
  );
}

function PublicationEntry({ pub }: { pub: Publication }) {
  return (
    <motion.li variants={fade} className="flex flex-col gap-1 pl-[32px]">
      <span className="mb-1.5 w-fit -rotate-[1.5deg] rounded-md border-[1.5px] border-[var(--fg)] bg-[var(--pop)] px-2 py-[2px] font-mono font-medium text-[12px] uppercase tracking-[0.12em] text-[var(--on-pop)] shadow-[2px_2px_0_var(--fg)]">
        {pub.venue} {pub.year}
      </span>
      <a href={pub.links[0]?.href} target="_blank" rel="noopener noreferrer"
        className="text-[17px] font-medium leading-snug decoration-[var(--accent)] decoration-2 underline-offset-[5px] hover:underline">
        {pub.title}
      </a>
      <p className="text-[15.5px] text-[var(--muted)]">
        {pub.authors.map((author, i) => (
          <Fragment key={author}>
            {i > 0 && ", "}
            <span className={`whitespace-nowrap ${author === ME ? "font-semibold text-[var(--fg)]" : ""}`}>{author}</span>
          </Fragment>
        ))}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1">
        {pub.links.map((link) => (
          <ExtLink key={link.label} href={link.href} label={link.label} size={12} />
        ))}
      </div>
    </motion.li>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section variants={fade}
      className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-4 sm:gap-8">
      <h2 className="font-mono font-medium text-[12px] uppercase tracking-[0.14em] text-[var(--accent)] sm:leading-[26px]">
        {title}
      </h2>
      <div>{children}</div>
    </motion.section>
  );
}

function Entry({ title, subtitle, description, period, current, last }: {
  title: string; subtitle?: string; description?: string; period: string; current?: boolean; last?: boolean;
}) {
  return (
    <motion.li variants={fade} className="group relative grid grid-cols-[12px_1fr] gap-x-5">
      {/* rail: the dot is centred in a box the height of the title's line, so it sits on the title's optical centre */}
      <div className="relative flex justify-center">
        {!last && <span className="absolute top-[22px] -bottom-[4px] border-l-[1.5px] border-dashed border-[var(--faint)] opacity-50" />}
        <span className="flex h-[26px] items-center">
          <span className="relative h-[12px] w-[12px]">
            {current && <span className="ping absolute inset-0 rounded-full bg-[var(--accent)]" />}
            <span className={`absolute inset-0 rounded-full border-[1.5px] border-[var(--fg)] transition-colors duration-300 ${
              current ? "bg-[var(--accent)]" : "bg-[var(--bg)] group-hover:bg-[var(--pop)]"
            }`} />
          </span>
        </span>
      </div>
      <div className={last ? "" : "pb-5"}>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-x-6 gap-y-0.5 sm:items-start">
          <span className="text-[17px] leading-[26px] font-medium transition-transform duration-300 group-hover:translate-x-0.5">
            {title}
          </span>
          <span className="font-mono text-[13px] sm:leading-[26px] text-[var(--faint)] tabular-nums transition-colors duration-300 group-hover:text-[var(--muted)]">
            {period}
          </span>
        </div>
        {subtitle && <span className="block text-[15.5px] text-[var(--muted)]">{subtitle}</span>}
        {description && <p className="mt-0.5 text-[15px] leading-snug text-[var(--faint)]">{description}</p>}
      </div>
    </motion.li>
  );
}

export default function Home() {
  return (
    // reducedMotion="user": respect the OS "reduce motion" setting (drops the slide, keeps the fade)
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen px-6 sm:px-10 py-16 sm:py-28">
        <motion.div variants={stagger} initial="hidden" animate="show"
          className="mx-auto max-w-[790px] flex flex-col gap-10">

          <motion.header variants={fade} className="flex flex-col gap-4">
            <h1 className="font-serif text-[52px] sm:text-[64px] leading-[0.95] tracking-[-0.015em]">
              <span className="marker">Donghao Zeng</span>
            </h1>
            <nav className="flex flex-wrap items-center gap-3 pt-1">
              {LINKS.map(({ href, label }) => (
                <Chip key={label} href={href} label={label} />
              ))}
            </nav>
          </motion.header>

          <motion.div variants={fade} className="flex flex-col gap-3 text-[17px] leading-[1.65]">
            <p>
              Hey! I&apos;m a computer science student at{" "}
              <a className="u" href="https://www.mcgill.ca" target="_blank" rel="noopener noreferrer">McGill University</a>,
              currently working as an applied AI/ML intern at{" "}
              <a className="u" href="https://www.roche.com" target="_blank" rel="noopener noreferrer">Roche</a>.
              I&apos;m also an AI research engineer intern at{" "}
              <a className="u" href="https://mila.quebec/en" target="_blank" rel="noopener noreferrer">Mila</a>,
              and before that I did full-stack and cloud engineering at a couple of startups.
            </p>
            <p>
              My interests span both software engineering and AI research, from distributed systems
              and performance engineering to LLMs and understanding model internals.
            </p>
          </motion.div>

          <motion.div variants={fade} className="squiggle" />

          <Section title="Experience">
            <motion.ul variants={stagger} className="flex flex-col">
              {EXPERIENCES.map((exp, i) => (
                <Entry key={exp.company} title={exp.company} subtitle={exp.role} description={exp.description} period={exp.period}
                  current={exp.period.endsWith("Present")} last={i === EXPERIENCES.length - 1} />
              ))}
            </motion.ul>
          </Section>

          <Section title="Publications">
            <motion.ul variants={stagger} className="flex flex-col gap-6">
              {PUBLICATIONS.map((pub) => (
                <PublicationEntry key={pub.title} pub={pub} />
              ))}
            </motion.ul>
          </Section>

          <Section title="Education">
            <motion.ul variants={stagger} className="flex flex-col">
              {EDUCATION.map((edu, i) => (
                <Entry key={edu.school} title={edu.school} subtitle={edu.degree} period={edu.period}
                  last={i === EDUCATION.length - 1} />
              ))}
            </motion.ul>
          </Section>

          <Section title="Awards">
            <motion.ul variants={stagger} className="flex flex-col">
              {AWARDS.map((award, i) => (
                <Entry key={award.title} title={award.title} period={award.year}
                  last={i === AWARDS.length - 1} />
              ))}
            </motion.ul>
          </Section>

        </motion.div>
      </main>
    </MotionConfig>
  );
}
