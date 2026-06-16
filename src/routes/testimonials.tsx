import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — EduVerse Academy" },
      { name: "description", content: "Real success stories from EduVerse learners around the world." },
      { property: "og:title", content: "Testimonials — EduVerse Academy" },
      { property: "og:description", content: "Hear from learners who transformed their careers with EduVerse." },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const all = [...testimonials, ...testimonials.map(t => ({ ...t, name: t.name + " " }))];
  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-16 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Success Stories</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">Loved by learners worldwide</h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Real outcomes. Real careers. Real people who showed up and put in the work.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {all.map((t, i) => (
            <article key={i} className="card-elevated card-elevated-hover p-6">
              <div className="flex gap-1 text-accent">
                {Array.from({length:t.rating}).map((_,k)=>(<Star key={k} className="h-4 w-4 fill-current" />))}
              </div>
              <p className="mt-3 text-foreground/85">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.color} font-bold text-white`}>{t.initials}</div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
