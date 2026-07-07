import { ArrowDown } from "lucide-react";
import { company } from "@/data/projects";

export function Hero() {
  return (
    <section className="hero-glow relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-card-border bg-card/50 px-4 py-1.5 text-xs text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
        Freelance AI Software Development
      </div>

      <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
        Welcome to{" "}
        <span className="gradient-text">{company.name}</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
        {company.tagline}
      </p>

      <p className="mt-4 max-w-xl text-sm text-muted/80">
        Custom AI solutions, full-stack apps, and cloud backends — freelance
        development for any service, any industry.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#projects"
          className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-saffron-light"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-card-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-saffron/50"
        >
          Hire Me
        </a>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 text-muted transition-colors hover:text-foreground"
        aria-label="Scroll to about"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
