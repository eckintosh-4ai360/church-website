import { Hero } from "@/components/home/Hero";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { RecentSermons } from "@/components/home/RecentSermons";
import { AboutSection } from "@/components/home/AboutSection";
import { CallToAction } from "@/components/home/CallToAction";

export default function Home() {
  return (
    <div className="page-container">
      <Hero />
      <UpcomingEvents />
      <RecentSermons />
      <AboutSection />
      <CallToAction />
    </div>
  );
}


