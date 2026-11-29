import {
  Clock,
  HeartHandshake,
  LifeBuoy,
  Scaling,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

/** Placeholder client names. Swap for real logos (see TrustedBy.tsx). */
export const clients = ["Altavia", "Brightloop", "Corvane", "Dunmore", "Everline", "Fablewood", "Greyfinch", "Halcyon Bay"];

export const reasons: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Innovative Technology",
    body: "We work with current, well-supported tools and adopt new ones only when they make your product better.",
    icon: Sparkles,
  },
  {
    title: "Experienced Development Team",
    body: "Engineers and designers who have shipped products before, and who you speak to directly.",
    icon: Users,
  },
  {
    title: "Scalable Solutions",
    body: "Architecture planned for your tenth customer and your ten-thousandth, so growth never means a rewrite.",
    icon: Scaling,
  },
  {
    title: "Client-Focused Approach",
    body: "Weekly demos, a shared board and plain-language updates. You always know what is being built and why.",
    icon: HeartHandshake,
  },
  {
    title: "On-Time Delivery",
    body: "Work is planned in short, fixed cycles with a clear scope, so dates are commitments rather than guesses.",
    icon: Clock,
  },
  {
    title: "Reliable Support",
    body: "After launch we monitor, patch and improve your product, with agreed response times in writing.",
    icon: LifeBuoy,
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
