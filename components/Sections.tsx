import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { featuredProjects } from "@/data/projects";
import { firstName, site } from "@/data/site";
import ContactForm from "./ContactForm";
import ProjectCard from "./projects/ProjectCard";
import { Blob, Card, Reveal, SectionDecor, SectionTitle, Sparkle } from "./ui";

const wrap = "relative mx-auto max-w-6xl px-6 py-20";

// Full-width colour band; the inner div keeps the original centred wrapper.
function Band({
  id,
  tone,
  decor,
  children,
}: {
  id: string;
  tone: "white" | "mist";
  decor?: "left" | "right";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${
        tone === "mist" ? "bg-mist text-body-strong" : "bg-white"
      }`}
    >
      {decor && <SectionDecor variant={decor} />}
      <div className={wrap}>{children}</div>
    </section>
  );
}

/* ---------- About + Automation Journey ---------- */

const journey = [
  [
    "Learning the foundations",
    "Workflow logic, triggers, APIs and data handling, mostly through n8n.",
  ],
  [
    "Building practical projects",
    "Chatbots, AI agents and integrations built as hands-on demonstrations.",
  ],
  [
    "Extending with AI tools",
    "Using Claude and other AI tools to build faster and cover web and creative work.",
  ],
];

export function About() {
  return (
    <Band id="about" tone="white" decor="right">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_380px]">
        <div>
          <SectionTitle badge="About">About Me</SectionTitle>
          <Reveal>
            <p className="text-lg leading-relaxed">
              Hi, I&apos;m {firstName}, an {site.role} focused on building
              intelligent workflows, AI agents, chatbots and automation
              solutions, with additional skills in AI-powered development and
              generative AI.
            </p>
            <p className="mt-4 leading-relaxed">
              I like turning repetitive business tasks into reliable workflows
              that save time and answer customers faster. I&apos;m early in my
              career and learn by building, so my focus is practical automation
              that solves a real problem.
            </p>
            <p className="font-script mt-6 text-4xl text-accent">
              Let&apos;s create something amazing!
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          {/* free-standing cut-out illustration: no frame around it */}
          <Image
            src="/images/about-workspace.webp"
            alt="3D illustration of a laptop showing an AI automation workflow, with chat bubbles and a friendly robot"
            width={960}
            height={1274}
            sizes="(min-width: 768px) 380px, 80vw"
            className="mx-auto h-auto w-full max-w-[380px] drop-shadow-[0_18px_22px_rgba(23,37,84,0.22)]"
          />
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <h3 className="font-display text-2xl font-extrabold text-navy">
          My Automation Journey
        </h3>
      </Reveal>
      {/* vertical timeline on phones, three columns on wider screens */}
      <ol className="relative ml-3 mt-6 space-y-8 border-l-2 border-accent/40 pl-8 md:ml-0 md:grid md:grid-cols-3 md:gap-8 md:space-y-0 md:border-l-0 md:border-t-2 md:pl-0">
        {journey.map(([title, desc], i) => (
          <li key={title} className="relative">
            <Reveal delay={i * 0.12} className="md:pt-7">
              <span className="dot-pulse absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-accent ring-4 ring-background md:-top-[9px] md:left-0" />
              <h4 className="font-display text-lg font-semibold text-navy">
                {title}
              </h4>
              <p className="mt-1">{desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/* ---------- Core Expertise ---------- */

const expertise = [
  ["Workflow Automation", "Custom n8n workflows that connect your tools, so routine steps run on their own."],
  ["AI Agents", "Agents that read, decide and act on everyday tasks."],
  ["Chatbots & Customer Support", "Chatbots that answer common questions around the clock and give faster first replies."],
  ["AI Voice Assistants", "Voice assistants that handle simple calls and booking requests."],
  ["API Integrations", "Apps and data sources connected into one smooth flow."],
  ["Workflow Optimization", "A review of your current process to remove manual steps and save time."],
];

export function Expertise() {
  return (
    <Band id="expertise" tone="mist" decor="left">
      <SectionTitle badge="What I Do">Core Expertise</SectionTitle>
      <Reveal className="-mt-4 mb-10 max-w-2xl">
        <p>
          AI automation is my main focus. I help businesses replace repetitive
          manual work with intelligent, dependable workflows.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map(([title, blurb], i) => (
          <Reveal key={title} delay={(i % 3) * 0.06}>
            <Card className="h-full !rounded-[20px]">
              <h3 className="font-display text-lg font-semibold leading-snug text-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{blurb}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}

/* ---------- Featured Projects ---------- */

export function Projects() {
  return (
    <Band id="projects" tone="white" decor="right">
      <SectionTitle badge="Portfolio">Featured Projects</SectionTitle>
      <Reveal className="-mt-4 mb-10 max-w-2xl">
        <p>
          Practical AI automation projects and demonstrations, each built to
          solve a clear problem.
        </p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {featuredProjects().map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            variant="showcase"
            delay={i * 0.1}
          />
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <Link
          href="/projects"
          className="inline-block rounded-full bg-accent-deep px-8 py-4 font-semibold text-white transition duration-200 hover:scale-105 hover:bg-accent-darkest"
        >
          Explore All Projects →
        </Link>
      </Reveal>
    </Band>
  );
}

/* ---------- Additional AI Skills (supporting, quieter styling) ---------- */

const aiSkills = [
  [
    "AI-Powered Development",
    ["Websites built with Claude AI", "Web applications", "Landing pages"],
  ],
  [
    "Generative AI & Creative Solutions",
    ["AI images", "AI videos", "Social media visuals"],
  ],
  [
    "Claude AI & AI Tools",
    ["Claude AI", "Claude Code", "Claude Cowork", "AI tool integration"],
  ],
] as const;

export function AiSkills() {
  return (
    <Band id="ai-skills" tone="mist" decor="left">
      <SectionTitle badge="Extra Skills">Additional AI Skills</SectionTitle>
      <Reveal className="-mt-4 mb-10 max-w-2xl">
        <p>
          Extended AI capabilities that support my automation work, from
          building websites with Claude to creating AI-generated visuals.
        </p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {aiSkills.map(([title, items], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="glass-card h-full rounded-2xl p-5">
              <h3 className="font-display text-base font-semibold text-navy">
                {title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}

/* ---------- Tools & Technologies ---------- */

const tools = [
  { name: "n8n", logo: "n8n" },
  { name: "Claude", logo: "claude" },
  { name: "Claude Code", logo: "claude-code" },
  { name: "Next.js", logo: "nextdotjs" },
  { name: "Groq", logo: "groq" },
  { name: "Vercel", logo: "vercel" },
  { name: "WhatsApp", logo: "whatsapp" },
  { name: "Google Sheets", logo: "googlesheets" },
  { name: "Google Calendar", logo: "googlecalendar" },
];

type StepIcon = "chat" | "plan" | "code" | "test" | "send";

const steps: { title: string; sub: string; icon: StepIcon }[] = [
  { title: "Discuss", sub: "You explain the task that takes your time", icon: "chat" },
  { title: "Plan", sub: "We agree on the steps and tools", icon: "plan" },
  { title: "Build", sub: "I create the workflow or chatbot", icon: "code" },
  { title: "Test", sub: "We check it with sample data", icon: "test" },
  { title: "Deliver", sub: "I hand it over and explain how it works", icon: "send" },
];

const stepPaths: Record<StepIcon, string> = {
  chat: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5zM9 10h.01M12 10h.01M15 10h.01",
  plan: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  test: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.7 2.7L16 9.8",
  send: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
};

function StepGlyph({ name }: { name: StepIcon }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d={stepPaths[name]} />
    </svg>
  );
}

export function Tools() {
  return (
    <section id="tools" className="relative overflow-hidden bg-white">
      {/* ambient light, kept behind the content */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-soft/70 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className={wrap}>
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          {/* left: toolkit */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-hover">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                My Toolkit
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold text-navy sm:text-5xl">
                Tools &amp; Technologies
              </h2>
              <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
              <p className="mt-5 max-w-md text-body">
                Modern tools and technologies I use to build smart solutions and
                automate workflows.
              </p>
            </Reveal>

            <div id="tool-grid" className="tool-grid mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {tools.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.06}>
                  <div className="tool-card flex h-28 flex-col items-center justify-center gap-3 text-center sm:h-32">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/logos/${t.logo}.svg`}
                      alt={`${t.name} logo`}
                      className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                      loading="lazy"
                    />
                    <span className="font-display text-xs font-semibold text-navy sm:text-sm">
                      {t.name}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* right: how I work */}
          <Reveal delay={0.1} className="lg:mt-48">
            <div className="expertise-panel relative overflow-hidden rounded-[28px] border border-accent/30 bg-navy p-5 sm:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
              />
              <h3 className="relative mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-soft/80">
                How I Work
              </h3>
              <ol className="relative space-y-3">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <Reveal delay={0.1 + i * 0.07}>
                      <div className="expertise-item flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/25 text-soft">
                          <StepGlyph name={s.icon} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-bold uppercase tracking-wide text-white">
                            <span className="mr-2 text-soft/70">0{i + 1}.</span>
                            {s.title}
                          </p>
                          <p className="mt-0.5 text-xs text-soft/80">{s.sub}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-mist text-body-strong">
      <SectionDecor variant="left" />
      <Blob className="-bottom-24 -right-16 h-80 w-80" />
      <Sparkle className="absolute left-1/4 top-12 h-5 w-5" />
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* left: invitation */}
          <Reveal className="text-center lg:text-left">
            <h2 className="font-display text-5xl font-extrabold leading-tight text-navy sm:text-7xl">
              Let&apos;s Work
              <br />
              <span className="text-accent">Together!</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl lg:mx-0">
              Have a repetitive process, a support inbox or a set of tools that
              don&apos;t talk to each other? Tell me about it and let&apos;s
              automate it.
            </p>
          </Reveal>

          {/* right: form box */}
          <Reveal delay={0.15} className="mx-auto w-full max-w-xl lg:max-w-none">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
