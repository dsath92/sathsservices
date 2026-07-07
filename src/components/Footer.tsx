import { company } from "@/data/projects";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {year}{" "}
          <span className="font-medium text-foreground">{company.name}</span>.
          All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-muted">
          <a
            href="https://www.purohitai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-saffron"
          >
            PurohitAI
          </a>
          <a
            href="https://www.ushindurituals.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-saffron"
          >
            US Hindu Rituals
          </a>
          <a
            href="https://muhurtampro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-saffron"
          >
            MuhurtamPro
          </a>
          <a
            href={`mailto:${company.email}`}
            className="transition-colors hover:text-saffron"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
