import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import CourseCard from "@/components/site/CourseCard";
import { courses, categories } from "@/lib/site-data";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — EduVerse Academy" },
      { name: "description", content: "Browse 300+ expert-led online courses across programming, data, design and business." },
      { property: "og:title", content: "Courses — EduVerse Academy" },
      { property: "og:description", content: "Find the perfect course for your goals." },
    ],
  }),
  component: CoursesPage,
});

const durations = ["All", "Under 3 Months", "3-5 Months", "6+ Months"];
const prices = ["All", "Under ₹3,000", "₹3,000 - ₹5,000", "₹5,000+"];

function CoursesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [dur, setDur] = useState("All");
  const [price, setPrice] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 9;

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (q && !c.title.toLowerCase().includes(q.toLowerCase()) && !c.category.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat !== "All" && c.category !== cat) return false;
      if (dur !== "All") {
        const months = parseInt(c.duration);
        if (dur === "Under 3 Months" && months >= 3) return false;
        if (dur === "3-5 Months" && (months < 3 || months > 5)) return false;
        if (dur === "6+ Months" && months < 6) return false;
      }
      if (price !== "All") {
        if (price === "Under ₹3,000" && c.price >= 3000) return false;
        if (price === "₹3,000 - ₹5,000" && (c.price < 3000 || c.price > 5000)) return false;
        if (price === "₹5,000+" && c.price < 5000) return false;
      }
      return true;
    });
  }, [q, cat, dur, price]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-16">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">All courses</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">Find your next skill</h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Browse {courses.length}+ courses across {categories.length} categories. Filter, search and start learning today.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-background p-3 md:grid-cols-[1fr_auto_auto_auto] md:items-center">
            <div className="flex items-center gap-2 rounded-xl bg-muted px-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
                placeholder="Search courses by name or category…"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <FilterSelect label="Category" value={cat} onChange={(v) => { setCat(v); setPage(1); }} options={["All", ...categories.map(c => c.name)]} />
            <FilterSelect label="Duration" value={dur} onChange={(v) => { setDur(v); setPage(1); }} options={durations} />
            <FilterSelect label="Price" value={price} onChange={(v) => { setPrice(v); setPage(1); }} options={prices} />
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mb-8 flex items-center justify-between text-sm text-muted-foreground">
          <div className="inline-flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> {filtered.length} courses found</div>
          <div>Page {page} of {totalPages}</div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-16 text-center">
            <p className="font-display text-xl font-semibold">No courses match those filters.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try clearing search or changing the category.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`h-10 min-w-10 rounded-full px-4 text-sm font-semibold transition ${
                  page === i + 1 ? "bg-[image:var(--gradient-primary)] text-primary-foreground" : "border border-border hover:border-primary/40"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="flex items-center gap-2 rounded-xl bg-muted px-4 py-3 text-sm">
      <span className="text-muted-foreground">{label}:</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-transparent font-medium outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
