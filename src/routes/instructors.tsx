import { createFileRoute } from "@tanstack/react-router";
import { Twitter, Linkedin, Github } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { instructors } from "@/lib/site-data";

export const Route = createFileRoute("/instructors")({
  head: () => ({
    meta: [
      { title: "Instructors — EduVerse Academy" },
      { name: "description", content: "Meet 100+ industry-leading instructors teaching at EduVerse." },
      { property: "og:title", content: "Instructors — EduVerse Academy" },
      { property: "og:description", content: "World-class educators with real industry experience." },
    ],
  }),
  component: InstructorsPage,
});

function InstructorsPage() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-16 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Faculty</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">Learn from the best in the industry</h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Our instructors are working professionals shipping at top companies — they teach what they actually do.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((i) => (
            <article key={i.name} className="card-elevated card-elevated-hover group overflow-hidden text-center">
              <div className={`relative h-44 bg-gradient-to-br ${i.color}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent_60%)]" />
                <div className="absolute inset-x-0 -bottom-10 flex justify-center">
                  <div className={`grid h-20 w-20 place-items-center rounded-full border-4 border-background bg-gradient-to-br ${i.color} text-2xl font-bold text-white shadow-lg`}>
                    {i.initials}
                  </div>
                </div>
              </div>
              <div className="p-6 pt-14">
                <h3 className="font-display text-lg font-semibold">{i.name}</h3>
                <p className="text-sm text-primary">{i.subject}</p>
                <p className="mt-1 text-xs text-muted-foreground">{i.experience} experience</p>
                <p className="mt-3 text-sm text-muted-foreground">{i.bio}</p>
                <div className="mt-5 flex justify-center gap-2">
                  {[Twitter, Linkedin, Github].map((Icon, k) => (
                    <a key={k} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground/70 transition hover:border-primary/40 hover:text-primary">
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
