import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Clock, Users, Star, Award, ArrowLeft, CheckCircle2 } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { courses, instructors, testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.course.title ?? "Course"} — EduVerse` },
      { name: "description", content: loaderData?.course.description ?? "Course details" },
      { property: "og:title", content: `${loaderData?.course.title ?? "Course"} — EduVerse` },
      { property: "og:description", content: loaderData?.course.description ?? "Course details" },
    ],
  }),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-page py-32 text-center">
        <h1 className="font-display text-3xl font-bold">Course not found</h1>
        <Link to="/courses" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Browse courses</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="container-page py-32 text-center">
        <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
  component: CourseDetails,
});

function CourseDetails() {
  const { course } = Route.useLoaderData();
  const instructor = instructors.find((i) => i.name === course.instructor) ?? instructors[0];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SiteLayout>
      {/* BANNER */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${course.gradient}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.25),transparent_60%)]" />
        <div className="container-page relative py-20 text-white md:py-24">
          <Link to="/courses" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All courses
          </Link>
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">{course.category}</span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">{course.title}</h1>
              <p className="mt-4 max-w-2xl text-lg text-white/85">{course.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {course.duration}</span>
                <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> {course.students.toLocaleString()}+ students</span>
                <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-current" /> {course.rating} rating</span>
                <span className="inline-flex items-center gap-1.5"><Award className="h-4 w-4" /> Certificate included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            {/* Overview */}
            <Section title="Overview">
              <p className="text-base leading-relaxed text-muted-foreground">
                {course.description} This {course.level.toLowerCase()}-friendly program runs for {course.duration.toLowerCase()} with live mentor sessions, hands-on projects and a dedicated career track. You'll join a cohort of motivated learners and ship work that goes straight into your portfolio.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Live mentor sessions","Hands-on capstone project","Industry-recognized certificate","Lifetime course access","Private community","Placement support"].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {p}
                  </li>
                ))}
              </ul>
            </Section>

            {/* Curriculum accordion */}
            <Section title="Curriculum">
              <div className="space-y-3">
                {course.curriculum.map((m: { title: string; lessons: string[] }, i: number) => (
                  <div key={m.title} className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-sm font-bold text-primary">{i+1}</span>
                        {m.title}
                      </span>
                      <ChevronDown className={`h-5 w-5 text-muted-foreground transition ${open===i ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`grid transition-all duration-300 ${open===i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <ul className="space-y-2 border-t border-border px-5 py-4 text-sm text-muted-foreground">
                          {m.lessons.map((l: string) => (
                            <li key={l} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> {l}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Instructor */}
            <Section title="Your Instructor">
              <div className="flex items-center gap-5 rounded-2xl border border-border bg-surface p-6">
                <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${instructor.color} font-bold text-white text-2xl`}>
                  {instructor.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{instructor.name}</h3>
                  <p className="text-sm text-primary">{instructor.subject} · {instructor.experience}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{instructor.bio}</p>
                </div>
              </div>
            </Section>

            {/* Reviews */}
            <Section title="Student Reviews">
              <div className="grid gap-4 md:grid-cols-2">
                {testimonials.slice(0,4).map((t) => (
                  <div key={t.name} className="rounded-2xl border border-border bg-surface p-6">
                    <div className="flex gap-1 text-accent">
                      {Array.from({length:t.rating}).map((_,k)=>(<Star key={k} className="h-4 w-4 fill-current" />))}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">"{t.quote}"</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${t.color} text-sm font-bold text-white`}>{t.initials}</div>
                      <div>
                        <div className="text-sm font-semibold">{t.name}</div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          {/* Sticky enroll card */}
          <aside>
            <div className="sticky top-28 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-end gap-2">
                <div className="font-display text-4xl font-extrabold gradient-text">₹{course.price.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground line-through">₹{(course.price * 1.6).toFixed(0)}</div>
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-600">Save 40% — limited time</p>

              <form onSubmit={(e) => { e.preventDefault(); alert("Enrolment received — we'll be in touch!"); }} className="mt-5 space-y-3">
                <input required type="text" placeholder="Full name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
                <input required type="email" placeholder="Email address" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
                <input required type="tel" placeholder="Phone number" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
                <button className="w-full rounded-xl bg-[image:var(--gradient-primary)] py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-elegant)]">
                  Enroll Now
                </button>
              </form>

              <div className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {course.duration} · {course.level}</div>
                <div className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> {course.students.toLocaleString()}+ enrolled</div>
                <div className="flex items-center gap-2"><Award className="h-4 w-4 text-primary" /> Certificate of completion</div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
