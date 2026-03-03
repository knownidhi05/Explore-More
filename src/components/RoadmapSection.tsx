import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    level: "Beginner",
    color: "bg-primary",
    desc: "Start with fundamentals. Explore free resources, tutorials, and introductory courses. Build your first small projects.",
  },
  {
    level: "Intermediate",
    color: "bg-secondary",
    desc: "Deepen your knowledge. Take on challenging projects, join communities, and get feedback from peers.",
  },
  {
    level: "Advanced",
    color: "bg-accent",
    desc: "Specialize in your niche. Contribute to real-world projects, mentor others, and build a portfolio.",
  },
  {
    level: "Professional",
    color: "bg-primary",
    desc: "Launch your career or business. Network, freelance, apply to roles, and keep learning to stay ahead.",
  },
];

const RoadmapSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="roadmap" className="relative z-10 py-24 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <h2 className="section-title gradient-text">Career Roadmap</h2>
        <p className="section-subtitle">Your journey from curious beginner to industry professional</p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-px" />

          {steps.map((step, i) => (
            <div
              key={step.level}
              className={`relative flex items-start mb-12 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full ${step.color} border-2 border-background -translate-x-1/2 z-10 shadow-[0_0_15px_hsl(var(--primary)/0.5)]`}
                style={{ top: "1.5rem" }}
              />

              {/* Content */}
              <div
                className={`ml-12 md:ml-0 md:w-[45%] glass-card p-6 animate-fade-in-up ${
                  i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
                style={{ animationDelay: `${i * 200}ms` }}
              >
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-heading font-bold text-primary-foreground ${step.color} mb-3`}>
                  {step.level}
                </span>
                <p className="text-muted-foreground font-body">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
