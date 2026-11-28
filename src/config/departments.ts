import { DepartmentItem } from "@/types/agency";

export const departments: DepartmentItem[] = [
  {
    id: "dept-01",
    number: "01",
    slug: "ai-web-development",
    name: "AI Web Development",
    shortDescription:
      "High-performance websites, custom web apps, portals, and generative AI applications engineered for modern businesses.",
    introduction:
      "We build fast, scalable, and SEO-ready digital platforms using Next.js, TypeScript, and cloud databases, integrating practical AI capabilities where they create measurable user value.",
    iconName: "Globe",
    problemsWeSolve: [
      "Slow, outdated websites that fail to convert visitors into leads",
      "Disconnected manual portals that create friction for clients and staff",
      "Off-the-shelf templates that cannot scale with custom business logic",
    ],
    benefits: [
      "Clean Next.js & TypeScript architecture built for speed and SEO",
      "Mobile-first responsive design with accessible UI",
      "Cloud-hosted backend ready for future AI integrations",
    ],
    useCases: [
      "Corporate and agency websites with automated lead capture",
      "Client portals and internal management dashboards",
      "Custom e-commerce and SaaS web platforms",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    faqs: [
      {
        question: "Can you redesign our existing website without losing SEO?",
        answer: "Yes. We preserve URL structures, implement proper redirects, and optimize Core Web Vitals during migration.",
      },
      {
        question: "Do you build custom portals with admin dashboards?",
        answer: "Yes. We build role-based admin panels backed by Supabase and PostgreSQL.",
      },
    ],
  },
  {
    id: "dept-02",
    number: "02",
    slug: "ai-automation",
    name: "AI Automation",
    shortDescription:
      "Eliminate repetitive manual tasks by connecting your forms, emails, bookings, and business operations into automated workflows.",
    introduction:
      "Our automation systems connect your existing business tools, databases, and communication channels so your team spends less time on copy-paste work and more time on high-value decisions.",
    iconName: "Workflow",
    problemsWeSolve: [
      "Hours lost daily to manual data entry and spreadsheet updates",
      "Delayed lead follow-ups causing lost business opportunities",
      "Disconnected software tools that do not sync data automatically",
    ],
    benefits: [
      "Faster response times for incoming enquiries and bookings",
      "Reduced human error in repetitive operational workflows",
      "Human-in-the-loop checkpoints for critical approvals",
    ],
    useCases: [
      "Automated lead capture, CRM sync, and instant follow-up",
      "Appointment scheduling and reminder pipelines",
      "Document and invoice data extraction workflows",
    ],
    techStack: ["n8n", "Node.js", "Next.js API Routes", "Supabase", "Resend", "Webhooks"],
    faqs: [
      {
        question: "Do we need to replace our current software to automate?",
        answer: "No. We integrate with your existing tools using APIs and webhooks wherever possible.",
      },
    ],
  },
  {
    id: "dept-03",
    number: "03",
    slug: "ai-chatbots-agents",
    name: "AI Chatbots & Agents",
    shortDescription:
      "24/7 intelligent website, WhatsApp, and voice agents grounded in your business knowledge to assist customers and qualify leads.",
    introduction:
      "We design guarded conversational AI agents that answer customer questions accurately, escalate complex queries to your human team, and are being extended to regional languages like Marathi and Hindi (in development).",
    iconName: "Bot",
    problemsWeSolve: [
      "Missed customer enquiries outside business hours",
      "Support teams overwhelmed by repetitive FAQ questions",
      "Language barriers with regional customers on WhatsApp and phone",
    ],
    benefits: [
      "Instant 24/7 response across website and messaging channels",
      "Grounded answers using your own business documents (RAG)",
      "Structured lead qualification before human handoff",
    ],
    useCases: [
      "Website lead-qualification and FAQ assistants",
      "WhatsApp and regional-language customer support bots",
      "Internal knowledge assistants for employees",
    ],
    techStack: ["Gemini API", "OpenAI API", "Claude", "Supabase pgvector", "Node.js", "WhatsApp API"],
    faqs: [
      {
        question: "Will the chatbot give wrong or made-up answers?",
        answer: "We implement strict grounding (RAG) and fallback rules so the bot escalates to a human when unsure.",
      },
    ],
  },
  {
    id: "dept-04",
    number: "04",
    slug: "ai-data-analytics",
    name: "AI Data & Analytics",
    shortDescription:
      "Transform raw spreadsheets, sales records, and documents into interactive dashboards and actionable business intelligence.",
    introduction:
      "We help businesses move from scattered Excel sheets to clean, structured databases and visual KPI dashboards powered by SQL, Power BI, Python, and AI-assisted analytics.",
    iconName: "BarChart3",
    problemsWeSolve: [
      "Business data trapped across disconnected Excel files and tools",
      "Slow manual reporting that delays leadership decisions",
      "Lack of visibility into sales trends, churn, and financial performance",
    ],
    benefits: [
      "Real-time visibility into key business metrics",
      "Cleaner, standardized data pipelines",
      "Faster decision-making with visual executive dashboards",
    ],
    useCases: [
      "Executive Power BI sales and finance dashboards",
      "Customer churn and retention analysis",
      "Automated document OCR and structured data extraction",
    ],
    techStack: ["Power BI", "SQL", "Python", "PostgreSQL", "Excel", "Supabase"],
    faqs: [
      {
        question: "Can you build dashboards from our existing Excel or SQL data?",
        answer: "Yes. We clean, structure, and connect your existing data sources into automated dashboards.",
      },
    ],
  },
  {
    id: "dept-05",
    number: "05",
    slug: "ai-marketing-creative",
    name: "AI Marketing & Creative",
    shortDescription:
      "Accelerate SEO, AI search visibility (GEO/AEO), content workflows, and brand-consistent creative production.",
    introduction:
      "We combine human brand strategy with AI-assisted production systems to help your business stay visible across search engines, AI answer engines, and social channels.",
    iconName: "Sparkles",
    problemsWeSolve: [
      "Inconsistent content publishing due to limited marketing bandwidth",
      "Low visibility in traditional search and modern AI search platforms",
      "High turnaround time for localized campaigns and creative assets",
    ],
    benefits: [
      "Faster campaign and content execution with human quality review",
      "Improved technical SEO and AI search discoverability",
      "Consistent brand messaging across channels and languages",
    ],
    useCases: [
      "Technical SEO and GEO/AEO optimization for service websites",
      "Structured social media and blog content workflows",
      "Multilingual campaign localization",
    ],
    techStack: ["Next.js SEO", "Structured Data", "AI Content Workflows", "Analytics"],
    faqs: [
      {
        question: "Is all content reviewed by humans before publishing?",
        answer: "Yes. Every deliverable follows our AI-Powered, Human-Managed quality standard.",
      },
    ],
  },
  {
    id: "dept-06",
    number: "06",
    slug: "ai-consulting",
    name: "AI Consulting & Business Intelligence",
    shortDescription:
      "Practical AI adoption roadmaps, governance audits, corporate training, and managed AI operations for growing organizations.",
    introduction:
      "We help founders and management teams cut through AI hype, identify practical high-ROI use cases, train staff, and maintain safe, accurate AI systems over time.",
    iconName: "Compass",
    problemsWeSolve: [
      "Uncertainty about where AI actually delivers ROI in the business",
      "Concerns around data privacy, accuracy, and compliance",
      "Teams unsure how to adopt AI tools effectively in daily work",
    ],
    benefits: [
      "Clear, phased implementation roadmap aligned to your budget",
      "Stronger data privacy and quality governance",
      "Ongoing monitoring and transparent monthly performance reviews",
    ],
    useCases: [
      "AI readiness assessments for SMBs and startups",
      "Hands-on corporate AI workshops for teams",
      "Ongoing managed AI operations and accuracy audits",
    ],
    techStack: ["Architecture Audits", "Governance Frameworks", "KPI Reporting"],
    faqs: [
      {
        question: "Is consulting suitable for small and medium businesses?",
        answer: "Yes. We tailor our roadmaps to realistic SMB budgets and immediate operational priorities.",
      },
    ],
  },
  {
    id: "dept-07",
    number: "07",
    slug: "ai-saas-solutions",
    name: "AI SaaS & Advanced Technology Solutions",
    shortDescription:
      "End-to-end engineering for custom AI SaaS products, forecasting systems, security, and ongoing application maintenance.",
    introduction:
      "From MVP architecture to production-grade SaaS platforms, we engineer secure, multi-tenant cloud software designed for reliability, privacy, and long-term growth.",
    iconName: "Layers",
    problemsWeSolve: [
      "Difficulty turning an AI product idea into a reliable, scalable SaaS",
      "Inventory and demand planning based on guesswork instead of data",
      "Unmonitored production apps that break without ongoing maintenance",
    ],
    benefits: [
      "Clean, scalable multi-tenant database and auth architecture",
      "Built-in security, privacy controls, and Row Level Security",
      "Reliable post-launch monitoring and technical support",
    ],
    useCases: [
      "Custom B2B SaaS MVPs and subscription platforms",
      "AI-assisted inventory and demand forecasting tools",
      "Dedicated maintenance and performance monitoring retainers",
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "Cloudflare"],
    faqs: [
      {
        question: "Do you support the product after launch?",
        answer: "Yes. We offer ongoing maintenance, monitoring, and iterative feature development.",
      },
    ],
  },
];

export function getDepartmentBySlug(slug: string): DepartmentItem | undefined {
  return departments.find((dept) => dept.slug === slug);
}