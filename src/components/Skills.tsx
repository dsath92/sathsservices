import { allTools, toolCategories } from "@/data/projects";

export function Skills() {
  return (
    <section id="tools" className="border-t border-card-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-saffron">
            Tech Stack
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tools We Use
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Main languages, frameworks, and services used across all SathsServices
            projects — from AI backends to mobile apps and SaaS platforms.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {toolCategories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-card-border bg-card p-6"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-saffron">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool) => (
                  <span key={tool} className="tech-tag rounded-md px-2.5 py-1 text-xs">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-card-border bg-card/50 p-6">
          <p className="mb-4 text-xs font-medium uppercase tracking-wider text-muted">
            All tools at a glance ({allTools.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {allTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-card-border px-3 py-1 text-xs text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
