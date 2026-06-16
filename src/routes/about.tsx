import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Trophy, Sparkles } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — EduVerse Academy" },
      { name: "description", content: "Our story, mission and vision for the future of online learning." },
      { property: "og:title", content: "About — EduVerse Academy" },
      { property: "og:description", content: "Building the world's most loved learning platform." },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2019", title: "EduVerse founded", desc: "Started in a small studio in Bengaluru with 3 instructors and one cohort of 18 students." },
  { year: "2021", title: "1,000 students milestone", desc: "Crossed our first major milestone with cohorts running across India." },
  { year: "2023", title: "Global expansion", desc: "Launched in 12 countries with a fully remote-first cohort model." },
  { year: "2025", title: "15,000+ learners", desc: "Built one of the most loved learning communities online." },
  { year: "2026", title: "AI-first curriculum", desc: "Launched personalized AI tutors and adaptive learning paths." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-20">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Our story</span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Building the learning platform we wished existed.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            EduVerse started as a small experiment — a handful of engineers and educators
            who believed online learning could be deeply human, rigorous, and joyful all at once.
            Seven years later, we're still on that mission.
          </p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", desc: "Make world-class education accessible to anyone, anywhere — taught by practitioners actively shaping the industry." },
            { icon: Eye, title: "Our Vision", desc: "A world where the gap between curiosity and capability is measured in weeks, not years." },
          ].map((c) => (
            <div key={c.title} className="card-elevated p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Achievements</span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Numbers we're proud of</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { v: "15,000+", l: "Active learners" },
              { v: "₹120Cr+", l: "Salary uplift" },
              { v: "300+", l: "Hiring partners" },
              { v: "4.9/5", l: "Avg. rating" },
            ].map((s) => (
              <div key={s.l} className="card-elevated p-6 text-center">
                <div className="font-display text-3xl font-extrabold gradient-text">{s.v}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container-page py-20">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Journey</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">How we got here</h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <div key={t.year} className={`relative grid gap-6 md:grid-cols-2 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className={`md:text-right ${i % 2 ? "md:text-left" : ""}`}>
                  <div className="card-elevated inline-block max-w-md p-6 text-left">
                    <div className="font-display text-3xl font-extrabold gradient-text">{t.year}</div>
                    <h3 className="mt-2 font-display text-xl font-semibold">{t.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 top-6 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground md:left-1/2">
                  <Sparkles className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-white md:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Trophy className="h-3.5 w-3.5" /> Built for outcomes
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">Ready to write the next chapter with us?</h3>
            </div>
            <a href="/courses" className="rounded-full bg-white px-7 py-3 text-sm font-bold text-primary">Browse Courses</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
