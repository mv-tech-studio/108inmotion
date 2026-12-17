"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ServiceWave } from "./service-wave";
import { ServiceTunnel } from "./service-tunnel";

export const SERVICE_DETAILS = [
  {
    id: "service-storytelling",
    name: "Storytelling Websites",
    headline: "Make it easy to understand why you’re worth choosing.",
    text: "A clear message, shaped around your story, your values, and the people who need your work. We bring the structure, copy direction, design, and development together.",
    deliverables: [
      "Story structure and page journey",
      "Copy direction rooted in your expertise",
      "Responsive website design and development",
    ],
  },
  {
    id: "service-motion",
    name: "Motion & Interactive Websites",
    headline: "Let visitors experience the idea.",
    text: "Give someone a part to play. Scroll-driven scenes and interactive demonstrations help explain the content, with movement that has a purpose.",
    deliverables: [
      "Scroll-driven storytelling scenes",
      "Interactive demonstrations and prototypes",
      "Accessible motion and reduced-motion alternatives",
    ],
  },
  {
    id: "service-spatial",
    name: "3D Web Experiences",
    headline: "Let people explore before they decide.",
    text: "Turn depth and viewpoint into useful information. Let a visitor look around a space or examine a product before taking the next step.",
    deliverables: [
      "Interactive spaces or product views",
      "Lighting, materials, and viewpoint controls",
      "Responsive experiences tuned for web performance",
    ],
  },
  {
    id: "service-automation",
    name: "Business Process Automation",
    headline: "Show what happens after someone clicks Submit.",
    text: "Connect the steps behind the experience. We map your workflow, connect the tools you already use, and keep people involved where their judgment matters.",
    deliverables: [
      "Workflow mapping and tool integrations",
      "Enquiry routing and follow-up handoffs",
      "Confirmation flows with human review points",
    ],
  },
  {
    id: "service-ai",
    name: "AI Assistants & Integrations",
    headline: "Turn your knowledge into answers people can use.",
    text: "Make approved information easier to use in customer support or an internal knowledge base. Answers can point back to their sources, with clear boundaries and a route to a person.",
    deliverables: [
      "An assistant grounded in approved source material",
      "Source references and handoff rules",
      "Integration into your website or team tools",
    ],
  },
  {
    id: "custom-software",
    name: "Custom Web Apps & Products",
    headline: "Build the tool your work actually needs.",
    text: "Start with an established way of working. We build portals, dashboards, and business tools around the people, decisions, and records that already matter to you.",
    deliverables: [
      "Workflow and product design",
      "Custom portals, dashboards, and applications",
      "Connected project records and approval flows",
    ],
  },
  {
    id: "service-mvp",
    name: "MVP Design & Development",
    headline: "Get the first useful version into people’s hands.",
    text: "Start with an idea that needs to be tested. Define the core task, prototype the experience, and release a focused product that real people can try.",
    deliverables: [
      "Core task and first-release scope",
      "A testable interactive prototype",
      "A working first release and feedback plan",
    ],
  },
];
const stories = [
  {
    name: "Beauty & Personal Style",
    who: "Makeup studios, salons, bridal artists",
    image: "Bridal Trial in a Contemporary Indian Studio.png",
    line: "Show the artistry behind the look.",
    outcome: "From seeing your work to booking a trial.",
    service: 3,
  },
  {
    name: "Fitness & Coaching",
    who: "Gyms, personal trainers, fitness coaches",
    image: "Personal coaching, booking confirmed.png",
    line: "Show what it feels like to train with you.",
    outcome: "Bring your guidance and atmosphere into the first impression.",
    service: 5,
  },
  {
    name: "Jewellery & Product Retail",
    who: "Jewellery showrooms, electronics and gadget retailers, specialist shops",
    image: "Emerald ring and showroom reservation.png",
    line: "Help people see what makes a product worth choosing.",
    outcome: "Show the craft up close, or one useful feature in everyday life.",
    service: 2,
  },
  {
    name: "Food & Hospitality",
    who: "Restaurants, cafés, bakeries, hospitality brands",
    image: "Chef’s Finishing Touch.png",
    line: "Give people a feel for the place before they arrive.",
    outcome:
      "Carry the experience from a signature dish to an easy reservation.",
    service: 3,
  },
  {
    name: "Education & Research",
    who: "Teachers, professors, scientists, learning coaches",
    image: "Pendulum lesson in motion.png",
    line: "Make one idea click.",
    outcome:
      "Turn an abstract concept into something a student can see and explore.",
    service: 1,
  },
  {
    name: "Professional Practices",
    who: "Doctors, psychologists, lawyers, engineers, architects, consultants",
    image: "Warm Follow-Up Care Consultation.png",
    line: "Help people understand your approach before they reach out.",
    outcome: "Explain who you help, how you work, and what to expect first.",
    service: 0,
  },
  {
    name: "Creative Talent & Media",
    who: "Writers, content creators, vloggers, photographers, artists, dancers, singers",
    image: "Photographer refining a portrait in her studio.png",
    line: "Give people a reason to remember your work.",
    outcome:
      "Build a portfolio around your point of view, with a clear way to commission or book you.",
    service: 0,
  },
  {
    name: "Makers & Craft",
    who: "Woodworkers, goldsmiths, and other independent makers",
    image: "Golden Wedding Portrait in Progress.png",
    line: "Show how the work is made.",
    outcome:
      "Follow the material, the technique, and the finished object. Invite a commission.",
    service: 0,
  },
];

export function ServiceExperience() {
  return (
    <div id="services" className="service-experience">
      <ServiceWave
        labels={stories.map((story) => story.name)}
        heading={
          <div className="section-heading">
            <span className="eyebrow">05 / OUR USER STORIES</span>
            <div className="heading-row">
              <h2>
                Good at what you do?
                <br />
                <em>We build for you.</em>
              </h2>
              <p>
                For people bringing value to their world. Find a story like
                yours, then explore what we can build around it.
              </p>
            </div>
          </div>
        }
      >
        {stories.map((story, index) => (
          <a
            className="user-story-card"
            href={`#${SERVICE_DETAILS[story.service].id}`}
            key={story.name}
            aria-label={`${story.name}: explore ${SERVICE_DETAILS[story.service].name}`}
          >
            <Image
              src={`/assets/user-stories/${encodeURIComponent(story.image)}`}
              width={1122}
              height={1402}
              sizes="(max-width: 700px) 82vw, (max-width: 1200px) 280px, 340px"
              alt=""
              draggable={false}
            />
            <span className="user-story-caption">
              <span>0{index + 1} / WHO WE BUILD FOR</span>
              <strong>{story.name}</strong>
              <span className="user-story-who">{story.who}</span>
              <span className="user-story-message">{story.line}</span>
              <span className="user-story-outcome">{story.outcome}</span>
              <span className="user-story-link">
                {SERVICE_DETAILS[story.service].name}
                <ArrowUpRight size={14} />
              </span>
            </span>
          </a>
        ))}
      </ServiceWave>
      <ServiceTunnel services={SERVICE_DETAILS} />
    </div>
  );
}
