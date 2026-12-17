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
      "Customer communication / query system",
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
// Keep both header menus in the same order as the sections on the page.
export const NAV = [
  { label: "Our story", shortLabel: "Our story", href: "#story", number: "01–03" },
  { label: "Feel the possibilities", shortLabel: "Possibilities", href: "#experiences", number: "04" },
  { label: "Our services", shortLabel: "Services", href: "#services", number: "05" },
  { label: "Automation", shortLabel: "Automation", href: "#automation", number: "06" },
  { label: "Our reason for moving", shortLabel: "Our reason", href: "#our-reason", number: "—" },
  { label: "Our process", shortLabel: "Process", href: "#process", number: "07" },
  { label: "Questions & answers", shortLabel: "Questions", href: "#questions", number: "08" },
  { label: "Packages", shortLabel: "Packages", href: "#packages", number: "09" },
];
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
      "SEO helps search engines discover and understand your pages. GEO focuses on making your information clear, accessible, and credible for AI search experiences, including ChatGPT search. Both depend on useful content and sound technical foundations. Rankings, citations, and recommendations are never guaranteed.",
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
      "Your own projects, process, and people make the strongest material. We help plan the shots and content. For an architectural sequence, steady wide views, a doorway or window approach, an interior view, and close details work well. We can begin with illustrations while your footage is being prepared.",
  },
  {
    question: "What is included after launch?",
    answer:
      "Each proposal separates the initial website, software, and integration work from recurring content, SEO/GEO reviews, maintenance, and support. We also clarify hosting, third-party costs, deliverables, and timelines before work begins. Package pricing is scoped to your project.",
  },
];
