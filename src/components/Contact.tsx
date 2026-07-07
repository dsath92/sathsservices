import { Mail, MapPin } from "lucide-react";
import { company } from "@/data/projects";

export function Contact() {
  return (
    <section id="contact" className="border-t border-card-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-card-border bg-card p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-saffron">
                Contact
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get in Touch
              </h2>
              <p className="mt-4 text-muted">
                Looking for a freelance AI developer or full-stack engineer?
                Reach out for custom software solutions, project collaboration,
                or AI Developer opportunities.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-4 rounded-xl border border-card-border p-4 transition-colors hover:border-saffron/40"
              >
                <div className="rounded-lg bg-saffron/10 p-3 text-saffron">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <p className="font-medium">{company.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-card-border p-4">
                <div className="rounded-lg bg-saffron/10 p-3 text-saffron">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    Location
                  </p>
                  <p className="font-medium">{company.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
