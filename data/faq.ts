// FAQ shown on the home page. Edit the answers here; the section updates itself.
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What services do you offer?",
    a: "My main focus is AI automation: n8n workflows, AI agents, chatbots and voice assistants that remove repetitive work. Alongside that I build websites and web apps with Next.js and create AI-generated images and videos.",
  },
  {
    q: "What is AI workflow automation?",
    a: "It means connecting your tools so routine steps run on their own, with AI handling the parts that need understanding, like reading a message, answering a question or summarising data. Less manual work, fewer mistakes, faster replies.",
  },
  {
    q: "Which tools and technologies do you use?",
    a: "n8n for workflows, Claude and Groq for AI, WhatsApp, Google Sheets and Google Calendar for integrations, and Next.js (built with Claude Code) deployed on Vercel for websites.",
  },
  {
    q: "Can you build custom AI chatbots?",
    a: "Yes. I build chatbots for websites and WhatsApp that answer questions from your own data, remember the conversation and can book appointments or hand over to you when needed.",
  },
  {
    q: "Can you integrate different applications and APIs?",
    a: "Yes. I connect apps using webhooks and REST APIs, so data flows between your website, spreadsheets, calendars, messaging apps and other tools without copy and paste.",
  },
  {
    q: "Do you develop custom websites?",
    a: "Yes. I design and build responsive websites and web apps with Next.js, such as business sites, landing pages and dashboards, and can connect them to your automations.",
  },
  {
    q: "How long does an automation project take?",
    a: "It depends on the scope. A simple workflow can take a few days, while larger systems with several integrations take longer. After a short discovery chat I give you a clear estimate.",
  },
  {
    q: "How can I get started with a project?",
    a: "Send me a message through the contact section below, or via Upwork or Fiverr. Tell me what you want to automate or build and I will reply with next steps.",
  },
];
