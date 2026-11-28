import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import MediaPlayer from "@/components/projects/MediaPlayer";
import ProjectCta from "@/components/projects/ProjectCta";
import { Blob, Deco, Reveal, SectionDecor } from "@/components/ui";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const withDetail = projects.filter((p) => p.detail);

export function generateStaticParams() {
  return withDetail.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = withDetail.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.projectsPageTitle ?? project.title} | ${site.name}`,
    description: project.description,
  };
}

const wrap = "relative mx-auto max-w-6xl px-6";

function H2({ children }: { children: string }) {
  return (
    <>
      <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
        {children}
      </h2>
      <span className="mb-5 mt-3 block h-1 w-16 rounded-full bg-accent" />
    </>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-ink"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((f) => (
        <li key={f} className="flex gap-2">
          <Deco className="text-accent">✓</Deco>
          {f}
        </li>
      ))}
    </ul>
  );
}

type Params = Promise<{ id: string }>;

function DetailFallback() {
  return (
    <main>
      <section className="bg-gradient-to-b from-soft to-mist px-6 pb-12 pt-16 text-body-strong">
        <div className={wrap}>
          <Link
            href="/projects"
            className="text-sm font-medium text-navy hover:text-accent"
          >
            <Deco>←</Deco> Back to all projects
          </Link>
          <p className="mt-6 text-lg">Loading project…</p>
        </div>
      </section>
    </main>
  );
}

// Not async: params is awaited inside Suspense so navigations render the
// header and fallback immediately instead of blocking.
export default function ProjectDetailPage({ params }: { params: Params }) {
  return (
    <>
      <Nav />
      <Suspense fallback={<DetailFallback />}>
        <ProjectDetail params={params} />
      </Suspense>
    </>
  );
}

async function ProjectDetail({ params }: { params: Params }) {
  const { id } = await params;
  const project = withDetail.find((p) => p.id === id);
  if (!project || !project.detail) notFound();
  const d = project.detail;
  const title = project.projectsPageTitle ?? project.title;
  const hasVideo = Boolean(project.video?.src || project.video?.embedUrl);
  const idx = withDetail.findIndex((p) => p.id === id);
  const next = withDetail[(idx + 1) % withDetail.length];

  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-soft to-mist px-6 pb-12 pt-16 text-body-strong">
          <Blob className="-right-24 -top-24 h-96 w-96" />
          <div className={wrap}>
            <Link
              href="/projects"
              className="text-sm font-medium text-navy hover:text-accent"
            >
              <Deco>←</Deco> Back to all projects
            </Link>
            {project.topic && (
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent-hover">
                {project.topic}
              </p>
            )}
            <h1 className="mt-2 font-display text-4xl font-black text-navy sm:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg">{d.overview}</p>
            <div className="mt-6">
              <Pills items={project.tools} />
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="bg-white">
          <div className={`${wrap} py-14`}>
            <Reveal>
              <MediaPlayer
                title={title}
                image={project.image}
                fit={project.imageFit}
                video={project.video}
                aspect="aspect-video"
              />
            </Reveal>
            {d.note && (
              <p className="mt-4 rounded-2xl bg-mist px-5 py-3 text-sm">
                {d.note}
              </p>
            )}
          </div>
        </section>

        {/* Objectives + features */}
        <section className="relative overflow-hidden bg-mist text-body-strong">
          <SectionDecor variant="left" />
          <div className={`${wrap} grid gap-10 py-16 md:grid-cols-2`}>
            <Reveal>
              <H2>Project Objectives</H2>
              <Checks items={d.objectives} />
            </Reveal>
            <Reveal delay={0.1}>
              <H2>Key Features</H2>
              <Checks items={project.features} />
            </Reveal>
          </div>
        </section>

        {/* Workflow */}
        <section className="relative overflow-hidden bg-white">
          <SectionDecor variant="right" />
          <div className={`${wrap} py-16`}>
            <Reveal>
              <H2>Workflow Explanation</H2>
              <p className="max-w-3xl leading-relaxed">{d.workflowSummary}</p>
            </Reveal>

            {d.workflowImage && !(hasVideo && d.workflowImage === project.image) && (
              <Reveal className="mt-8">
                <figure>
                  <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-navy/10 bg-navy">
                    <Image
                      src={d.workflowImage}
                      alt={`Original n8n workflow for ${title}`}
                      fill
                      sizes="(min-width: 1152px) 1100px, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-secondary">
                    Original n8n workflow screenshot.
                  </figcaption>
                </figure>
              </Reveal>
            )}

            <Reveal className="mt-10">
              <h3 className="mb-4 font-display text-xl font-bold text-navy">
                n8n Nodes &amp; Their Purpose
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-navy/10">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-soft text-navy">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Node</th>
                      <th className="px-4 py-3 font-semibold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.nodes.map((n) => (
                      <tr key={n.node} className="border-t border-navy/10">
                        <td className="px-4 py-3 font-medium text-navy">
                          {n.node}
                        </td>
                        <td className="px-4 py-3">{n.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Integrations + business uses */}
        <section className="relative overflow-hidden bg-mist text-body-strong">
          <SectionDecor variant="right" />
          <div className={`${wrap} grid gap-10 py-16 md:grid-cols-2`}>
            <Reveal>
              <H2>Technologies &amp; Integrations</H2>
              <Pills items={d.integrations} />
            </Reveal>
            <Reveal delay={0.1}>
              <H2>Practical Business Applications</H2>
              <Checks items={d.businessUses} />
            </Reveal>
          </div>
        </section>

        <ProjectCta />

        <section className="bg-white">
          <div className={`${wrap} flex flex-wrap gap-4 pb-12`}>
            <Link
              href="/projects"
              className="rounded-full bg-accent-deep px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:scale-105 hover:bg-accent-darkest"
            >
              <Deco>←</Deco> All Projects
            </Link>
            {next && next.id !== project.id && (
              <Link
                href={`/projects/${next.id}`}
                className="rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition duration-200 hover:scale-105 hover:bg-mist"
              >
                Next: {next.projectsPageTitle ?? next.title} <Deco>→</Deco>
              </Link>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
