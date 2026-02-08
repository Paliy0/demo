import { Badge } from "@/components/ui/badge"

export function SectionOverview() {
  return (
    <section id="overview" className="space-y-10">
      {/* Hero */}
      <div className="space-y-6">
        <Badge variant="outline" className="border-primary/30 text-primary">
          Design System v2.0
        </Badge>
        <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground lg:text-6xl">
          SkyTrack
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          The comprehensive design guide for building a world-class flight tracker and
          comparator. This document is the single source of truth for every visual decision --
          from color tokens to page layouts to API data mapping. Built to compete with
          Google Flights.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Sections", value: "15" },
          { label: "Screen Mockups", value: "4" },
          { label: "Components", value: "30+" },
          { label: "API Endpoints", value: "8" },
          { label: "Design Tokens", value: "50+" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-border bg-card p-4">
            <p className="font-mono text-2xl font-bold text-primary">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Framework", value: "Next.js 16", detail: "App Router + Server Components" },
          { label: "Data Source", value: "Amadeus API", detail: "Self-Service APIs + OAuth2" },
          { label: "UI Library", value: "shadcn/ui", detail: "Radix primitives + Tailwind" },
          { label: "Theme", value: "Dark-first", detail: "Teal primary on deep navy" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-border bg-card p-5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-1 text-base font-bold text-foreground">{item.value}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Design Principles */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-5 text-lg font-semibold text-foreground">Design Principles</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Data-Dense, Not Cluttered",
              description:
                "Show maximum useful information per screen. Use hierarchy, spacing, and color to separate data layers rather than hiding content behind interactions.",
            },
            {
              title: "Trust Through Precision",
              description:
                "Flight data demands accuracy. Use monospace for prices, times, and codes. Always show data freshness timestamps. Never round or approximate critical values.",
            },
            {
              title: "Speed as a Feature",
              description:
                "Skeleton screens for every data load. Optimistic updates for user actions. Pre-fetch adjacent routes. Target sub-200ms perceived load times.",
            },
            {
              title: "Comparison-First",
              description:
                "Every flight result should be instantly comparable. Use consistent column widths, aligned price positions, and color-coded value indicators.",
            },
            {
              title: "Progressive Disclosure",
              description:
                "Surface the 4 key data points (price, time, duration, stops) first. Reveal airline details, baggage, seat class, and layover info on expansion.",
            },
            {
              title: "Accessible by Default",
              description:
                "WCAG 2.1 AA minimum. All interactive elements have focus states. Color is never the only differentiator. Screen reader announcements for live flight updates.",
            },
          ].map((principle) => (
            <div key={principle.title} className="space-y-2">
              <h4 className="font-semibold text-foreground">{principle.title}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Guide Structure */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">How to Use This Guide</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "1", label: "Foundation", description: "Colors, typography, icons, spacing, and motion. Set up your theme first." },
            { step: "2", label: "Patterns", description: "Components, flight cards, search, data display, and maps. The building blocks." },
            { step: "3", label: "Screens", description: "Interactive mockups of all 4 core screens. The source of truth for layout." },
            { step: "4", label: "Engineering", description: "Amadeus API mapping, responsive breakpoints, and accessibility checklist." },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-border p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                {s.step}
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground">{s.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
