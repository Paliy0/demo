import { Badge } from "@/components/ui/badge"

const breakpoints = [
  { name: "Mobile", prefix: "default", range: "0 - 639px", columns: "1", nav: "Bottom bar", search: "Stacked, full-width" },
  { name: "Tablet", prefix: "sm:", range: "640 - 767px", columns: "1-2", nav: "Bottom bar", search: "2-column grid" },
  { name: "Tablet Landscape", prefix: "md:", range: "768 - 1023px", columns: "2", nav: "Top header", search: "Inline row" },
  { name: "Desktop", prefix: "lg:", range: "1024 - 1279px", columns: "3-4", nav: "Top header", search: "Inline with sidebar" },
  { name: "Wide", prefix: "xl:", range: "1280px+", columns: "4+", nav: "Top header + sidebar", search: "Full inline bar" },
]

const componentAdaptations = [
  {
    component: "Search Bar",
    mobile: "Stacked fields, full-width button. Trip type in horizontal scroll.",
    desktop: "Single-row with inline fields, swap button, and search CTA.",
  },
  {
    component: "Flight Card",
    mobile: "Full-width stack. Route timeline stacks vertically. Price at top-right.",
    desktop: "Horizontal layout. Route timeline inline. Amenities visible in footer.",
  },
  {
    component: "Filter Panel",
    mobile: "Bottom sheet (Sheet component). Button to open. Overlay with apply/reset.",
    desktop: "Left sidebar (w-64). Always visible. Sticky positioning.",
  },
  {
    component: "Comparison Table",
    mobile: "Horizontal scroll with sticky first column. Max 2 flights visible.",
    desktop: "Full table with all flights visible. Sortable column headers.",
  },
  {
    component: "Price Chart",
    mobile: "Full-width, reduced height (h-32). Tap for tooltip. No axis labels on small screens.",
    desktop: "Full height (h-48). Hover tooltip. Full axis labels and legend.",
  },
  {
    component: "Flight Tracker Map",
    mobile: "Full-screen takeover. Simplified controls. Panel slides up from bottom.",
    desktop: "Inline with info panel on the side. Full controls. Multiple flights.",
  },
]

export function SectionResponsive() {
  return (
    <section id="responsive" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Responsive Design</h2>
        <p className="max-w-2xl text-muted-foreground">
          Mobile-first approach. Design for the smallest screen first, then enhance
          for larger breakpoints. Flight search is a heavily mobile use case -- travelers
          search on the go.
        </p>
      </div>

      {/* Breakpoint Table */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Breakpoints</h3>
        <div className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Prefix</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Range</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">Grid</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground md:table-cell">Navigation</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground lg:table-cell">Search</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {breakpoints.map((bp) => (
                  <tr key={bp.name} className="bg-background">
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{bp.name}</td>
                    <td className="px-4 py-3">
                      <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">{bp.prefix}</code>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{bp.range}</td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{bp.columns}</td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">{bp.nav}</td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground lg:table-cell">{bp.search}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Component Adaptation */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Component Adaptation Rules</h3>
        <div className="space-y-3">
          {componentAdaptations.map((ca) => (
            <div key={ca.component} className="rounded-xl border border-border bg-card p-5">
              <h4 className="font-semibold text-foreground">{ca.component}</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">Mobile</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{ca.mobile}</p>
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Badge className="border-0 bg-primary/15 text-primary text-[10px]">Desktop</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{ca.desktop}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Page Structure Code */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Page Structure Template</h3>
        <div className="rounded-lg bg-background p-4">
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground">
{`// app/flights/page.tsx
<main className="min-h-screen bg-background">
  {/* Header - sticky on all screens */}
  <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
      {/* Logo + nav items */}
    </nav>
  </header>

  {/* Search Section */}
  <section className="border-b border-border bg-card px-4 py-6 lg:py-8">
    <div className="mx-auto max-w-5xl">
      <SearchBar />
    </div>
  </section>

  {/* Results Area */}
  <div className="mx-auto max-w-7xl px-4 py-6">
    {/* KPI Summary */}
    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <KpiCard />
    </div>

    {/* Sort Bar */}
    <SortBar className="mb-4" />

    {/* Main Content: Filters + Results */}
    <div className="flex gap-6">
      {/* Sidebar Filters - hidden on mobile */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <FilterPanel />
      </aside>

      {/* Results List */}
      <div className="flex-1 space-y-3">
        <FlightCard />
        {/* ... */}
      </div>
    </div>
  </div>

  {/* Mobile: Bottom sheet filter + bottom nav */}
  <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden">
    <MobileFilterBar />
    <MobileBottomNav />
  </div>
</main>`}
          </pre>
        </div>
      </div>
    </section>
  )
}
