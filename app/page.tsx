import { StudioPageFrame } from "@/components/experience/studio-page-frame";
import {
  StudioHero,
  OurStorySections,
  OurReasonSection,
  QuestionsSection,
} from "@/components/experience/studio-sections";
import { StoryShowcase } from "@/components/experience/story-showcase";
import { UserStories, SERVICE_DETAILS } from "@/components/experience/service-experience";
import { ServiceTunnel } from "@/components/experience/service-tunnel";
import { PackageContact } from "@/components/experience/studio-interactive";

export default function StudioPage() {
  return (
    <StudioPageFrame>
      <div data-studio-section="top"><StudioHero /></div>
      <div id="approach" data-studio-section="approach"><OurStorySections /></div>
      <div id="user-stories" data-studio-section="user-stories">
        <StoryShowcase />
        <UserStories />
      </div>
      <div id="services" data-studio-section="services"><ServiceTunnel services={SERVICE_DETAILS} /></div>
      <OurReasonSection />
      <PackageContact><QuestionsSection /></PackageContact>
    </StudioPageFrame>
  );
}
