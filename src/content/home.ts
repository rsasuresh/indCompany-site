import {
  ChartLineUp,
  Clock,
  Handshake,
  Lifebuoy,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

/**
 * Client names shown in the "Our clients" strip.
 * With six or more names the strip scrolls; with fewer it shows them in a still row.
 */
export const clients = ["Freightboard", "Ledgerline", "Pulse Clinic"];

export const reasons: { title: string; body: string; icon: Icon }[] = [
  {
    title: "Innovative Technology",
    body: "We work with current, well-supported tools and adopt new ones only when they make your product better.",
    icon: Sparkle,
  },
  {
    title: "Experienced Development Team",
    body: "Engineers and designers who have shipped products before, and who you speak to directly.",
    icon: UsersThree,
  },
  {
    title: "Scalable Solutions",
    body: "Architecture planned for your tenth customer and your ten-thousandth, so growth never means a rewrite.",
    icon: ChartLineUp,
  },
  {
    title: "Client-Focused Approach",
    body: "Weekly demos, a shared board and plain-language updates. You always know what is being built and why.",
    icon: Handshake,
  },
  {
    title: "On-Time Delivery",
    body: "Work is planned in short, fixed cycles with a clear scope, so dates are commitments rather than guesses.",
    icon: Clock,
  },
  {
    title: "Reliable Support",
    body: "After launch we monitor, patch and improve your product, with agreed response times in writing.",
    icon: Lifebuoy,
  },
];

export const processSteps = [
  {
    title: "Discovery & Planning",
    body: "We learn your goals, users and constraints, then agree scope, timeline and budget.",
  },
  {
    title: "UI/UX Design",
    body: "Flows, wireframes and a clickable prototype you can test before any code is written.",
  },
  {
    title: "Development",
    body: "We build in short cycles and show you working software every week.",
  },
  {
    title: "Testing & Quality Assurance",
    body: "Automated and manual testing across devices, plus security and performance checks.",
  },
  {
    title: "Launch",
    body: "A planned release with monitoring in place and your team trained to use it.",
  },
  {
    title: "Ongoing Support",
    body: "Fixes, updates and new features as your users tell you what they need next.",
  },
];

/** Placeholder testimonials. Replace with real, approved client quotes before launch. */
export const testimonials = [
  {
    quote:
      "They took a rough brief and came back with questions nobody else had asked. The product we launched was better than the one we set out to build.",
    name: "Client Name",
    role: "Founder, Company One",
  },
  {
    quote:
      "Every Friday we saw working software. No surprises on scope, no surprises on the invoice, and we went live a week ahead of plan.",
    name: "Client Name",
    role: "Head of Product, Company Two",
  },
  {
    quote:
      "Six months after launch they still pick up the phone. It feels like having an in-house engineering team without having to hire one.",
    name: "Client Name",
    role: "Operations Director, Company Three",
  },
];

/** Placeholder figures. Replace with your own numbers. */
export const stats = [
  { value: "40+", label: "Projects delivered" },
  { value: "12", label: "Engineers and designers" },
  { value: "6", label: "Countries served" },
];

/** Frequently asked questions. Check every answer against how you really work before launch. */
export const faqs = [
  {
    question: "How do we get started?",
    answer:
      "Send us a message with a few lines about what you want to build. We reply within one working day and set up a short call to understand your goals, users and constraints.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "It depends on scope. After the first call we send a written quote that lists what is included, so you know the cost before any work begins.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A marketing website usually takes weeks; a new product usually takes a few months. You get a timeline with your quote, and we work in short cycles so you see progress every week.",
  },
  {
    question: "Who owns the code and designs?",
    answer:
      "You do. Once the work is paid for, the source code, designs and documentation are yours, and your own team can pick them up at any time.",
  },
  {
    question: "Can you work with our existing team or product?",
    answer:
      "Yes. We can join your team for a specific piece of work, take over an existing codebase, or build something new alongside what you already have.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay on to monitor, fix and improve the product. Support is agreed in writing, including how quickly we respond when something needs attention.",
  },
];

/**
 * Industries, one per project in content/projects.ts (`project` is that project's slug).
 * When you replace the placeholder projects, update this list to match your real work.
 */
export const industries = [
  { name: "Finance & accounting", project: "ledgerline" },
  { name: "Healthcare", project: "pulse-clinic" },
  { name: "Legal & procurement", project: "docsight" },
  { name: "Logistics", project: "freightboard" },
  { name: "Food & hospitality", project: "tally-pos" },
  { name: "Education & training", project: "cohortly" },
  { name: "Retail", project: "demand-lens" },
  { name: "Property management", project: "harbor-desk" },
];

/** Ways to work with us. Each one restates something the FAQ above already promises. */
export const engagements = [
  {
    title: "Build a product",
    body: "We take your idea from first workshop to launch, with a written quote and timeline agreed before work begins.",
    points: ["Written quote up front", "Working software every week", "You own the code"],
  },
  {
    title: "Extend your team",
    body: "Our engineers and designers join your team for a specific piece of work, or take over an existing codebase.",
    points: ["Joins your existing team", "Takes over existing code", "For a specific piece of work"],
  },
  {
    title: "Run and improve",
    body: "After launch we stay on to monitor, fix and improve the product, with support terms agreed in writing.",
    points: ["Monitoring and fixes", "New features as you grow", "Agreed response times"],
  },
];

/** Technologies we work with, grouped. Taken from the projects and services on this site. */
export const techStack = [
  { group: "Frontend", items: ["React", "Next.js", "Remix", "TypeScript", "Tailwind CSS"] },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "Backend", items: ["Node.js", "Python", "FastAPI", "GraphQL", "PostgreSQL", "Redis"] },
  { group: "Data & AI", items: ["PyTorch", "LLM pipelines", "BigQuery", "dbt"] },
  { group: "Cloud", items: ["AWS", "Azure", "Firebase", "Supabase"] },
];
