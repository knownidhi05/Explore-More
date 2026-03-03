import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "Creativity is intelligence having fun.", author: "Albert Einstein" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
];

const MotivationSection = () => {
  const ref = useScrollReveal();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const quote = quotes[index];

  return (
    <section className="relative z-10 py-24 px-4">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <h2 className="section-title gradient-text">Stay Motivated</h2>
        <p className="section-subtitle">Words that inspire action</p>

        <div className="glass-card p-10 md:p-16 text-center min-h-[200px] flex flex-col items-center justify-center">
          <p
            key={index}
            className="text-xl md:text-2xl font-body italic text-foreground/90 mb-4 animate-fade-in-up"
          >
            "{quote.text}"
          </p>
          <p className="text-muted-foreground font-heading text-lg">— {quote.author}</p>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === index ? "bg-primary w-6" : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotivationSection;
