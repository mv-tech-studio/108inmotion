export const ENQUIRY_STARTERS = [
  {
    id: "website", label: "A new website", question: "Can you bring my work online?",
    message: "I’m starting a website for my business or practice. I’d like it to explain what I do, show my work, and make it easy for people to enquire. Could you help me work out the right pages and a starting estimate?",
  },
  {
    id: "redesign", label: "A website refresh", question: "My website no longer feels like me.",
    message: "I have a website, but it no longer reflects my work. I’d like to improve the design, content, and mobile experience. Could you review what I have and suggest a sensible redesign? My current website is: ",
  },
  {
    id: "automation", label: "Less repetitive work", question: "Can my tools work together?",
    message: "I spend too much time moving information between forms, spreadsheets, and messages. I’d like to organise enquiries and make follow-ups easier. Could you help me identify what we can automate? The tools I use are: ",
  },
  {
    id: "software", label: "A custom tool or MVP", question: "I have an idea for a better way to work.",
    message: "I need a custom portal, booking tool, or early version of a product. I’d like to start with the essential features and understand the scope, timeline, and cost. The people using it would be: ",
  },
  {
    id: "discovery", label: "Search & visibility", question: "How can the right people find me?",
    message: "I’d like more of the right people to discover my work through search and AI answers. Could you review my website and content, explain what SEO and GEO work would help, and suggest a starting plan? My website or business is: ",
  },
  {
    id: "guidance", label: "Help finding a starting point", question: "I’m not sure what I need yet.",
    message: "I know my online presence could do more for my work, but I’m not sure where to start. Could we discuss my goals and work out whether a website, better content, a custom tool, or automation would help? A little about my work: ",
  },
] as const;

/** Keep a visitor’s own writing when they try another example. */
export function addEnquiryStarter(current: string, example: string) {
  if (!current.trim() || ENQUIRY_STARTERS.some(starter => starter.message === current)) return example;
  return current.includes(example) ? current : `${current.trimEnd()}\n\n${example}`;
}
