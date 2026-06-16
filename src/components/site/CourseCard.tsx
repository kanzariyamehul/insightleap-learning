import { Link } from "@tanstack/react-router";
import { Star, Clock, Users } from "lucide-react";
import type { Course } from "@/lib/site-data";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card-elevated card-elevated-hover group overflow-hidden">
      <div className={`relative h-44 bg-gradient-to-br ${course.gradient}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_60%)]" />
        <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {course.category}
        </div>
        <div className="absolute bottom-4 left-4 text-5xl drop-shadow">{course.emoji}</div>
        <div className="absolute bottom-4 right-4 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {course.level}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.duration}</span>
          <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {course.students.toLocaleString()}+</span>
          <span className="inline-flex items-center gap-1 text-accent"><Star className="h-3.5 w-3.5 fill-current" /> {course.rating}</span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-5">
          <div>
            <div className="font-display text-xl font-bold text-foreground">₹{course.price.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">One-time</div>
          </div>
          <Link
            to="/courses/$slug"
            params={{ slug: course.slug }}
            className="rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition hover:bg-primary hover:text-primary-foreground"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
