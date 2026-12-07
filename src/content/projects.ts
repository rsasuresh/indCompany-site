export const projectCategories = ["All", "Web App", "Mobile App", "AI", "SaaS"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  /** Built-in illustration style. To use a real screenshot instead, set `image`. */
  art: "dashboard" | "phone" | "chat" | "chart";
  /** Hue (0-360) used to tint the illustration. */
  hue: number;
  /** Optional path to a screenshot in /public, e.g. "/projects/ledgerline.jpg". */
  image?: string;
};

/**
 * Placeholder projects. Replace with real case studies.
 * The images in /public/projects are illustrative screens made for these placeholders, not real client work.
 * For a real project, put its screenshot (4:3 works best) in /public/projects and point `image` at it.
 */
export const projects: Project[] = [
  {
    slug: "ledgerline",
    title: "Ledgerline",
    category: "SaaS",
    description: "Invoicing and cash-flow platform for small accounting firms, with client portals and automated reminders.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    art: "dashboard",
    hue: 228,
    image: "/projects/ledgerline.webp",
  },
  {
    slug: "pulse-clinic",
    title: "Pulse Clinic",
    category: "Mobile App",
    description: "Appointment booking and video consultation app for a multi-location healthcare group.",
    tech: ["React Native", "Node.js", "WebRTC"],
    art: "phone",
    hue: 262,
    image: "/projects/pulse-clinic.webp",
  },
  {
    slug: "docsight",
    title: "Docsight",
    category: "AI",
    description: "Reads contracts and purchase orders, extracts the key terms and flags anything unusual for review.",
    tech: ["Python", "LLM pipeline", "FastAPI", "AWS"],
    art: "chat",
    hue: 200,
    image: "/projects/docsight.webp",
  },
  {
    slug: "freightboard",
    title: "Freightboard",
    category: "Web App",
    description: "Live shipment tracking and dispatch console used daily by a regional logistics team.",
    tech: ["React", "GraphQL", "Mapbox", "Redis"],
    art: "chart",
    hue: 215,
    image: "/projects/freightboard.webp",
  },
  {
    slug: "tally-pos",
    title: "Tally POS",
    category: "Mobile App",
    description: "Tablet point-of-sale for cafés that keeps taking orders offline and syncs when the connection returns.",
    tech: ["Flutter", "SQLite", "Firebase"],
    art: "phone",
    hue: 286,
    image: "/projects/tally-pos.webp",
  },
  {
    slug: "cohortly",
    title: "Cohortly",
    category: "SaaS",
    description: "Course platform for training providers, covering enrolment, live sessions, assessments and certificates.",
    tech: ["Next.js", "Prisma", "Azure", "Mux"],
    art: "dashboard",
    hue: 246,
    image: "/projects/cohortly.webp",
  },
  {
    slug: "demand-lens",
    title: "Demand Lens",
    category: "AI",
    description: "Sales forecasting model for a retail chain, cutting overstock by predicting store-level demand weekly.",
    tech: ["Python", "PyTorch", "BigQuery", "dbt"],
    art: "chart",
    hue: 270,
    image: "/projects/demand-lens.webp",
  },
  {
    slug: "harbor-desk",
    title: "Harbor Desk",
    category: "Web App",
    description: "Tenant and maintenance portal for a property manager, replacing email threads and spreadsheets.",
    tech: ["Remix", "Tailwind CSS", "Supabase"],
    art: "chat",
    hue: 222,
    image: "/projects/harbor-desk.webp",
  },
];
