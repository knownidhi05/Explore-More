import { interests, type Interest } from "@/data/interests";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Props {
  onSelect: (interest: Interest) => void;
  selectedId: string | null;
}

const InterestsSection = ({ onSelect, selectedId }: Props) => {
  const ref = useScrollReveal();

  return (
    <section id="interests" className="relative z-10 py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <h2 className="section-title gradient-text">Choose Your Interest</h2>
        <p className="section-subtitle">Click on any card to explore it in depth</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, i) => (
            <button
              key={interest.id}
              onClick={() => onSelect(interest)}
              className={`glass-card-hover text-left p-6 group cursor-pointer border-2 transition-all duration-300 ${
                selectedId === interest.id
                  ? "border-primary/50 shadow-[0_0_30px_hsl(270_80%_60%/0.2)]"
                  : "border-transparent"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {interest.icon}
              </div>
              <h3 className="text-lg font-display font-bold text-foreground mb-2">
                {interest.name}
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                {interest.shortDesc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;
