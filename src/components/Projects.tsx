import { ExternalLink, Star } from "lucide-react";
import { projects } from "@/data/projects";

function ProjectCard({
  name,
  tagline,
  description,
  technologies,
  liveUrl,
  featured,
  category,
}: (typeof projects)[number]) {
  return (
    <article
      className={`card-hover flex flex-col rounded-2xl border bg-card p-6 ${
        featured
          ? "border-saffron/40 ring-1 ring-saffron/20"
          : "border-card-border"
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2">
            {featured && (
              <Star size={14} className="fill-saffron text-saffron" />
            )}
            <span className="text-xs font-medium uppercase tracking-wider text-saffron">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="mt-1 text-sm text-gold">{tagline}</p>
        </div>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg border border-card-border p-2 text-muted transition-colors hover:border-saffron/50 hover:text-saffron"
            aria-label={`Visit ${name}`}
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">
        {description}
      </p>

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
          Technologies Used
        </p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="tech-tag rounded-md px-2.5 py-1 text-xs">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-card-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-saffron">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Projects
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Sample work and shipped products — AI platforms, mobile apps,
            automation tools, and cloud backends built by SathsServices.
          </p>
        </div>

        {featured.length > 0 && (
          <div className="mb-8">
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted">
              Featured
            </h3>
            <div className="grid gap-6 lg:grid-cols-1">
              {featured.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
