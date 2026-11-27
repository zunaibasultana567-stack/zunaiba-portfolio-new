// Single place to edit all project content.
//
// HOW TO FILL IN A PROJECT
//  - Replace the "[Add ...]" title/description, set `placeholder: false`.
//  - image: path under /public, e.g. "/images/projects/booking-bot.webp"
//  - video: EITHER { src: "/videos/demo.mp4" } OR { embedUrl: "https://www.youtube.com/embed/ID" }
//           (optional `poster` image path). Loom: "https://www.loom.com/embed/ID".
//  - liveUrl / githubUrl: only add when they really exist. Buttons render only if set.
// Never add results, client names or links that are not real.

export type ProjectVideo = {
  src?: string;
  embedUrl?: string;
  poster?: string;
};

export type WorkflowNode = { node: string; purpose: string };

export type ProjectDetail = {
  overview: string;
  objectives: string[];
  workflowSummary: string;
  nodes: WorkflowNode[];
  integrations: string[];
  businessUses: string[];
  /** Original workflow image, used as a technical reference. */
  workflowImage?: string;
  /** Short honest note shown on the page. */
  note?: string;
};

export type Project = {
  id: string;
  category: "automation" | "content" | "web";
  /** Automation projects: "main" ranks first on the Projects page. */
  tier?: "main" | "additional";
  title: string;
  /** Title used on the Projects page and detail page, when different. */
  projectsPageTitle?: string;
  topic?: string;
  description: string;
  /** Short text shown on cards. Full details live on the detail page. */
  cardDescription?: string;
  tools: string[];
  features: string[];
  image?: string;
  /** "contain" for wide screenshots that must not be cropped. */
  imageFit?: "cover" | "contain";
  video?: ProjectVideo;
  detail?: ProjectDetail;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  placeholder?: boolean;
};

export const projects: Project[] = [
  // ---------- AI Automation (primary) ----------
  // Content below is taken from the actual demo videos and banners.
  {
    id: "ai-customer-support",
    category: "automation",
    tier: "main",
    cardDescription:
      "n8n workflow that routes customer order enquiries, drafts AI replies and emails them automatically.",
    detail: {
      overview:
        "An n8n workflow that handles customer order enquiries submitted through a Google Form. It routes each request by query type, drafts an AI reply and sends it by email, and logs issue tickets for the support team.",
      objectives: [
        "Answer order-tracking requests without manual lookups",
        "Acknowledge issue, return and exchange requests immediately",
        "Keep a record of every issue ticket in Google Sheets",
      ],
      workflowSummary:
        "A customer fills in the support form (name, email, query type, message) and the response is recorded in Google Sheets. The workflow starts on the new submission and Route Query Type splits it into two branches. Order Tracking: Fetch Order Details reads the order from the Orders Database sheet, Draft Order Status Email (AI, with a Groq Chat Model) writes the reply and Send Tracking Email sends it through Gmail. Issue / Return / Exchange: Log Ticket in Issue Sheet appends a row, Draft Issue Acknowledgement (AI, with a second Groq Chat Model) writes the reply and Send Issue Confirmation Email sends it through Gmail.",
      nodes: [
        { node: "New Form Submission", purpose: "Starts the workflow when a new support form response is recorded." },
        { node: "Route Query Type", purpose: "Routes the request to the order-tracking or issue branch." },
        { node: "Fetch Order Details (Google Sheets, read)", purpose: "Looks up the customer order in the Orders Database sheet." },
        { node: "Draft Order Status Email (AI)", purpose: "Writes the order status reply." },
        { node: "Groq Chat Model", purpose: "Language model behind the order status email." },
        { node: "Send Tracking Email (Gmail, send message)", purpose: "Emails the order status to the customer." },
        { node: "Log Ticket in Issue Sheet (Google Sheets, append)", purpose: "Records the issue, return or exchange request." },
        { node: "Draft Issue Acknowledgement (AI)", purpose: "Writes the acknowledgement for the issue." },
        { node: "Groq Chat Model1", purpose: "Language model behind the acknowledgement." },
        { node: "Send Issue Confirmation Email (Gmail, send message)", purpose: "Emails the confirmation to the customer." },
      ],
      integrations: ["Google Forms", "Google Sheets", "Groq", "Gmail", "n8n"],
      businessUses: [
        "Faster first responses for online stores and service businesses",
        "Less manual replying to routine order questions",
        "A clean ticket log the support team can work from",
      ],
    },
    title: "AI Customer Support Automation",
    topic: "Customer Support",
    description:
      "n8n workflow that routes customer order enquiries, drafts AI replies, emails them and logs issues for the team.",
    tools: ["n8n", "Google Forms", "Google Sheets", "Gmail", "Groq"],
    features: [
      "Routes order-tracking and issue, return or exchange requests",
      "Fetches order details from Google Sheets",
      "AI-drafted status and acknowledgement emails",
      "Replies sent automatically through Gmail",
      "Issue tickets logged in a Google Sheet",
    ],
    image: "/images/projects/ai-customer-support.webp",
    video: {
      src: "/videos/ai-customer-support.mp4",
      poster: "/images/projects/ai-customer-support.webp",
    },
    featured: true,
  },

  {
    id: "whatsapp-dental-chatbot",
    category: "automation",
    tier: "main",
    cardDescription:
      "WhatsApp assistant that answers clinic questions and books appointments with an n8n AI Agent.",
    title: "AI WhatsApp Dental Clinic Chatbot",
    topic: "AI WhatsApp Chatbot",
    description:
      "WhatsApp assistant for a dental clinic: an n8n AI Agent answers service and price questions and books appointments into Google Calendar and Google Sheets.",
    tools: ["n8n", "WhatsApp", "AI Agent", "Groq", "Simple Memory", "Google Sheets", "Google Calendar"],
    features: [
      "Answers service, price and FAQ questions from Google Sheets",
      "Collects name, email, treatment, date and time in chat",
      "Creates the appointment in Google Calendar",
      "Logs each booking in an Appointments sheet with status",
      "Replies in the same WhatsApp conversation",
    ],
    image: "/images/projects/whatsapp-dental-chatbot-clean.webp",
    video: {
      src: "/videos/whatsapp-dental-chatbot.mp4",
      poster: "/images/projects/whatsapp-dental-chatbot-clean.webp",
    },
    detail: {
      overview:
        "An AI-powered WhatsApp receptionist for a dental clinic, built in n8n. Patients message the clinic number, ask about treatments and prices, and book an appointment without any staff involvement.",
      objectives: [
        "Give patients instant answers on WhatsApp",
        "Automate appointment booking end to end",
        "Keep services, prices and FAQs in editable Google Sheets",
      ],
      workflowSummary:
        "A WhatsApp Trigger receives the message and a filter lets only incoming text messages through. The AI Agent, powered by a Groq chat model with Simple Memory, reads treatment and FAQ data from Google Sheets and calls an appointment-booking workflow as a tool. In the demo video the booking creates a Google Calendar event and a row in the Appointments sheet, then the reply is sent back through the WhatsApp Send message node.",
      nodes: [
        { node: "WhatsApp Trigger", purpose: "Starts the workflow when a patient sends a message." },
        { node: "Only incoming text messages", purpose: "Filters so only incoming text messages reach the agent." },
        { node: "AI Agent", purpose: "Central node that understands the request and decides which tool to use." },
        { node: "Groq Chat Model", purpose: "The language model behind the AI Agent." },
        { node: "Simple Memory", purpose: "Keeps conversation context so the chat feels continuous." },
        { node: "Get Treatment (Google Sheets, read)", purpose: "Tool that reads treatments and prices." },
        { node: "Clinic FAQs (Google Sheets, read)", purpose: "Tool that reads frequently asked questions." },
        { node: "Appointment booking workflow tool", purpose: "Tool that calls the appointment-booking workflow." },
        { node: "Send message (WhatsApp)", purpose: "Sends the AI reply back to the patient." },
      ],
      integrations: ["WhatsApp", "Groq", "Google Sheets", "Google Calendar", "n8n"],
      businessUses: [
        "24/7 first-line reception for clinics and similar appointment-based businesses",
        "Fewer missed enquiries outside working hours",
        "Less manual booking and data entry for staff",
      ],
      workflowImage: "/images/projects/whatsapp-dental-chatbot-clean.webp",
    },
    featured: true,
  },

  {
    id: "ai-voice-agent",
    category: "automation",
    tier: "main",
    cardDescription:
      "Voice receptionist demo that collects caller details and books appointments in Google Calendar.",
    detail: {
      overview:
        "A voice receptionist demo that talks to the caller, collects their details and books the appointment. The booking is checked against Google Calendar and saved to Google Sheets.",
      objectives: [
        "Handle appointment calls without staff",
        "Avoid double-booking by checking the calendar first",
        "Save every lead and booking to a sheet",
      ],
      workflowSummary:
        "During the call the assistant collects the caller's name, phone number, email, topic and preferred date and time, shown in a live transcript. The booking workflow, AI Receptionist - Appointment Booking, has two webhook-driven paths. Check: Incoming Check Webhook triggers Check Existing Appointments in Google Calendar, a condition node decides, and Send Slot Available Response or Send Slot Booked replies. Book: Incoming Booking Webhook triggers Create Calendar Event, Save Appointment to Google Sheets and Send Booking Confirmation Response. The demo ends with a Booked row in the AI Receptionist Leads sheet.",
      nodes: [
        { node: "Incoming Check Webhook", purpose: "Receives the availability check request from the voice assistant." },
        { node: "Check Existing Appointments (Google Calendar)", purpose: "Looks up existing events for the requested time." },
        { node: "If condition", purpose: "Decides whether the requested slot is free." },
        { node: "Send Slot Available Response", purpose: "Replies that the slot is available." },
        { node: "Send Slot Booked", purpose: "Replies that the slot is already taken." },
        { node: "Incoming Booking Webhook", purpose: "Receives the confirmed booking details." },
        { node: "Create Calendar Event (Google Calendar)", purpose: "Creates the appointment in the calendar." },
        { node: "Save Appointment to Google Sheets (append)", purpose: "Adds the booking to the leads sheet." },
        { node: "Send Booking Confirmation Response", purpose: "Returns the confirmation to the caller." },
      ],
      integrations: ["Webhooks", "Google Calendar", "Google Sheets", "n8n"],
      businessUses: [
        "A receptionist for clinics, salons and agencies that take bookings by phone",
        "Calls answered outside working hours",
        "Appointments and leads captured automatically",
      ],
    },
    title: "AI Voice Receptionist",
    topic: "Voice Agent: Appointment Booking",
    description:
      "Voice receptionist demo that collects caller details, checks Google Calendar and books the appointment.",
    tools: ["n8n", "Google Calendar", "Google Sheets", "Webhooks"],
    features: [
      "Spoken conversation with a live transcript",
      "Collects name, phone, email and preferred date",
      "Checks existing appointments in Google Calendar",
      "Creates the calendar event and saves it to Google Sheets",
      "Returns a booking confirmation to the caller",
    ],
    image: "/images/projects/ai-voice-agent.webp",
    video: {
      src: "/videos/ai-voice-agent.mp4",
      poster: "/images/projects/ai-voice-agent.webp",
    },
    featured: true,
  },

  {
    id: "ai-resume-job-matcher",
    category: "automation",
    tier: "additional",
    cardDescription:
      "Reads a PDF resume with AI, matches live jobs from three boards and emails the shortlist.",
    title: "AI Resume Analyzer & Job Matcher",
    topic: "AI Resume Analysis",
    description:
      "n8n workflow that reads an uploaded PDF resume with AI, pulls live jobs from three job boards, ranks matches, logs them to Google Sheets and emails the results.",
    tools: ["n8n", "Groq", "Remotive", "ArbeitNow", "RemoteOK", "Google Sheets", "Gmail"],
    features: [
      "Resume submitted through a form as a PDF",
      "AI analysis of the resume through the Groq API",
      "Fetches jobs from Remotive, ArbeitNow and RemoteOK",
      "Second AI step to evaluate job matches",
      "Matches saved to Google Sheets, filtered and emailed via Gmail",
    ],
    image: "/images/projects/workflow-resume-job-matcher.png",
    imageFit: "contain",
    detail: {
      overview:
        "An n8n workflow that turns a submitted resume into a shortlist of relevant job openings. It combines AI resume analysis with live job listings and delivers the best matches by email.",
      objectives: [
        "Analyze a resume automatically from an uploaded PDF",
        "Match the candidate against live remote job listings",
        "Deliver a filtered shortlist without manual searching",
      ],
      workflowSummary:
        "An On form submission trigger receives the resume. Extract From File reads the PDF and an HTTP Request sends the content to the Groq API. A Code node prepares the output, then three HTTP Requests fetch jobs in parallel and a Merge node combines them (306 items in the shown run). Code nodes process the combined list, a second Groq request evaluates it, results are written to Google Sheets with Append or update row, a Filter keeps the qualifying matches and Gmail sends the message.",
      nodes: [
        { node: "On form submission", purpose: "Trigger: receives the candidate resume." },
        { node: "Extract From File", purpose: "Extracts the text from the PDF resume." },
        { node: "HTTP Request (POST api.groq.com)", purpose: "Sends resume content to Groq for AI analysis." },
        { node: "Code in JavaScript", purpose: "Processes the AI output before job searching." },
        { node: "Get Job Remotive / Get Job Remotive1 / Get Job Remotive2", purpose: "HTTP requests to the Remotive, ArbeitNow and RemoteOK job sources." },
        { node: "Merge (append)", purpose: "Combines the three job lists into one." },
        { node: "Code in JavaScript1 / JavaScript2", purpose: "Processing steps that reduce the merged job list." },
        { node: "HTTP Request1 (POST Groq)", purpose: "Second AI call to evaluate the jobs." },
        { node: "Code in JavaScript3", purpose: "Prepares the evaluated results for saving." },
        { node: "Append or update row in sheet", purpose: "Google Sheets node that saves the results." },
        { node: "Filter", purpose: "Keeps only the items that pass the condition." },
        { node: "Code in JavaScript4", purpose: "Formats the final message." },
        { node: "Send a message (Gmail)", purpose: "Emails the final result." },
      ],
      integrations: ["Groq API", "Remotive", "ArbeitNow", "RemoteOK", "Google Sheets", "Gmail", "n8n"],
      businessUses: [
        "Recruiters and agencies screening candidates faster",
        "Job seekers getting a tailored list of openings",
        "Career platforms automating resume-to-job matching",
      ],
      workflowImage: "/images/projects/workflow-resume-job-matcher.png",
      note: "The image shown is the original n8n workflow.",
    },
  },

  {
    id: "ai-boutique-assistant",
    category: "automation",
    tier: "additional",
    cardDescription:
      "Reads four Google Sheets, writes an AI daily brief and sends it to the owner on WhatsApp.",
    title: "AI Boutique Business Operations Assistant",
    topic: "Business Analytics & Automation",
    description:
      "Scheduled n8n workflow that reads Sales, Expenses, Payments and Inventory sheets, calculates metrics, writes an AI daily brief and sends it on WhatsApp.",
    tools: ["n8n", "Google Sheets", "Groq", "Green API", "WhatsApp"],
    features: [
      "Runs automatically on a schedule",
      "Reads Sales, Expense, Payment and Inventory sheets",
      "Calculates business metrics in a Code node",
      "AI-written daily business brief",
      "Brief delivered through a WhatsApp message",
    ],
    image: "/images/projects/workflow-boutique-assistant.png",
    imageFit: "contain",
    detail: {
      overview:
        "An n8n workflow that gives a boutique owner a daily business summary on WhatsApp. It pulls figures from several Google Sheets, calculates metrics and has AI turn them into a short brief.",
      objectives: [
        "Combine sales, expense, payment and inventory data automatically",
        "Highlight what matters in a short AI-written brief",
        "Deliver it to the owner on WhatsApp without opening spreadsheets",
      ],
      workflowSummary:
        "A Schedule Trigger starts the run and fans out to four Google Sheets read nodes. Merge All Sheets Data combines them, Calculate Business Metrics (Code) computes the figures and the Generate Daily Brief (AI) node, using a Groq Chat Model, writes the summary. Send WhatsApp Brief posts it through an HTTP request to a Green API endpoint.",
      nodes: [
        { node: "Schedule Trigger", purpose: "Starts the workflow automatically on a schedule." },
        { node: "Get Sales Data (Google Sheets, read)", purpose: "Reads the Sales sheet." },
        { node: "Get Expense Data (Google Sheets, read)", purpose: "Reads the Expenses sheet." },
        { node: "Get Payment Data (Google Sheets, read)", purpose: "Reads the Payments sheet." },
        { node: "Get Inventory Data (Google Sheets, read)", purpose: "Reads the Inventory sheet." },
        { node: "Merge All Sheets Data (append)", purpose: "Combines the four data sources." },
        { node: "Calculate Business Metrics (Code)", purpose: "Calculates the business figures used in the brief." },
        { node: "Generate Daily Brief (AI)", purpose: "Turns the metrics into a readable daily brief." },
        { node: "Groq Chat Model", purpose: "The language model behind the brief." },
        { node: "Send WhatsApp Brief (HTTP Request, POST)", purpose: "Sends the brief via a Green API endpoint." },
      ],
      integrations: ["Google Sheets", "Groq", "Green API", "WhatsApp", "n8n"],
      businessUses: [
        "Daily visibility into sales, spending and stock for small retail businesses",
        "Less manual spreadsheet checking for owners",
        "Business updates delivered where the owner already works: WhatsApp",
      ],
      workflowImage: "/images/projects/workflow-boutique-assistant.png",
      note: "The image shown is the original n8n workflow.",
    },
  },

  {
    id: "ai-chatbot",
    category: "automation",
    tier: "additional",
    cardDescription:
      "Travel website chatbot built on an n8n AI Agent that answers destination and pricing questions.",
    detail: {
      overview:
        "A chatbot for a travel website (VoyageVista) built on an n8n AI Agent. Visitors ask about destinations and prices in a chat widget and get answers grounded in the travel data the agent looks up.",
      objectives: [
        "Answer visitor questions on the website around the clock",
        "Give destination and pricing answers from stored travel data",
        "Keep the conversation context across messages",
      ],
      workflowSummary:
        "The website chat widget sends each message to the When chat message received trigger. The AI Agent, powered by a Groq Chat Model with Simple Memory, uses two Get row(s) in Data table tools to look up the VoyageVista packages and travel data, then replies in the chat. The demo shows a visitor asking for the price of a Japan destination and receiving the package pricing.",
      nodes: [
        { node: "When chat message received", purpose: "Chat trigger that receives messages from the website chat widget." },
        { node: "AI Agent", purpose: "Understands the question and decides which data to look up." },
        { node: "Groq Chat Model", purpose: "Language model behind the agent." },
        { node: "Simple Memory", purpose: "Remembers recent messages in the conversation." },
        { node: "Get row(s) in Data table (packages)", purpose: "Tool that reads the VoyageVista packages data table." },
        { node: "Get row(s) in Data table (travel data)", purpose: "Tool that looks up travel data by country or destination." },
      ],
      integrations: ["n8n Chat Trigger", "AI Agent", "Groq", "Simple Memory", "n8n Data table"],
      businessUses: [
        "Instant answers for travel and tour agencies",
        "Fewer repetitive enquiries for the sales team",
        "Pricing and destination data kept in one editable table",
      ],
    },
    title: "AI Travel Assistant Chatbot",
    topic: "Website Chatbot",
    description:
      "Travel website chatbot built on an n8n AI Agent that answers destination and pricing questions in conversation.",
    tools: ["n8n", "AI Agent", "Groq", "Simple Memory", "n8n Data table"],
    features: [
      "Chat widget embedded on a travel website",
      "AI Agent answers destination and pricing questions",
      "Remembers the conversation with Simple Memory",
      "Looks up travel data from an n8n data table",
    ],
    image: "/images/projects/ai-chatbot-clean.webp",
    video: {
      src: "/videos/ai-chatbot.mp4",
      poster: "/images/projects/ai-chatbot-clean.webp",
    },
  },

  // ---------- AI Content Creation ----------
  {
    id: "content-image-1",
    category: "content",
    title: "Vitamin C Serum Product Ad",
    topic: "AI Image Generation · Concept",
    description:
      "A premium, studio-style product ad created with AI, with glowing citrus and a dramatic reflective stage.",
    tools: [],
    features: [],
    image: "/images/content/vitamin-c-serum-ad.webp",
    imageFit: "cover",
  },
  {
    id: "content-video-1",
    category: "content",
    title: "Skincare Product Video",
    topic: "AI Video Generation · Concept",
    description:
      "A clean, cinematic product video made with AI, with soft light and fresh natural ingredients.",
    tools: [],
    features: [],
    image: "/images/content/content-video-1-poster.webp",
    video: {
      src: "/videos/content-video-1.mp4",
      poster: "/images/content/content-video-1-poster.webp",
    },
  },
  {
    id: "content-video-2",
    category: "content",
    title: "Billboard Ad Concept",
    topic: "AI Video Generation · Concept",
    description:
      "An AI-generated outdoor ad concept, shot for vertical, short-form social platforms.",
    tools: [],
    features: [],
    image: "/images/content/content-video-2-poster.webp",
    video: {
      src: "/videos/content-video-2.mp4",
      poster: "/images/content/content-video-2-poster.webp",
    },
  },
  {
    id: "content-video-3",
    category: "content",
    title: "Serum Product Reveal",
    topic: "AI Video Generation · Concept",
    description:
      "A moody, light-and-shadow product reveal made with AI for vertical social content.",
    tools: [],
    features: [],
    image: "/images/content/content-video-3-poster.webp",
    video: {
      src: "/videos/content-video-3.mp4",
      poster: "/images/content/content-video-3-poster.webp",
    },
  },

  // ---------- AI-Powered Web Development ----------
  {
    id: "web-voyagevista",
    category: "web",
    title: "VoyageVista Travel Website",
    topic: "Travel Website",
    description:
      "A responsive travel website with destinations, holiday packages and hotels, plus a search bar to find your next trip.",
    tools: [],
    features: [],
    image: "/images/web/voyagevista-travel.webp",
    imageFit: "cover",
    liveUrl: "https://voyage-vista-delta.vercel.app/",
  },
  {
    id: "web-brew-and-co",
    category: "web",
    title: "Brew & Co. Coffee Shop Website",
    topic: "Business Website",
    description:
      "A warm, modern website for a London coffee shop, with a menu, an about page and a table reservation button.",
    tools: [],
    features: [],
    image: "/images/web/brew-and-co-coffee-clean.webp",
    imageFit: "cover",
    liveUrl: "https://brew-and-co-gnhu.vercel.app/",
  },
  {
    id: "web-fintrack",
    category: "web",
    title: "FinTrack Personal Finance App",
    topic: "Web Application",
    description:
      "A personal finance tracker for monthly income, budgets and expenses, with a clear spending overview.",
    tools: [],
    features: [],
    image: "/images/web/fintrack-finance-clean.webp",
    imageFit: "cover",
    liveUrl: "https://financial-tracker-app-six.vercel.app/",
  },
];

export const byCategory = (category: Project["category"]) =>
  projects.filter((p) => p.category === category);

export const featuredProjects = () =>
  projects.filter((p) => p.category === "automation" && p.featured).slice(0, 3);
