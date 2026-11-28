import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCta from "@/components/projects/ProjectCta";
import {
  Badge,
  Blob,
  Deco,
  Reveal,
  SectionDecor,
  Sparkle,
} from "@/components/ui";
import { byCategory } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Projects | ${site.name}`,
  description: `AI automation projects by ${site.name}: n8n workflows, AI agents, chatbots and voice assistants, plus additional AI content and web work.`,
};

const wrap = "relative mx-auto max-w-6xl px-6";

function Heading({
  children,
  intro,
  badge,
  small = false,
}: {
  children: string;
  intro: string;
  badge?: string;
  small?: boolean;
}) {
  return (
    <Reveal className="mb-8">
      {badge && (
        <div className="mb-4">
          <Badge>{badge}</Badge>
        </div>
      )}
      <h2
        className={`font-display font-extrabold text-navy ${
          small ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl"
        }`}
      >
        {children}
      </h2>
      <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
      <p className="mt-4 max-w-2xl">{intro}</p>
    </Reveal>
  );
}

export default function ProjectsPage() {
  const automation = byCategory("automation");
  const [lead, ...rest] = automation.filter((p) => p.tier !== "additional");
  const additional = automation.filter((p) => p.tier === "additional");
  const content = byCategory("content");
  const web = byCategory("web");

  return (
    <>
      <Nav />
      <main>
        {/* Page header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-soft to-mist px-6 pb-12 pt-16 text-body-strong">
          <Blob className="-right-24 -top-24 h-96 w-96" />
          <Sparkle className="absolute left-10 top-20 h-6 w-6" />
          <div className={wrap}>
            <Link
              href="/"
              className="text-sm font-medium text-navy hover:text-accent"
            >
              <Deco>←</Deco> Back to home
            </Link>
            <h1 className="mt-6 font-display text-5xl font-black text-navy sm:text-7xl">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-lg">
              AI automation is my main focus. These are the workflows, agents
              and assistants I build, followed by my additional AI creative and
              development work.
            </p>
          </div>
        </section>

        {/* 1. AI Automation: dominant */}
        <section id="automation" className="relative overflow-hidden bg-white">
          <SectionDecor variant="right" />
          <div className={`${wrap} py-20`}>
          <Heading badge="Main Focus" intro="Workflows and intelligent assistants built to remove repetitive work.">
            Main AI Automation Projects
          </Heading>
          <div className="space-y-8">
            {lead && <ProjectCard project={lead} variant="feature" onProjectsPage />}
            <div className="grid gap-8 md:grid-cols-2">
              {rest.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  variant="standard"
                  delay={(i % 2) * 0.1}
                  onProjectsPage
                />
              ))}
            </div>
          </div>
          {additional.length > 0 && (
            <div className="mt-16">
              <Heading
                badge="More Automation"
                small
                intro="More workflows covering resume screening, business reporting and website chat assistants."
              >
                Additional AI Automation Projects
              </Heading>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {additional.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    variant="standard"
                    delay={(i % 3) * 0.1}
                    onProjectsPage
                  />
                ))}
              </div>
            </div>
          )}
                  </div>
        </section>

        {/* 2. AI Content Creation: supporting */}
        <section id="content" className="relative overflow-hidden bg-mist text-body-strong">
          <SectionDecor variant="left" />
          <div className={`${wrap} py-20`}>
          <Heading
            badge="Creative Work"
            small
            intro="Concept work in AI image and video generation. These are practice pieces, not commissioned by any brand shown."
          >
            AI Content Creation
          </Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                variant="compact"
                mediaAspect="aspect-square"
                delay={i * 0.1}
              />
            ))}
          </div>
                  </div>
        </section>

        {/* 3. AI-Powered Web Development: supporting */}
        <section id="web" className="relative overflow-hidden bg-white text-body-strong">
          <SectionDecor variant="right" />
          <div className={`${wrap} py-20`}>
          <Heading
            badge="Web Development"
            small
            intro="Websites and web applications built with Claude AI and other AI development tools. An additional capability alongside my automation work."
          >
            AI-Powered Web Development
          </Heading>
          <div className="grid gap-5 md:grid-cols-3">
            {web.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                variant="compact"
                delay={i * 0.1}
              />
            ))}
          </div>
                  </div>
        </section>

        <ProjectCta />
      </main>
    </>
  );
}
