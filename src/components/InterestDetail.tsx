import type { Interest } from "@/data/interests";
import { X } from "lucide-react";

interface Props {
  interest: Interest;
  onClose: () => void;
}

const InterestDetail = ({ interest, onClose }: Props) => {
  return (
    <section className="relative z-10 py-12 px-4">
      <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{interest.icon}</span>
            <div>
              <h2 className="text-2xl md:text-4xl font-display font-bold gradient-text">
                {interest.name}
              </h2>
              <p className="text-muted-foreground font-heading text-lg">
                {interest.shortDesc}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <InfoBlock title="What is it?" content={interest.whatIsIt} delay={0} />
          <InfoBlock title="Why is it important?" content={interest.whyImportant} delay={100} />
          <InfoBlock title="How to start as a beginner" content={interest.howToStart} delay={200} />
          <InfoBlock title="Real-world impact" content={interest.impact} delay={300} />

          {/* Skills */}
          <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            <h4 className="font-heading font-bold text-lg text-secondary mb-3">Skills Required</h4>
            <div className="flex flex-wrap gap-2">
              {interest.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20 font-body"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Careers */}
          <div className="animate-fade-in-up" style={{ animationDelay: "500ms" }}>
            <h4 className="font-heading font-bold text-lg text-accent mb-3">Career Opportunities</h4>
            <ul className="space-y-1">
              {interest.careers.map((c) => (
                <li key={c} className="text-muted-foreground font-body flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/10 animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <p className="text-center italic text-foreground/80 font-body text-lg">
            "{interest.quote}"
          </p>
        </div>
      </div>
    </section>
  );
};

const InfoBlock = ({ title, content, delay }: { title: string; content: string; delay: number }) => (
  <div className="animate-fade-in-up" style={{ animationDelay: `${delay}ms` }}>
    <h4 className="font-heading font-bold text-lg text-secondary mb-2">{title}</h4>
    <p className="text-muted-foreground font-body leading-relaxed">{content}</p>
  </div>
);

export default InterestDetail;
