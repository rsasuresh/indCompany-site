import { site } from "@/config/site";

/** Opening line shown in the chat panel before the visitor types anything. */
export const assistantGreeting = `Hi! I'm the ${site.name} assistant. Ask me about our services, past work, how projects run, or open roles.`;

/** Quick questions offered as one-tap chips. */
export const assistantSuggestions = [
  "What services do you offer?",
  "How much does a project cost?",
  "Show me some past work",
  "Are you hiring?",
];
