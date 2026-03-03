import { useState, useRef } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingNav from "@/components/FloatingNav";
import BackToTop from "@/components/BackToTop";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import InterestsSection from "@/components/InterestsSection";
import InterestDetail from "@/components/InterestDetail";
import RoadmapSection from "@/components/RoadmapSection";
import QuizSection from "@/components/QuizSection";
import MotivationSection from "@/components/MotivationSection";
import FooterSection from "@/components/FooterSection";
import type { Interest } from "@/data/interests";

const Index = () => {
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const handleSelect = (interest: Interest) => {
    setSelectedInterest(interest);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <LoadingScreen />
      <ParticleBackground />
      <ScrollProgress />
      <FloatingNav />
      <BackToTop />

      <HeroSection />
      <InterestsSection onSelect={handleSelect} selectedId={selectedInterest?.id ?? null} />

      {selectedInterest && (
        <div ref={detailRef}>
          <InterestDetail
            interest={selectedInterest}
            onClose={() => setSelectedInterest(null)}
          />
        </div>
      )}

      <RoadmapSection />
      <QuizSection />
      <MotivationSection />
      <FooterSection />
    </div>
  );
};

export default Index;
