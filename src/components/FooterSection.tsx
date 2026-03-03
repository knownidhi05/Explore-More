const FooterSection = () => {
  return (
    <footer className="relative z-10 py-12 px-4 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-display gradient-text mb-4">Explore More</h3>
        <p className="text-muted-foreground font-body mb-6">
          Find Your Passion. Build Your Future.
        </p>

        <div className="flex justify-center gap-6 mb-8">
          {["Twitter", "GitHub", "LinkedIn", "Instagram"].map((name) => (
            <a
              key={name}
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors font-heading text-sm"
            >
              {name}
            </a>
          ))}
        </div>

        <p className="text-sm text-muted-foreground/50 font-body">
          © 2026 Explore More. Made with ❤️ by [Your Name]
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
