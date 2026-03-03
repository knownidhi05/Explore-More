import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Interests", href: "#interests" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Quiz", href: "#quiz" },
];

const FloatingNav = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <nav className="floating-nav flex items-center gap-6 animate-fade-in-up">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="text-sm font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
};

export default FloatingNav;
