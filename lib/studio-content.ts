export const PACKAGES = [
  {
    name: "Silver",
    label: "A home for your story",
    description:
      "A thoughtful website that makes your work clear, credible, and easy to connect with.",
    includes: [
      "Responsive business or professional website",
      "Your story, services & core page copy",
      "Basic technical search foundations",
      "Standard contact form",
    ],
    scope: "Website",
  },
  {
    name: "Gold",
    label: "Be found. Start conversations.",
    description:
      "Your website, with a deeper focus on discovery and a clear place to manage enquiries.",
    includes: [
      "Everything in Silver",
      "SEO & GEO strategy and content",
      "Enquiry inbox and customer communication tools",
      "Search visibility review",
    ],
    scope: "Website + Advanced",
  },
  {
    name: "Diamond",
    label: "Built around how you work",
    description:
      "Add a tailored tool that supports your customers, your team, or your particular way of working.",
    includes: [
      "Everything in Gold",
      "Custom software with an agreed feature set",
      "A portal, dashboard or business application",
      "A workflow shaped around your needs",
    ],
    scope: "Website + Advanced + Custom software",
  },
  {
    name: "Platinum",
    label: "Let the whole thing flow",
    description:
      "Connect the experience to the work behind it, giving your people more room to do what matters.",
    includes: [
      "Everything in Diamond",
      "Agreed workflow automations",
      "Integrations with your existing tools",
      "Enquiry routing & follow-up workflows",
    ],
    scope: "Website + Advanced + Custom software + Automation",
  },
] as const;
export type PackageName = (typeof PACKAGES)[number]["name"];
// Initial project estimates in INR. International estimates use twice this base.
export const PACKAGE_ESTIMATES: Record<PackageName, { min: number; max: number }> = {
  Silver: { min: 10_000, max: 20_000 },
  Gold: { min: 20_000, max: 40_000 },
  Diamond: { min: 40_000, max: 60_000 },
  Platinum: { min: 75_000, max: 100_000 },
};
// The header and legacy redirects share the same section destinations.
export { STUDIO_NAV as NAV } from "./studio-routes";
export const FAQS = [
  {
    question: "Is this only for businesses?",
    answer:
      "We work with professionals, businesses, educators, independent creators, and people with meaningful work to share. We start by understanding your story, your goals, and the audience you want to reach.",
  },
  {
    question: "Why do content and keywords matter?",
    answer:
      "Your content explains what you offer and answers the questions your audience is asking. We combine your experience, real examples, and relevant search terms to create useful pages that help people discover and understand your work.",
  },
  {
    question: "What are SEO and GEO?",
    answer:
      "SEO (search engine optimisation) helps search engines discover and understand your pages. GEO (generative engine optimisation) makes your information clear, accessible, and credible for AI search experiences, including ChatGPT search. Both depend on useful content and sound technical foundations. Rankings, citations, and recommendations are never guaranteed.",
  },
  {
    question: "How is custom software different from a website?",
    answer:
      "A website tells your story and helps people connect with you. Custom software supports a specific task: a client portal, booking management, an internal dashboard, or another business application. We agree on its features and scope around the problem you need to solve.",
  },
  {
    question: "What can you automate?",
    answer:
      "We can connect compatible tools to organise incoming enquiries, notify the right person, move approved information, and support follow-up. We agree on the workflows and integrations first, with people involved wherever judgment or approval is needed.",
  },
  {
    question: "Do I need to provide photos or video?",
    answer:
      "Photos and video of your own work, process, and people make the strongest material. We help you plan what to capture, from project details and product views to lessons or a look inside your studio. We can begin with illustrations while your original material is being prepared.",
  },
  {
    question: "What is included after launch?",
    answer:
      "Each proposal separates the initial website, software, and integration work from recurring content, SEO/GEO reviews, maintenance, and support. We also clarify hosting, third-party costs, deliverables, and timelines before work begins. Package pricing is scoped to your project.",
  },
];
