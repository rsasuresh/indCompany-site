import {
  AppWindow,
  Brain,
  Browsers,
  Cloud,
  Code,
  DeviceMobile,
  PenNib,
  Stack,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  /** Shown in the pop-up: when this service is the right choice. */
  chooseWhen: string;
  deliverables: string[];
  icon: Icon;
};

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom Software Development",
    summary: "Software shaped around how your business actually works, not the other way round.",
    detail:
      "When off-the-shelf tools stop fitting, we design and build systems around your workflows: internal platforms, automation, integrations and the data model underneath them.",
    chooseWhen:
      "Your team is working around the limits of spreadsheets or off-the-shelf tools, or two systems that should talk to each other do not.",
    deliverables: ["Internal tools and portals", "Workflow automation", "Legacy system rebuilds"],
    icon: Code,
  },
  {
    slug: "web-apps",
    title: "Web Application Development",
    summary: "Fast, secure web apps that stay quick as your users and data grow.",
    detail:
      "We build browser-based products with React and Next.js on the front and well-tested APIs behind them, with performance and security checked at every release.",
    chooseWhen:
      "Your customers or staff need to log in and get something done from any browser, with nothing to install.",
    deliverables: ["Customer dashboards", "Booking and ordering systems", "Admin panels and APIs"],
    icon: AppWindow,
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    summary: "iOS and Android apps people keep on their home screen.",
    detail:
      "From a single cross-platform codebase or fully native, we take your app from first prototype through store review, then keep it updated as the platforms change.",
    chooseWhen:
      "Your users are on their phones, and you need things a website cannot do well: notifications, camera, location or offline use.",
    deliverables: ["iOS and Android apps", "Cross-platform builds", "App Store and Play Store release"],
    icon: DeviceMobile,
  },
  {
    slug: "ui-ux",
    title: "UI/UX Design",
    summary: "Interfaces that feel obvious the first time someone uses them.",
    detail:
      "We research how your users think, map the journeys that matter, and design screens and a component library your developers can build from directly.",
    chooseWhen:
      "You have a product people find confusing, or an idea that needs to be seen and tested before you pay to build it.",
    deliverables: ["User research and flows", "Clickable prototypes", "Design systems"],
    icon: PenNib,
  },
  {
    slug: "ai-ml",
    title: "AI & Machine Learning Solutions",
    summary: "Practical AI features: search, assistants, predictions and document processing.",
    detail:
      "We find the places where AI saves your team real time, then build it properly: evaluated against your data, monitored in production, and honest about its limits.",
    chooseWhen:
      "Your team spends hours on reading, sorting, answering or forecasting that follows a pattern a model could learn.",
    deliverables: ["Chat and search assistants", "Forecasting models", "Document and image processing"],
    icon: Brain,
  },
  {
    slug: "cloud",
    title: "Cloud Solutions & Integration",
    summary: "Cloud infrastructure that scales on demand and connects your tools.",
    detail:
      "We set up, migrate and tidy cloud environments on AWS, Azure and Google Cloud, with automated deployments, monitoring and sensible running costs.",
    chooseWhen:
      "Your hosting bill, slow releases or downtime are holding you back, or you are moving off servers you manage yourself.",
    deliverables: ["Cloud migration", "CI/CD pipelines", "Third-party integrations"],
    icon: Cloud,
  },
  {
    slug: "saas",
    title: "SaaS Product Development",
    summary: "From first idea to paying subscribers, with billing and multi-tenancy built in.",
    detail:
      "We help founders ship a first version quickly, then grow it: accounts and roles, subscriptions, analytics and the architecture to onboard customer after customer.",
    chooseWhen:
      "You plan to sell software on subscription and need to get a first version in front of paying customers quickly.",
    deliverables: ["MVP in weeks, not quarters", "Subscriptions and billing", "Multi-tenant architecture"],
    icon: Stack,
  },
  {
    slug: "websites",
    title: "Website Design & Development",
    summary: "Marketing sites that load instantly, rank well and turn visitors into leads.",
    detail:
      "We design and build company websites that are quick on every device, easy for your team to edit and set up correctly for search engines from day one.",
    chooseWhen:
      "Your current site is slow, hard to update or not bringing in enquiries, or you are launching something new.",
    deliverables: ["Company and product sites", "CMS setup", "SEO and performance tuning"],
    icon: Browsers,
  },
];
