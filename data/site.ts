// Single source of truth for site-wide identity text.
// Every component imports from here. Do not type the name by hand elsewhere.
export const site = {
  name: "Zunaiba Sheikh",
  initials: "ZS",
  heading: "Automation",
  role: "AI Automation Specialist",
  // Short hero line, shown as two parts so each part stays on one line.
  hook: ["Automate the busywork.", "Accelerate growth."],
  // Hero subtitle: who the work is for.
  audience:
    "I build AI chatbots and automations for clinics, salons and small businesses.",
  // Label of the main "contact me" buttons (the header button says "Hire me").
  ctaLabel: "Get a Free Quote",
  email: "zunaibasultana567@gmail.com",
  // TODO: replace 92XXXXXXXXXX with your real WhatsApp number (country code
  // first, digits only, no + or spaces), e.g. https://wa.me/923001234567
  whatsappUrl: "https://wa.me/92XXXXXXXXXX",
  // Web app address of the Google Apps Script that saves contact form messages
  // into the "Portfolio of AI Automation" sheet (see
  // google-apps-script/contact-form.gs). While empty, the form says it is not
  // active yet.
  sheetUrl:
    "https://script.google.com/macros/s/AKfycbzVvG2OltpyElhYl8JcOriERNiPksp0HFubAIL-syi4JDi814-NeuMBVculfd3YsOIP/exec" as string,
  tagline:
    "AI Automation Specialist focused on building intelligent workflows, AI agents, chatbots, and automation solutions, with additional capabilities in AI-powered development and generative AI.",
} as const;

export const firstName = site.name.split(" ")[0];

// Menu links, shared by the header and the footer. Absolute paths so every
// link works from any page (including /projects).
export const navLinks = [
  ["About", "/#about"],
  ["Expertise", "/#expertise"],
  ["Projects", "/projects"],
  ["Skills", "/#skills"],
  ["Tools", "/#tools"],
  ["Contact", "/#contact"],
];

export type SocialId =
  | "github"
  | "linkedin"
  | "fiverr"
  | "upwork"
  | "instagram";

// Profile links shown in the footer. Paste the full address (starting with
// https://) into `url`. An icon stays hidden while its `url` is empty.
export const socials: { id: SocialId; label: string; url: string }[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/zunaibasultana567-stack",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/zunaiba-sheikh",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    url: "https://www.fiverr.com/zunaibasheikh/build-ai-automation-n8n-automation-workflows-and-ai-agents",
  },
  {
    id: "upwork",
    label: "Upwork",
    url: "https://www.upwork.com/freelancers/~0106bb8512de83cc40",
  },
  { id: "instagram", label: "Instagram", url: "" },
];
