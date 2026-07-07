import { company } from "@/data/projects";

export function About() {
  return (
    <section id="about" className="border-t border-card-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-saffron">
            About
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About SathsServices
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted">{company.intro}</p>
            <p className="leading-relaxed text-muted">{company.mission}</p>
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-8">
            <h3 className="mb-6 text-lg font-semibold">Company Overview</h3>
            <dl className="space-y-4">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted">
                  Company
                </dt>
                <dd className="mt-1 font-medium">{company.name}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted">
                  Founder
                </dt>
                <dd className="mt-1 font-medium">Sathya Davuluri</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted">
                  Role
                </dt>
                <dd className="mt-1 font-medium">{company.role}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted">
                  Location
                </dt>
                <dd className="mt-1 font-medium">{company.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted">
                  Services
                </dt>
                <dd className="mt-1 font-medium">{company.focusAreas}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
