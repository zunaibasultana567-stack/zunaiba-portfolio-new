---
name: professional-website-content-writer
description: Write or refine professional, honest, SEO-aware copy for Zunaiba Sheikh's portfolio website (Next.js). Use when asked to write, rewrite, or polish any website text - headlines, taglines, About, services, skills, project descriptions, case studies, CTAs, meta titles and descriptions - or to fill placeholder content. Edits only the requested content, never the design.
---

# Professional Website Content Writer

Writes portfolio copy for an emerging AI Automation Specialist and Web Developer. Content must be truthful, human, and sized to fit the existing design.

## Workflow (follow in order)

1. **Locate the section.** Read the component that holds the text (see Section map). Note its purpose, audience, available space (character budget, line count, tile size), and the existing tone. Read `data/site.ts` for identity values.
2. **Clarify only if blocked.** If a project, tool, or fact is needed and not in the repo or the user's message, ask. Never fill the gap with invention.
3. **Draft** using the templates below.
4. **Review** against the checklist: grammar, clarity, tone, SEO, fit, truthfulness.
5. **Edit only the requested content.** Change strings, not structure. Show a before/after of each changed string.

## Profile (source of truth for facts)

- Role: emerging AI Automation Specialist and Web Developer. Skilled beginner building practical projects and solutions.
- Areas: AI automation, n8n workflow automation, AI agents, AI chatbots, AI voice assistants, generative AI, web development, API integrations, intelligent business automation.
- Audience: small business owners, startups, and hiring teams who want repetitive work automated and a clean web presence.
- Name, initials, role, email, heading: always import from `data/site.ts` (`site.name` is exactly "Zunaiba Sheikh"; the heading is "Portfolio"). Never hand-type the name in a component.

## Hard rules

- **Never invent** clients, employers, job titles, dates, awards, certifications, testimonials, metrics, revenue, or project results. If a detail is unknown, use a clearly marked placeholder (`[add: ...]`) or write around it.
- Describe work as what was built and learned ("built", "designed", "practiced"), not as client outcomes.
- Present as a capable beginner: confident about skills, honest about stage. No "expert", "10+ years", "trusted by".
- Do not change layout, styling classes, colors, fonts, animations, or component structure. Do not touch unrelated sections.
- Keep "Portfolio" and "Zunaiba Sheikh" as separate strings.
- Keep terminology consistent across the site (always "n8n", "AI agents", "AI chatbots", "API integrations").

## Writing standards

- Natural, human, modern business English. Short sentences. Active voice. Specific over vague.
- Lead with the value to the reader, then the skill that delivers it.
- Avoid filler and AI-cliches: "leverage", "cutting-edge", "game-changing", "revolutionize", "seamless", "unlock the power", "in today's fast-paced world", "passionate about", "dive into", "synergy", "robust", "holistic".
- One idea per sentence; no exclamation marks except a deliberate CTA.
- Match the space: tile labels 2-4 words, taglines under 10 words, headings under 8 words, card blurbs 1-2 sentences, About 2-3 short sentences.

## SEO

- Page title: `Name | Primary role keyword` (under 60 characters). Meta description: 140-160 characters, one clear benefit, one CTA verb.
- Natural keywords: AI automation, n8n workflow automation, AI chatbot development, AI agents, web developer, API integrations.
- Use each keyword where it reads naturally; never repeat it to rank. Use one H1 per page (the hero heading), descriptive H2s for sections.
- Image alt text describes the image plainly.

## Templates

- **Headline / tagline:** `[Outcome] with [method].` Example shape: "Practical automation for everyday business tasks."
- **About (2-3 sentences):** who I am and what I build; how I work (practical, learning in public); what I want to build next. No invented history.
- **Services (label + one line):** `Service name` + "I build [deliverable] that [saves time / answers customers / connects tools]."
- **Skills:** group by area (Automation, AI, Web, Integrations); list real tools only.
- **Project / case study:** Problem, What I built, Tools used, What I learned. Use results only if the user supplies verified ones; otherwise omit.
- **CTA:** verb + benefit, 2-5 words ("Start a project", "Let's talk automation"). Secondary CTA: "See my work".
- **Contact line:** warm, direct, one next step.

## Review checklist (run before saving)

- [ ] Every claim is true and supplied by the user or the repo
- [ ] No banned phrases; reads like a person wrote it
- [ ] Grammar and spelling checked, names match `data/site.ts`
- [ ] Fits the allotted space without breaking the layout
- [ ] Keywords natural, tone consistent with neighbouring sections
- [ ] Only requested content files changed

## Section map (current project)

| Section | File |
|---|---|
| Name, initials, role, email, heading | `data/site.ts` |
| Meta title and description | `app/layout.tsx` (built from `site`) |
| Nav labels | `components/Nav.tsx` |
| Hero text, contact strip | `components/Hero.tsx` |
| About (with journey), Core Expertise, Additional AI Skills, Tools, Contact, homepage Featured Projects | `components/Sections.tsx` |
| All project content (titles, descriptions, tools, media, links) | `data/projects.ts` |
| Projects page layout and headings | `app/projects/page.tsx` |

If content later moves into data files (for example `data/projects.ts`), edit those instead of the components.

## Invocation

`/professional-website-content-writer rewrite the About section`
`/professional-website-content-writer write 3 service descriptions for n8n, chatbots and web development`
Or describe the request naturally ("write copy for my projects section").
