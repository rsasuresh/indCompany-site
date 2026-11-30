export type Opening = {
  /** Used in the page address: /careers/<slug> */
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
};

/** Placeholder openings. Edit, add or remove roles here; each one gets its own page and application form. */
export const openings: Opening[] = [
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    team: "Engineering",
    location: "Hyderabad or remote",
    type: "Full-time",
    summary: "Lead features end to end across React, Node.js and PostgreSQL, and mentor newer engineers.",
    about:
      "You will own whole features for client products, from the first conversation about what is needed to the release and what happens after it. You will work in a small team with a designer and one or two other engineers.",
    responsibilities: [
      "Design and build features across the front end, API and database",
      "Review code and help newer engineers grow",
      "Talk to clients directly about scope, trade-offs and progress",
      "Keep releases safe with tests, monitoring and clear documentation",
    ],
    requirements: [
      "Five or more years building web products in a team",
      "Strong TypeScript, React and Node.js",
      "Comfortable designing relational data models",
      "Clear written and spoken English",
    ],
  },
  {
    slug: "mobile-engineer-react-native",
    title: "Mobile Engineer (React Native)",
    team: "Engineering",
    location: "Hyderabad or remote",
    type: "Full-time",
    summary: "Build and release iOS and Android apps for clients in healthcare, retail and logistics.",
    about:
      "You will build mobile apps from a shared React Native codebase and take them through App Store and Play Store release. You will care about how an app feels in the hand as much as how the code reads.",
    responsibilities: [
      "Build screens, navigation and offline behaviour in React Native",
      "Integrate device features such as camera, location and notifications",
      "Own the release process for both app stores",
      "Profile and fix performance problems on real devices",
    ],
    requirements: [
      "Three or more years of mobile development, at least two with React Native",
      "At least one app you helped ship to a store",
      "Working knowledge of native iOS or Android build tooling",
      "Care for detail in animation, touch targets and accessibility",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Design",
    location: "Hyderabad or remote",
    type: "Full-time",
    summary: "Own research, flows and interface design, working with engineers from the first sketch.",
    about:
      "You will take problems from a vague brief to a tested, buildable design. You will sit with engineers from day one, so what you design is what ships.",
    responsibilities: [
      "Run user interviews and turn findings into clear flows",
      "Design interfaces and prototypes for web and mobile",
      "Build and maintain design systems with engineering",
      "Test designs with real users and iterate",
    ],
    requirements: [
      "Three or more years designing digital products",
      "A portfolio that shows your process, not only final screens",
      "Fluent in Figma, including components and variables",
      "Able to explain design decisions to non-designers",
    ],
  },
  {
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    team: "AI",
    location: "Hyderabad or remote",
    type: "Full-time",
    summary: "Take models from notebook to production, with evaluation and monitoring built in.",
    about:
      "You will build AI features that clients rely on: assistants, search, forecasting and document processing. The work is as much about evaluation and reliability as it is about models.",
    responsibilities: [
      "Design, build and evaluate LLM and classical ML pipelines",
      "Set up evaluation so quality is measured, not guessed",
      "Deploy and monitor models in production",
      "Explain what a model can and cannot do, in plain language",
    ],
    requirements: [
      "Three or more years in machine learning or data engineering",
      "Strong Python, with experience serving models through APIs",
      "Hands-on work with LLMs, retrieval or forecasting",
      "A habit of testing claims against data",
    ],
  },
];

/** The open application, for people whose skills do not match a listed role. */
export const generalApplication: Opening = {
  slug: "general-application",
  title: "General application",
  team: "Any team",
  location: "Hyderabad or remote",
  type: "Full-time or contract",
  summary: "No role that fits? Tell us what you do best and what you would like to work on.",
  about:
    "We are always glad to hear from engineers, designers and product people who care about their craft. If we do not have the right opening today, we keep your details and get in touch when we do.",
  responsibilities: [],
  requirements: [],
};

export const allRoles = [...openings, generalApplication];

export const perks = [
  { title: "Flexible hours", body: "Core overlap in the middle of the day. The rest of your schedule is yours." },
  { title: "Learning budget", body: "An annual allowance for courses, books and conferences, plus time to use it." },
  { title: "Real ownership", body: "Small teams, direct client contact and a say in how things are built." },
  { title: "Good equipment", body: "A current laptop and whatever setup helps you do your best work." },
];

export const values = [
  {
    title: "Say it plainly",
    body: "We tell clients and each other what is true, including when it is not what anyone hoped to hear.",
  },
  {
    title: "Ship, then improve",
    body: "Working software in front of real users teaches more than another month of planning.",
  },
  {
    title: "Leave it better",
    body: "Every change should make the codebase a little easier for the next person to work in.",
  },
];
