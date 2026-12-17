"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { StoryRecording } from "./story-recording";
import { ArrowUpRight, ArrowRight, Play, Pause } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";

type WebsiteStoryEntry = { title: string; type: string; caption: string; recording?: string; concept?: "studio" | "teacher" | "interior" | "jeweller" | "makeup" };

export const WEBSITE_STORIES: WebsiteStoryEntry[] = [
  // Picture-based concepts are temporarily hidden. Uncomment to restore them.
  // { title: "108 in motion", type: "OUR STUDIO", caption: "Emotion in the experience. Flow behind the scenes. This is our own story, brought to life.", concept: "studio" },
  // { title: "The curious classroom", type: "TEACHERS & EDUCATORS · CONCEPT", caption: "Let someone experience your teaching before the first lesson. Turn curiosity into a conversation.", concept: "teacher" },
  { title: "Halden", type: "INTERIORS · RECORDED REFERENCE", caption: "Rooms, materials, and considered living. A recorded reference for an immersive interiors experience.", recording: "interiors" },
  { title: "Lumière", type: "JEWELLERS · RECORDED REFERENCE", caption: "Jewellery in motion, from an orbiting collection to a closer look at the craft. Explore both recordings.", recording: "jewellery" },
  // { title: "Soft form", type: "MAKEUP STUDIOS · CONCEPT", caption: "Help someone find a look that feels like them, then give them a clear way to connect.", concept: "makeup" },
  { title: "Brewns", type: "COFFEE SHOPS · RECORDED REFERENCE", caption: "Make the everyday ritual feel memorable. A recorded journey through coffee, menus, and moments.", recording: "coffee" },
  { title: "Calder Venn", type: "LEGAL SERVICES · RECORDED REFERENCE", caption: "A composed, editorial experience for professional services, with movement that gives each story room.", recording: "legal" },
  // Older design-process recording remains saved but is not in the active gallery.
  // { title: "Design partnership", type: "CREATIVE STUDIOS · RECORDED REFERENCE", caption: "A recorded example of a clear, flowing process, from discovery through design to ongoing growth.", recording: "design-studio" },
  { title: "Above the city", type: "ANIMATION STUDIOS · RECORDED REFERENCE", caption: "Clouds open onto an illustrated city, a working studio, and a gallery of films. A recorded reference for storytelling through motion.", recording: "animation-studio" },
];
const asset = (name: string) => `/assets/stories/${encodeURIComponent(name)}.png`;

function SiteNavigation({ brand, category }: { brand: string; category: string }) {
  return <div className="mini-site-nav"><span className="mini-site-brand">{brand}</span><span className="mini-site-category">{category}</span><span className="mini-site-menu" aria-hidden="true"><i /><i /></span></div>;
}

function StudioSite() {
  return <div className="mini-site studio-story-site">
    <Image src={asset("Satin gold emblem in shadow")} alt="" fill sizes="(max-width: 700px) 95vw, 1040px" className="mini-photo" />
    <SiteNavigation brand="108 in motion" category="INDEPENDENT CREATIVE & TECHNOLOGY STUDIO" />
    <div className="mini-site-copy"><span className="mini-eyebrow">FOR WORK THAT MEANS SOMETHING</span><h3 className="mini-headline">Your story.<br /><em>Felt. Remembered.</em></h3><p>Websites with emotion.<br />Systems that give you room to live.</p><a href="#services" className="mini-action">Explore our craft <ArrowUpRight size={12} /></a></div>
    <div className="mini-site-foot"><span>STORY × DESIGN × TECHNOLOGY</span><span>108 / ALWAYS BECOMING</span></div>
  </div>;
}

function TeacherSite() {
  const [playing, setPlaying] = useState(false);
  const { paused, reduced } = useStudioMotion();
  return <div className="mini-site teacher-story-site">
    <Image src={asset("Pendulum Lesson in a Warm Classroom")} alt="An educator showing a student how a pendulum moves" fill sizes="(max-width: 700px) 95vw, 1040px" className="mini-photo" />
    <SiteNavigation brand="THE CURIOUS CLASSROOM" category="IDEAS THAT CLICK" />
    <div className="mini-site-copy"><span className="mini-eyebrow">A DIFFERENT WAY TO UNDERSTAND</span><h3 className="mini-headline">Big ideas.<br /><em>Small discoveries.</em></h3><p>Some things make more sense<br />when you can see them move.</p><button type="button" className="mini-action" aria-pressed={playing} onClick={() => setPlaying(value => !value)}>{playing ? "Pause the experiment" : "Try a small experiment"}{playing ? <Pause size={11} /> : <Play size={11} />}</button></div>
    <div className={`mini-lesson${playing ? " lesson-started" : ""}${paused || reduced ? " lesson-still" : ""}`}>
      <span>THE PENDULUM / TRY IT</span><svg viewBox="0 0 160 110" aria-hidden="true"><path d="M21 99H145M42 98V14H80V23" stroke="currentColor" fill="none" strokeWidth="2" /><path d="M80 24V97" stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 4" /><g className="mini-pendulum"><path d="M80 24V82" stroke="currentColor" /><circle cx="80" cy="82" r="8" fill="currentColor" /></g><circle cx="80" cy="24" r="2" fill="currentColor" /></svg><p>{playing ? "Same idea. A new way to see it." : "A lesson you can feel."}</p></div>
    <div className="mini-site-foot"><span>LEARN THROUGH CURIOSITY</span><span>AN INTERACTIVE TEACHING CONCEPT</span></div>
  </div>;
}

function InteriorSite() {
  const [space, setSpace] = useState(0);
  return <div className={`mini-site interior-story-site space-${space}`}>
    <Image src={asset("Warm Oak Vision in the Making")} alt="An interior designer exploring a warm oak living room" fill sizes="(max-width: 700px) 95vw, 1040px" className={`mini-photo interior-photo${space === 0 ? " selected" : ""}`} />
    <Image src={asset("Courtyard Home in Progress")} alt="An architect developing a courtyard home around a floor plan" fill sizes="(max-width: 700px) 95vw, 1040px" className={`mini-photo interior-photo${space === 1 ? " selected" : ""}`} />
    <SiteNavigation brand="FORM & SPACE" category="THOUGHTFUL SPACES. EVERYDAY LIVING." />
    <div className="mini-site-copy"><span className="mini-eyebrow">SPACES WITH SOMETHING TO SAY</span><h3 className="mini-headline">A little warmth.<br /><em>A sense of belonging.</em></h3><p>{space === 0 ? "A living room shaped around the life inside it." : "A courtyard home that leaves room for light."}</p><button className="mini-action" type="button" onClick={() => setSpace(value => 1 - value)}>Step into {space === 0 ? "the courtyard" : "the living room"} <ArrowRight size={13} /></button></div>
    <div className="mini-space-selector" role="group" aria-label="Explore interior concept projects"><button type="button" aria-pressed={space === 0} onClick={() => setSpace(0)}><i className="oak-swatch" />01 / WARM OAK</button><button type="button" aria-pressed={space === 1} onClick={() => setSpace(1)}><i className="stone-swatch" />02 / OPEN COURTYARD</button></div>
    <div className="mini-site-foot"><span>THE WAY YOU LIVE, GIVEN FORM.</span><span>SELECT A SPACE TO EXPLORE</span></div>
  </div>;
}

function JewellerSite() {
  const [stone, setStone] = useState(0);
  const [close, setClose] = useState(false);
  const id = useId().replace(/:/g, "");
  return <div className={`mini-site jeweller-story-site${close ? " jewel-close" : ""}`}>
    <SiteNavigation brand="A U R E L" category="OBJECTS TO KEEP. STORIES TO PASS ON." />
    <div className="mini-site-copy"><span className="mini-eyebrow">THE HEIRLOOM EDIT</span><h3 className="mini-headline">Made to hold<br /><em>a little meaning.</em></h3><p>A considered detail.<br />A piece that becomes part of you.</p><button type="button" className="mini-action" aria-pressed={close} onClick={() => setClose(value => !value)}>{close ? "See the whole piece" : "Take a closer look"}<ArrowUpRight size={12} /></button></div>
    <div className="jewel-product"><svg viewBox="0 0 400 420" role="img" aria-label={`${stone === 0 ? "Champagne" : "Smoky"} gemstone ring in a sculpted gold setting`}><defs><linearGradient id={`${id}-gold`}><stop stopColor="#6d4928" /><stop offset=".28" stopColor="#efd5a0" /><stop offset=".48" stopColor="#9a7044" /><stop offset=".72" stopColor="#f4d6a1" /><stop offset="1" stopColor="#674323" /></linearGradient><radialGradient id={`${id}-stone`} cx=".28" cy=".2"><stop stopColor={stone ? "#c9c1ad" : "#fff0c7"} /><stop offset=".45" stopColor={stone ? "#706753" : "#b58d4d"} /><stop offset="1" stopColor="#30271d" /></radialGradient><radialGradient id={`${id}-halo`}><stop stopColor="#e4c395" stopOpacity=".17" /><stop offset="1" stopColor="#e4c395" stopOpacity="0" /></radialGradient></defs><ellipse cx="215" cy="225" rx="170" ry="184" fill={`url(#${id}-halo)`} /><g transform="rotate(-24 205 235)"><ellipse cx="205" cy="285" rx="82" ry="93" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="18" /><ellipse cx="205" cy="285" rx="66" ry="79" fill="none" stroke="#e3bb78" strokeOpacity=".45" strokeWidth="2" /><path d="M136 223L146 178L264 178L276 223" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="13" /><ellipse cx="205" cy="173" rx="80" ry="103" fill={`url(#${id}-gold)`} /><ellipse cx="205" cy="173" rx="65" ry="88" fill={`url(#${id}-stone)`} stroke="#f2d49a" strokeWidth="2" /><path d="M205 87L164 123L145 174L166 227L205 258L246 227L265 174L246 123Z M164 123L246 123L246 227L166 227Z M145 174H265 M205 87V258" stroke="#f8e3b4" strokeOpacity=".35" fill="none" />{Array.from({ length: 16 }, (_, index) => { const a = index / 16 * Math.PI * 2;return <circle key={index} cx={205 + Math.cos(a) * 73} cy={173 + Math.sin(a) * 96} r="3" fill="#fff0cf" />; })}</g></svg></div>
    <div className="mini-gem-selector" role="group" aria-label="Choose a gemstone finish"><button type="button" aria-pressed={stone === 0} onClick={() => setStone(0)}><i />CHAMPAGNE</button><button type="button" aria-pressed={stone === 1} onClick={() => setStone(1)}><i />SMOKY QUARTZ</button></div>
    <div className="mini-site-foot"><span>CRAFT, UP CLOSE.</span><span>AN ILLUSTRATIVE COLLECTION</span></div>
  </div>;
}

function MakeupSite() {
  const [look, setLook] = useState(0);
  const lip = look ? "#843d42" : "#ba7c73";
  return <div className={`mini-site makeup-story-site look-${look}`}>
    <SiteNavigation brand="SOFT / FORM" category="THE MAKEUP ATELIER" />
    <div className="mini-site-copy"><span className="mini-eyebrow">THE BEAUTY IN FEELING LIKE YOURSELF</span><h3 className="mini-headline">Quiet glamour.<br /><em>Entirely you.</em></h3><p>Soft light. Considered colour.<br />A little space to find your look.</p><button type="button" className="mini-action" onClick={() => setLook(value => 1 - value)}>Explore {look ? "the soft glow" : "the evening edit"}<ArrowRight size={12} /></button></div>
    <div className="makeup-portrait"><svg viewBox="0 0 340 440" role="img" aria-label={`${look ? "Evening" : "Soft glow"} makeup illustration`}><path d="M20 440V172A150 150 0 0 1 320 172V440" fill={look ? "#c8ada6" : "#e2ccc0"} stroke="#9b786a" strokeWidth="1" /><ellipse cx="183" cy="391" rx="113" ry="38" fill="#b08c7e" opacity=".25" /><path d="M93 389L138 344L145 284H211L219 345L273 389Z" fill="#bb9382" /><path d="M103 196Q90 64 183 65Q286 71 272 209L248 290L221 328Q162 350 116 292Z" fill="#372c2a" /><path d="M133 146Q184 81 237 151L240 247Q228 294 187 308Q146 291 128 244Z" fill="#d5af9a" /><path d="M127 199Q106 214 119 237L133 242M240 199Q260 214 247 237L238 242" fill="#c29986" /><path d="M133 164Q163 115 211 119Q198 77 160 106Q120 130 126 199" fill="#372c2a" /><path d="M209 120Q241 137 240 212L258 231L259 157Z" fill="#372c2a" /><path d="M142 199Q156 190 170 198M204 197Q219 189 232 200" stroke="#5a3f36" strokeWidth={look ? 3 : 2} fill="none" strokeLinecap="round" /><path d="M147 204Q156 210 166 204M208 204Q217 210 227 204" stroke="#594038" fill="none" /><path d="M187 201L177 243Q186 249 194 241" stroke="#ad7d6d" fill="none" /><ellipse cx="151" cy="238" rx="17" ry="8" fill={lip} opacity=".22" /><ellipse cx="222" cy="238" rx="17" ry="8" fill={lip} opacity=".22" /><path d="M164 267Q177 258 185 263Q193 257 207 266Q186 283 164 267Z" fill={lip} /><path d="M164 267Q184 271 207 266" stroke="#8e554f" fill="none" /><path d="M92 390Q183 357 274 390L302 440H60Z" fill="#5b4540" /><circle cx="126" cy="246" r="6" fill="#e4c194" /><circle cx="244" cy="246" r="6" fill="#e4c194" /></svg></div>
    <div className="mini-look-selector" role="group" aria-label="Explore makeup concepts"><button type="button" aria-pressed={look === 0} onClick={() => setLook(0)}>01 / SOFT GLOW</button><button type="button" aria-pressed={look === 1} onClick={() => setLook(1)}>02 / EVENING EDIT</button></div>
    <div className="mini-site-foot"><span>A LOOK THAT FEELS LIKE YOU.</span><span>AN ILLUSTRATIVE BEAUTY CONCEPT</span></div>
  </div>;
}

export function WebsiteStory({ index, active = true, expanded = false }: { index: number; active?: boolean; expanded?: boolean }) {
  const story = WEBSITE_STORIES[index];
  if (story.recording) return <StoryRecording name={story.recording} title={story.title} active={active} expanded={expanded} />;
  return story.concept === "studio" ? <StudioSite /> : story.concept === "teacher" ? <TeacherSite /> : story.concept === "interior" ? <InteriorSite /> : story.concept === "jeweller" ? <JewellerSite /> : <MakeupSite />;
}
