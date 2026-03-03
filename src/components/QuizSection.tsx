import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const questions = [
  {
    q: "How do you prefer to spend your free time?",
    options: [
      { text: "Drawing or designing things", tag: "art" },
      { text: "Listening to or making music", tag: "music" },
      { text: "Working out or playing sports", tag: "fitness" },
      { text: "Building apps or solving puzzles", tag: "coding" },
    ],
  },
  {
    q: "What excites you the most?",
    options: [
      { text: "Exploring new places and cultures", tag: "travel" },
      { text: "Reading a great book or writing stories", tag: "reading" },
      { text: "Learning a new dance move", tag: "dance" },
      { text: "Capturing a perfect photo", tag: "photography" },
    ],
  },
  {
    q: "Which skill would you love to master?",
    options: [
      { text: "Visual storytelling", tag: "art" },
      { text: "Playing an instrument", tag: "music" },
      { text: "Programming languages", tag: "coding" },
      { text: "Athletic performance", tag: "fitness" },
    ],
  },
  {
    q: "What kind of career appeals to you?",
    options: [
      { text: "Creative director or designer", tag: "art" },
      { text: "Content creator or writer", tag: "reading" },
      { text: "Software engineer or data scientist", tag: "coding" },
      { text: "Photographer or filmmaker", tag: "photography" },
    ],
  },
  {
    q: "Which quote resonates with you?",
    options: [
      { text: '"The world is a book" — explore it', tag: "travel" },
      { text: '"Dance like nobody is watching"', tag: "dance" },
      { text: '"Music is the universal language"', tag: "music" },
      { text: '"Code is poetry"', tag: "coding" },
    ],
  },
];

const tagLabels: Record<string, string> = {
  art: "Art & Design",
  music: "Music",
  fitness: "Fitness & Sports",
  coding: "Coding",
  travel: "Travel & Culture",
  reading: "Reading & Writing",
  dance: "Dance",
  photography: "Photography",
};

const QuizSection = () => {
  const ref = useScrollReveal();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (tag: string) => {
    const newAnswers = [...answers, tag];
    setAnswers(newAnswers);

    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      // Calculate result
      const counts: Record<string, number> = {};
      newAnswers.forEach((t) => (counts[t] = (counts[t] || 0) + 1));
      const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setResult(winner);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section id="quiz" className="relative z-10 py-24 px-4">
      <div className="max-w-2xl mx-auto" ref={ref}>
        <h2 className="section-title gradient-text">Discover Your Interest</h2>
        <p className="section-subtitle">Take this quick quiz to find what suits you best</p>

        <div className="glass-card p-8 md:p-12">
          {result ? (
            <div className="text-center animate-fade-in-up">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-2xl font-display font-bold gradient-text mb-2">
                Your Match: {tagLabels[result]}
              </h3>
              <p className="text-muted-foreground font-body mb-2">
                Score: {answers.filter((a) => a === result).length}/{questions.length} answers matched
              </p>
              <p className="text-muted-foreground font-body mb-6">
                Based on your answers, <span className="text-foreground font-semibold">{tagLabels[result]}</span> aligns perfectly with your personality and interests!
              </p>
              <button onClick={reset} className="gradient-button">
                Retake Quiz
              </button>
            </div>
          ) : (
            <div className="animate-fade-in-up" key={current}>
              {/* Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-muted-foreground font-heading">
                  Question {current + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`w-8 h-1 rounded-full transition-colors ${
                        i <= current ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-6">
                {questions[current].q}
              </h3>

              <div className="space-y-3">
                {questions[current].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt.tag)}
                    className="w-full text-left p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 font-body text-foreground/90"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
