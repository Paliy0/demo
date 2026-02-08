import { cn } from "@/lib/utils"

const iconCategories = [
  {
    name: "Navigation",
    icons: [
      { name: "Search", path: "M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z", usage: "Search input, search action" },
      { name: "Arrow Left", path: "M19 12H5M12 19l-7-7 7-7", usage: "Back navigation" },
      { name: "Arrow Right", path: "M5 12h14M12 5l7 7-7 7", usage: "Forward, route direction" },
      { name: "Swap", path: "M7 16l-4-4 4-4M17 8l4 4-4 4M3 12h18", usage: "Swap origin/destination" },
      { name: "Menu", path: "M3 6h18M3 12h18M3 18h18", usage: "Mobile menu toggle" },
      { name: "Close", path: "M18 6L6 18M6 6l12 12", usage: "Close modal, dismiss" },
    ],
  },
  {
    name: "Flight Specific",
    icons: [
      { name: "Plane", path: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z", usage: "Flight icon, tracking marker", fill: true },
      { name: "Clock", path: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2", usage: "Duration, time, delay" },
      { name: "Calendar", path: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z", usage: "Date selection" },
      { name: "Map Pin", path: "M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8zM12 13a3 3 0 100-6 3 3 0 000 6z", usage: "Airport location, destination" },
      { name: "Luggage", path: "M6 20V8a4 4 0 014-4h4a4 4 0 014 4v12M6 14h12M9 4v4M15 4v4M4 20h16", usage: "Baggage allowance" },
      { name: "Wifi", path: "M12 20h.01M2 8.82a15 15 0 0120 0M5 12.86a10 10 0 0114 0M8.5 16.43a5 5 0 017 0", usage: "In-flight wifi" },
    ],
  },
  {
    name: "Status & Actions",
    icons: [
      { name: "Check Circle", path: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3", usage: "On-time, confirmed, success" },
      { name: "Alert Triangle", path: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01", usage: "Delayed, warning" },
      { name: "X Circle", path: "M12 22a10 10 0 100-20 10 10 0 000 20zM15 9l-6 6M9 9l6 6", usage: "Cancelled, error" },
      { name: "Bell", path: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0", usage: "Price alerts, notifications" },
      { name: "Heart", path: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z", usage: "Save/favorite flight" },
      { name: "Share", path: "M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13", usage: "Share flight details" },
    ],
  },
  {
    name: "Data & Analytics",
    icons: [
      { name: "Trending Down", path: "M23 18l-9.5-9.5-5 5L1 6", usage: "Price decrease, good deal" },
      { name: "Trending Up", path: "M23 6l-9.5 9.5-5-5L1 18", usage: "Price increase, warning" },
      { name: "Bar Chart", path: "M12 20V10M18 20V4M6 20v-4", usage: "Price analytics" },
      { name: "Filter", path: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z", usage: "Filter toggle" },
      { name: "Sort", path: "M3 6h18M6 12h12M9 18h6", usage: "Sort options" },
      { name: "Users", path: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75", usage: "Passengers" },
    ],
  },
]

function IconPreview({
  name,
  path,
  usage,
  fill = false,
  size = 20,
}: {
  name: string
  path: string
  usage: string
  fill?: boolean
  size?: number
}) {
  return (
    <div className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background transition-colors group-hover:border-primary/20">
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill ? "currentColor" : "none"}
          stroke={fill ? "none" : "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-foreground"
        >
          <path d={path} />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-xs font-medium text-foreground">{name}</p>
        <p className="text-[10px] text-muted-foreground">{usage}</p>
      </div>
    </div>
  )
}

export function SectionIcons() {
  return (
    <section id="icons" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Icon System</h2>
        <p className="max-w-2xl text-muted-foreground">
          Use Lucide icons for consistency. All icons are stroke-based at 2px weight, except
          the plane icon which uses fill for better visibility at small sizes. Maintain
          consistent sizing: 16px for inline, 20px for buttons, 24px for standalone.
        </p>
      </div>

      {/* Sizing */}
      <div className="flex items-end gap-8 rounded-xl border border-border bg-card p-6">
        {[
          { size: 16, label: "16px", usage: "Inline with text, badges" },
          { size: 20, label: "20px", usage: "Button icons, nav items" },
          { size: 24, label: "24px", usage: "Standalone, feature icons" },
          { size: 32, label: "32px", usage: "Hero sections, empty states" },
        ].map((s) => (
          <div key={s.size} className="text-center">
            <div className="mb-2 flex h-12 items-center justify-center">
              <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="currentColor" className="text-primary">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
            <p className="font-mono text-sm font-bold text-foreground">{s.label}</p>
            <p className="text-[10px] text-muted-foreground">{s.usage}</p>
          </div>
        ))}
      </div>

      {/* Icon Library */}
      <div className="space-y-6">
        {iconCategories.map((cat) => (
          <div key={cat.name} className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">{cat.name}</h3>
            <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {cat.icons.map((icon) => (
                <IconPreview
                  key={icon.name}
                  name={icon.name}
                  path={icon.path}
                  usage={icon.usage}
                  fill={"fill" in icon ? icon.fill : false}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Icon Rules */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Icon Usage Rules</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[hsl(var(--success))]">Do</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Use consistent stroke width (2px) across all icons
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Include aria-label or sr-only text for icon-only buttons
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Use semantic colors for status icons (green check, amber warning)
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Match icon size to adjacent text size (icon-text pairing)
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-destructive">{"Don't"}</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Mix icon libraries (stick to Lucide exclusively)
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Use icons without paired text labels in primary navigation
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Scale icons arbitrarily - use the defined size scale only
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Use decorative icons that add no information
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
