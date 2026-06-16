import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Play, Sparkles, Award, Clock, Users, Briefcase, MessageSquare, ChevronLeft, ChevronRight, Star, CheckCircle2 } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import CourseCard from "@/components/site/CourseCard";
import Counter from "@/components/site/Counter";
import { courses, categories, testimonials } from "@/lib/site-data";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduVerse Academy — Learn Today, Lead Tomorrow" },
      { name: "description", content: "Modern online learning platform with 300+ expert-led courses in programming, data science, design, AI/ML, business and marketing." },
      { property: "og:title", content: "EduVerse Academy — Learn Today, Lead Tomorrow" },
      { property: "og:description", content: "Unlock your potential with expert-led online courses." },
    ],
  }),
  component: Home,
});

const stats = [
  { value: 15000, suffix: "+", label: "Students Learning" },
  { value: 300, suffix: "+", label: "Live Courses" },
  { value: 100, suffix: "+", label: "Expert Trainers" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
];

const whyUs = [
  { icon: Award, title: "Expert Faculty", desc: "Learn from industry leaders with decades of real-world experience." },
  { icon: Clock, title: "Flexible Learning", desc: "Self-paced and live cohorts that fit around your life and work." },
  { icon: CheckCircle2, title: "Recognized Certificates", desc: "Industry-recognized certificates to showcase your achievements." },
  { icon: Briefcase, title: "Live Projects", desc: "Ship real production work that makes your portfolio stand out." },
  { icon: Sparkles, title: "Placement Support", desc: "Dedicated career coaches and a hiring partner network." },
  { icon: MessageSquare, title: "Community Access", desc: "Join 15,000+ learners in our private community and study groups." },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" width={1920} height={1080} className="h-full w-full object-cover opacity-20 dark:opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>
        <div className="absolute -top-32 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[image:var(--gradient-hero)] opacity-20 blur-[120px]" />

        <div className="container-page grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> New cohort starts every Monday
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Learn Today, <br />
              <span className="gradient-text">Lead Tomorrow</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Unlock your potential with expert-led online courses in programming,
              design, data and AI — built around real projects and real outcomes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses" className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition hover:shadow-[var(--shadow-glow)]">
                Explore Courses
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <button className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/40">
                <Play className="h-4 w-4 text-primary" /> Free Demo
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {["from-indigo-500 to-cyan-400","from-fuchsia-500 to-pink-500","from-amber-400 to-rose-500","from-emerald-400 to-cyan-500"].map((g,i)=>(
                  <div key={i} className={`h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br ${g}`} />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({length:5}).map((_,i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}
                </div>
                <p className="text-xs text-muted-foreground">Rated 4.9/5 by 12,400+ learners</p>
              </div>
            </div>
          </div>

          {/* Floating preview cards */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square">
              <div className="absolute inset-0 rounded-[2rem] bg-[image:var(--gradient-hero)] opacity-90 shadow-[var(--shadow-elegant)]" />
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)]" />

              <div className="absolute left-6 top-10 w-64 rounded-2xl bg-background/95 p-4 shadow-[var(--shadow-elegant)] backdrop-blur animate-float">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-xl">🚀</div>
                  <div>
                    <div className="text-sm font-semibold">Full Stack Web Dev</div>
                    <div className="text-xs text-muted-foreground">85% complete</div>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[85%] rounded-full bg-[image:var(--gradient-primary)]" />
                </div>
              </div>

              <div className="absolute bottom-10 right-6 w-60 rounded-2xl bg-background/95 p-4 shadow-[var(--shadow-elegant)] backdrop-blur animate-float [animation-delay:1.5s]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">This week</span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">+24%</span>
                </div>
                <div className="mt-2 font-display text-2xl font-bold">12h 40m</div>
                <div className="text-xs text-muted-foreground">Learning time</div>
                <div className="mt-3 flex items-end gap-1">
                  {[40,60,30,80,55,90,70].map((h,i)=>(
                    <div key={i} className="w-3 rounded-sm bg-[image:var(--gradient-primary)]" style={{height: `${h*0.4}px`}} />
                  ))}
                </div>
              </div>

              <div className="absolute left-1/2 top-1/2 w-44 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-background/95 p-4 text-center shadow-[var(--shadow-elegant)] backdrop-blur">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[image:var(--gradient-accent)] text-white">
                  <Award className="h-6 w-6" />
                </div>
                <div className="mt-2 text-sm font-semibold">Certificate Earned</div>
                <div className="text-xs text-muted-foreground">React Patterns</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-page -mt-6 pb-20">
        <div className="grid gap-4 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)] md:grid-cols-4 md:p-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:border-r md:border-border md:last:border-0">
              <div className="font-display text-3xl font-bold gradient-text md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="container-page py-20">
        <SectionHeader eyebrow="Featured" title="Hand-picked courses" subtitle="The most loved learning paths on EduVerse this season." action={{ to: "/courses", label: "Browse all" }} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <SectionHeader eyebrow="Categories" title="Popular learning tracks" subtitle="Find the right path for your goals." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.name}
                to="/courses"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-muted text-2xl transition group-hover:bg-[image:var(--gradient-primary)]">
                    <span className="transition group-hover:scale-110">{c.emoji}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                    <p className="text-xs text-muted-foreground">{c.count} courses</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="container-page py-20">
        <SectionHeader eyebrow="Why EduVerse" title="Built for serious learners" subtitle="Everything you need to learn, build and grow your career." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((f) => (
            <div key={f.title} className="card-elevated card-elevated-hover p-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL SLIDER */}
      <TestimonialSlider />

      {/* CTA */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[image:var(--gradient-hero)] p-10 text-center text-white shadow-[var(--shadow-elegant)] md:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
              Start your learning journey today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/80">
              Join 15,000+ students building skills that matter. New cohorts every Monday.
            </p>
            <Link to="/courses" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-primary shadow-lg transition hover:scale-105">
              Enroll Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: { to: string; label: string } }) {
  return (
    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </span>
        )}
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>}
      </div>
      {action && (
        <Link to={action.to} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold transition hover:border-primary/40 hover:text-primary">
          {action.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function TestimonialSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, []);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const t = testimonials[i];

  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <SectionHeader eyebrow="Success stories" title="Loved by learners worldwide" subtitle="Real outcomes from people just like you." />
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-border bg-background p-8 shadow-[var(--shadow-soft)] md:p-14">
          <div key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex gap-1 text-accent">
              {Array.from({length:t.rating}).map((_,k)=>(<Star key={k} className="h-5 w-5 fill-current" />))}
            </div>
            <blockquote className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              "{t.quote}"
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className={`grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br ${t.color} font-bold text-white`}>
                {t.initials}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button key={k} onClick={() => setI(k)} aria-label={`Go to ${k+1}`} className={`h-2 rounded-full transition-all ${k===i ? "w-8 bg-primary" : "w-2 bg-border"}`} />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={prev} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary/40"><ChevronLeft className="h-4 w-4" /></button>
              <button onClick={next} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary/40"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
