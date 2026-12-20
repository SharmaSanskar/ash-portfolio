import ExperienceSection from "@/components/ExperienceSection";
import AboutMarquee from "../components/AboutMarquee";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import GraduateEPortfolioSection from "../components/GraduateEPortfolioSection";
import HeroSection from "../components/HeroSection";
import WorkSection from "../components/WorkSection";

const marqueeSkills = [
  "Social Media Strategy",
  "Public Relations",
  "Digital Content Creation",
  "Brand Storytelling",
  "Crisis Communication",
  "Event Planning & Sponsorships",
  "Campaign Development",
  "Stakeholder Engagement",
  "Digital Marketing",
];

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WorkSection />
      <ExperienceSection />
      <AboutSection />
      <GraduateEPortfolioSection />
      <AboutMarquee skills={marqueeSkills} direction="left" duration={420} />
      <AboutMarquee skills={marqueeSkills} direction="right" duration={420} />
      <ContactSection />
    </main>
  );
}
