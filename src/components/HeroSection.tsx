import { useEffect, useState } from "react";

const fullText = "Find Your Passion. Build Your Future.";

const HeroSection = () => {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center px-4"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-black gradient-text mb-6 leading-tight">
          Explore More
        </h1>
        <p className="text-xl md:text-2xl font-heading text-muted-foreground mb-2 h-8">
          {typed}
          <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
        </p>
        <p className="text-base text-muted-foreground mb-10 font-body">
          Discover your interests, build real skills, and shape your career.
        </p>
        <a href="#interests" className="gradient-button inline-block">
          Start Exploring
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
