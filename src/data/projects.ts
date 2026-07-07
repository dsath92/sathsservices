export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  featured?: boolean;
  category: string;
};

export const company = {
  name: "SathsServices",
  tagline: "Freelance AI Software Development for Every Industry",
  intro:
    "SathsServices is a freelance AI software development studio founded by Sathya Davuluri. We design and build custom solutions — web apps, mobile apps, AI chatbots, automation tools, and cloud backends — for clients across every kind of service and industry.",
  mission:
    "Whether you need an AI-powered product from scratch, a full-stack platform, or intelligent automation for your business, we deliver end-to-end software solutions as a freelance development partner.",
  role: "Software Developer",
  focusAreas:
    "AI & LLM Integration · Full-Stack Web · Mobile Apps · Cloud APIs · Automation · RAG Systems",
  email: "dvnssshyam@gmail.com",
  location: "United States",
};

export const projects: Project[] = [
  {
    id: "purohitai",
    name: "PurohitAI",
    tagline: "Your Personal AI Hindu Priest",
    description:
      "Flagship platform with multi-agent AI priest chatbot, daily panchangam, jatakam charts, gocharam analysis, pooja guides, sankalpam generator, shraddha rituals, and financial astrology. Available on web and mobile with Telugu, Hindi, and English support.",
    technologies: [
      "Next.js",
      "React Native (Expo)",
      "Python / FastAPI",
      "Google Cloud Run",
      "Supabase",
      "ChromaDB (RAG)",
      "Google Gemini",
      "PyJHora",
      "Swiss Ephemeris",
      "Remotion",
    ],
    liveUrl: "https://www.purohitai.com",
    featured: true,
    category: "AI & Rituals",
  },
  {
    id: "jyotishai",
    name: "JyotishAI Engine",
    tagline: "Vedic Astrology Computation Backend",
    description:
      "Core astrology engine powering chart calculations, KP system analysis, panchangam logic, sankalpam data, and multi-agent routing. Integrates multiple Vedic libraries into a unified API deployed on Google Cloud.",
    technologies: [
      "Python",
      "FastAPI",
      "PyJHora",
      "Kerykeion",
      "Swiss Ephemeris (pyswisseph)",
      "ChromaDB",
      "Docker",
      "Google Cloud Run",
      "Supabase",
    ],
    category: "Backend Engine",
  },
  {
    id: "ushindurituals",
    name: "US Hindu Rituals",
    tagline: "Priest Services & Panchangam Platform",
    description:
      "Full-featured website for Hindu priest services in the USA — pooja booking, panchangam widget, muhurtham finder, sankalpam generator, vendor directory, and native iOS app via Capacitor/Expo.",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Capacitor",
      "Expo (EAS)",
      "Airtable",
    ],
    liveUrl: "https://www.ushindurituals.com",
    category: "Ritual Services",
  },
  {
    id: "muhurtampro",
    name: "MuhurtamPro",
    tagline: "Auspicious Date Finder SaaS",
    description:
      "Next.js SaaS platform for finding auspicious muhurtam dates — branded customer forms per purohit, purohit dashboard for managing requests, WhatsApp integration, and Stripe subscription billing. Powered by PurohitAI muhurtam calculation logic.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase Auth",
      "Stripe",
      "Tailwind CSS",
      "Resend",
      "Vercel",
    ],
    liveUrl: "https://muhurtampro.com",
    category: "SaaS Platform",
  },
  {
    id: "pixwave",
    name: "PixWave AI",
    tagline: "AI Image & Video Studio",
    description:
      "Creative AI platform for generating images and videos with multiple model providers, credit-based billing, chat history, and studio workflows for greetings, thumbnails, and story content.",
    technologies: [
      "Next.js",
      "Supabase",
      "Stripe",
      "NextAuth",
      "Google Gemini",
      "Fal AI",
      "Replicate",
      "Anthropic Claude",
      "Tailwind CSS",
    ],
    category: "AI Creative Tools",
  },
  {
    id: "mailpulse",
    name: "MailPulse",
    tagline: "AI-Powered Bulk Email Outreach",
    description:
      "Marketing and outreach automation tool for personalized bulk emails. Uses Gemini AI to generate tailored messages per contact with one-click sending — built for campaigns, client outreach, and business communication.",
    technologies: [
      "Python",
      "Flask",
      "Google Gemini",
      "Vercel Serverless",
      "HTML / CSS / JavaScript",
      "Google Apps Script",
    ],
    liveUrl: "https://mailpulse-auto-resume.vercel.app",
    category: "Automation",
  },
  {
    id: "whatsapp-bot",
    name: "WhatsApp AI Bot",
    tagline: "Conversational Menu & RAG Chatbot",
    description:
      "WhatsApp automation bot with interactive service menus and free-text Q&A powered by a RAG multi-agent AI backend — a reference implementation for client-facing messaging solutions.",
    technologies: [
      "Node.js",
      "Baileys (WhatsApp Web)",
      "PurohitAI Backend API",
      "PM2",
      "dotenv",
    ],
    category: "Messaging Automation",
  },
  {
    id: "laptop-os-agent",
    name: "Laptop OS Agent",
    tagline: "Telegram → Laptop Remote Control",
    description:
      "Remote laptop control system via Telegram — send commands from your phone, AI plans tasks on Google Cloud Run (Gemini), and a local worker executes code, manages files, searches project indexes, and returns results back to Telegram. Includes Supabase command queue, edge-function webhook relay, Cursor IDE bridge, and secure user authorization.",
    technologies: [
      "Python",
      "FastAPI",
      "python-telegram-bot",
      "Google Gemini",
      "Google Cloud Run",
      "Supabase",
      "Supabase Edge Functions",
      "Docker",
      "httpx",
    ],
    category: "Remote Automation",
  },
  {
    id: "temple-outreach",
    name: "Outreach Automation Tools",
    tagline: "Contact Database & Email Campaigns",
    description:
      "Custom outreach toolkit for managing contact databases and sending structured bulk email campaigns — built with reusable templates and data processing pipelines.",
    technologies: [
      "HTML / JavaScript",
      "CSV Data Processing",
      "Python",
      "Email Templates",
    ],
    category: "Outreach Tools",
  },
  {
    id: "purohitai-videos",
    name: "PurohitAI Marketing Videos",
    tagline: "Code-Based Social Media Reels",
    description:
      "Programmatically generated Instagram Reels and landing videos for PurohitAI in English, Telugu, and Hindi — including nakshatra story reels and brand trailers.",
    technologies: [
      "Remotion",
      "React",
      "TypeScript",
      "FFmpeg",
      "Node.js",
    ],
    category: "Video Production",
  },
];

export type ToolCategory = {
  name: string;
  tools: string[];
};

/** Main tools & technologies used across SathsServices projects */
export const toolCategories: ToolCategory[] = [
  {
    name: "Frontend & Web",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML / CSS / JavaScript"],
  },
  {
    name: "Backend & APIs",
    tools: ["Python", "FastAPI", "Flask", "Node.js"],
  },
  {
    name: "AI & Machine Learning",
    tools: [
      "Google Gemini",
      "Anthropic Claude",
      "Fal AI",
      "Replicate",
      "ChromaDB (RAG)",
      "Multi-Agent Systems",
    ],
  },
  {
    name: "Database & Auth",
    tools: ["Supabase", "PostgreSQL", "NextAuth", "Airtable"],
  },
  {
    name: "Cloud & DevOps",
    tools: ["Google Cloud Run", "Vercel", "Docker", "PM2"],
  },
  {
    name: "Mobile",
    tools: ["React Native", "Expo (EAS)", "Capacitor"],
  },
  {
    name: "Payments & Email",
    tools: ["Stripe", "Resend", "Google Apps Script"],
  },
  {
    name: "Automation & Messaging",
    tools: [
      "Baileys (WhatsApp Web)",
      "python-telegram-bot",
      "Supabase Edge Functions",
      "CSV Data Processing",
      "Email Templates",
    ],
  },
  {
    name: "Video & Media",
    tools: ["Remotion", "FFmpeg"],
  },
  {
    name: "Specialized Libraries",
    tools: ["PyJHora", "Kerykeion", "Swiss Ephemeris (pyswisseph)"],
  },
];

/** Flat list of all unique tools (derived for quick reference) */
export const allTools = [...new Set(toolCategories.flatMap((c) => c.tools))];
