import { UserStoryCard } from "./user-story-card";
import { ServiceWave } from "./service-wave";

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
// Ordered by website value and likely enquiry intent for our target audiences in India.
const stories = [
  {
    name: "Professional Practices",
    who: "Doctors, psychologists, lawyers, engineers, architects, consultants",
    image: "Warm Follow-Up Care Consultation.png",
    imageAlt: "A practitioner and client in a consultation room",
    line: "Help people understand your approach before they reach out.",
    outcome: "Explain who you help, how you work, and what to expect first.",
    offers: [
      {
        service: 0,
        description: "Explain your expertise, services and what a first consultation involves.",
      },
      {
        service: 3,
        description: "Organise appointment enquiries, reminders and intake handoffs.",
      },
      {
        service: 5,
        description: "A secure client portal for documents, approvals and case updates.",
      },
    ],
  },
  {
    name: "Furniture & Interiors",
    who: "Furniture showrooms, interior studios, home and décor brands",
    image: "Contemporary Indian Living And Dining Showroom.png",
    imageAlt: "A contemporary furniture showroom displaying living and dining settings",
    line: "Help people picture it in their own space.",
    outcome: "Turn a room, a finish or a collection into a showroom visit or project enquiry.",
    offers: [
      {
        service: 0,
        description: "A portfolio and catalogue for rooms, collections and custom furniture.",
      },
      {
        service: 2,
        description: "Interactive room or product views to explore layouts, materials and finishes.",
      },
      {
        service: 5,
        description: "A project portal for design briefs, estimates and client approvals.",
      },
    ],
  },
  {
    name: "Weddings & Events",
    who: "Wedding venues, banquet halls, planners and event studios",
    image: "Ivory wedding hall before guests arrive.png",
    imageAlt: "An ivory wedding hall with chandeliers and tables set before guests arrive",
    line: "Let them imagine their celebration here.",
    outcome: "Bring venue visits, event briefs and availability enquiries into one clear journey.",
    offers: [
      {
        service: 0,
        description: "A venue or planning website with spaces, celebrations and service details.",
      },
      {
        service: 2,
        description: "Interactive venue views to help couples explore layouts and settings.",
      },
      {
        service: 3,
        description: "Route date enquiries, collect event briefs and organise follow-ups.",
      },
    ],
  },
  {
    name: "Education & Research",
    who: "Coaching centres, tutors, educators and research teams",
    image: "Dispersion of light with a prism.png",
    imageAlt: "An educator explaining how a prism splits light into a spectrum",
    line: "Make one idea click.",
    outcome:
      "Turn an abstract concept into something a student can see and explore.",
    offers: [
      {
        service: 1,
        description: "Interactive lessons and visual demonstrations for complex ideas.",
      },
      {
        service: 4,
        description: "An assistant that answers from your approved learning or research material.",
      },
      {
        service: 5,
        description: "Learning portals for resources, enrolment and learner progress.",
      },
    ],
  },
  {
    name: "Jewellery & Product Retail",
    who: "Jewellery showrooms, electronics and gadget retailers, specialist shops",
    image: "Olive silk and emerald jewels.png",
    imageAlt: "A customer looking at emerald jewellery in a showroom",
    line: "Help people see what makes a product worth choosing.",
    outcome: "Show the craft up close, or one useful feature in everyday life.",
    offers: [
      {
        service: 2,
        description: "Interactive product views that explain materials, details and features.",
      },
      {
        service: 0,
        description: "A collection website with your craft, product stories and visit enquiries.",
      },
      {
        service: 3,
        description: "Route product questions, showroom requests and order follow-ups.",
      },
    ],
  },
  {
    name: "Fashion & Lifestyle Retail",
    who: "Fashion boutiques, clothing labels, designers and lifestyle stores",
    image: "Contemporary Indian fashion flagship showroom.png",
    imageAlt: "A contemporary Indian fashion showroom displaying garments and folded textiles",
    line: "Give your collection a place of its own.",
    outcome: "Move from discovering a collection to a fitting, showroom visit or product enquiry.",
    offers: [
      {
        service: 0,
        description: "A brand and collection website with your design story, lookbooks and store details.",
      },
      {
        service: 1,
        description: "Interactive collection launches and editorial product stories.",
      },
      {
        service: 5,
        description: "A catalogue or order portal scoped around sizes, stock and customer requests.",
      },
    ],
  },
  {
    name: "Beauty & Personal Style",
    who: "Makeup studios, salons, bridal artists",
    image: "Bridal Trial in a Contemporary Indian Studio.png",
    imageAlt: "A makeup artist preparing a bridal look in a contemporary studio",
    line: "Show the artistry behind the look.",
    outcome: "From seeing your work to booking a trial.",
    offers: [
      {
        service: 0,
        description: "A portfolio for bridal looks, treatments and the story behind your studio.",
      },
      {
        service: 3,
        description: "Trial requests, appointment confirmations and follow-up handoffs.",
      },
      {
        service: 5,
        description: "A booking portal for services, availability and client preferences.",
      },
    ],
  },
  {
    name: "Food & Hospitality",
    who: "Restaurants, cafés, bakeries, hospitality brands",
    image: "Dusty rose dining with 108 Foods.png",
    imageAlt: "Warmly lit restaurant tables with dusty rose chairs and a menu",
    line: "Give people a feel for the place before they arrive.",
    outcome:
      "Carry the experience from a signature dish to an easy reservation.",
    offers: [
      {
        service: 0,
        description: "A restaurant or caf\u00e9 website for menus, atmosphere and your food story.",
      },
      {
        service: 5,
        description: "A reservation or catering enquiry tool built around your operations.",
      },
      {
        service: 3,
        description: "Connect booking confirmations, event requests and team handoffs.",
      },
    ],
  },
  {
    name: "Fitness & Coaching",
    who: "Gyms, personal trainers, fitness coaches",
    image: "Boutique cable row coaching session.png",
    imageAlt: "A personal trainer guiding a client through a cable row exercise",
    line: "Show what it feels like to train with you.",
    outcome: "Bring your guidance and atmosphere into the first impression.",
    offers: [
      {
        service: 0,
        description: "Introduce your coaching approach, programmes and member journeys.",
      },
      {
        service: 5,
        description: "A member portal for session bookings, plans and progress records.",
      },
      {
        service: 3,
        description: "Connect trial enquiries, reminders and membership follow-ups.",
      },
    ],
  },
  {
    name: "Makers & Craft",
    who: "Live painters, wood artisans, goldsmiths, and independent craftspeople",
    image: "Golden Wedding Portrait in Progress.png",
    imageAlt: "An artist painting a live wedding portrait",
    line: "Show how the work is made.",
    outcome:
      "Follow the material, the technique, and the finished object. Invite a commission.",
    offers: [
      {
        service: 0,
        description: "Tell the story of your materials, process and finished commissions.",
      },
      {
        service: 2,
        description: "Let clients explore an object, finish or custom design in detail.",
      },
      {
        service: 5,
        description: "A commission portal for briefs, quotes, approvals and progress updates.",
      },
    ],
  },
  {
    name: "Creative Talent & Media",
    who: "Writers, content creators, vloggers, photographers, artists, dancers, singers",
    image: "Photographer Framing a Studio Shot.png",
    imageAlt: "A photographer composing a shot with a camera in a studio",
    line: "Give people a reason to remember your work.",
    outcome:
      "Build a portfolio around your point of view, with a clear way to commission or book you.",
    offers: [
      {
        service: 0,
        description: "A portfolio for your best work, creative process and commission enquiries.",
      },
      {
        service: 1,
        description: "An interactive showcase for films, photography, music or performance.",
      },
      {
        service: 3,
        description: "Connect booking requests, project briefs and client follow-ups.",
      },
    ],
  },
];

export function UserStories() {
  return (
    <>
      <ServiceWave
        labels={stories.map((story) => story.name)}
        heading={
          <div className="section-heading">
            <span className="eyebrow">04 / OUR USER STORIES</span>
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
          <UserStoryCard
            key={story.name}
            index={index}
            story={{
              ...story,
              offers: story.offers.map((offer) => ({
                name: SERVICE_DETAILS[offer.service].name,
                href: `#${SERVICE_DETAILS[offer.service].id}`,
                description: offer.description,
              })),
            }}
          />
        ))}
      </ServiceWave>
    </>
  );
}
