import { cn } from "@/lib/utils"

const spacingScale = [
  { name: "xs", value: "4px", tw: "gap-1 / p-1", usage: "Icon-to-label, inline elements" },
  { name: "sm", value: "8px", tw: "gap-2 / p-2", usage: "Related items in a group, tag padding" },
  { name: "md", value: "16px", tw: "gap-4 / p-4", usage: "Card padding, form field spacing" },
  { name: "lg", value: "24px", tw: "gap-6 / p-6", usage: "Section padding, card inner spacing" },
  { name: "xl", value: "32px", tw: "gap-8 / p-8", usage: "Between major sections" },
  { name: "2xl", value: "48px", tw: "gap-12 / p-12", usage: "Page sections, hero spacing" },
  { name: "3xl", value: "64px", tw: "gap-16 / p-16", usage: "Top-level page separators" },
]

export function SectionSpacing() {
  return (
    <section id="spacing" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Spacing & Layout</h2>
        <p className="max-w-2xl text-muted-foreground">
          Consistent spacing creates rhythm and hierarchy. Use the Tailwind spacing scale
          exclusively. Prefer gap for flex/grid layouts, padding for container interiors.
        </p>
      </div>

      {/* Spacing Scale */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Spacing Scale</h3>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Value
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Tailwind
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Visual
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground lg:table-cell">
                  Usage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {spacingScale.map((s) => (
                <tr key={s.name} className="bg-background">
                  <td className="px-4 py-3 font-mono text-sm font-medium text-foreground">{s.name}</td>
                  <td className="px-4 py-3 font-mono text-sm text-muted-foreground">{s.value}</td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
                      {s.tw}
                    </code>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <div
                      className="h-3 rounded bg-primary/40"
                      style={{ width: s.value }}
                    />
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground lg:table-cell">
                    {s.usage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Layout Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Layout Patterns</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Search Results Layout */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Search Results (List View)</h4>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="space-y-3">
                <div className="h-8 rounded bg-secondary" />
                <div className="flex gap-4">
                  <div className="w-48 shrink-0 space-y-3">
                    <div className="h-6 rounded bg-muted" />
                    <div className="h-6 rounded bg-muted" />
                    <div className="h-6 rounded bg-muted" />
                    <div className="h-6 rounded bg-muted" />
                  </div>
                  <div className="flex-1 space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "flex items-center gap-4 rounded-lg border border-border p-3",
                          i === 1 && "border-primary/30 bg-primary/5"
                        )}
                      >
                        <div className="h-10 w-10 rounded bg-muted" />
                        <div className="flex-1 space-y-1">
                          <div className="h-3 w-32 rounded bg-muted" />
                          <div className="h-2 w-48 rounded bg-muted/60" />
                        </div>
                        <div className="text-right">
                          <div className="h-4 w-16 rounded bg-primary/20" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Sidebar filters (w-48 to w-64) + flex-1 results list.
                Use gap-4 between filter and results, gap-2 between result cards.
              </p>
            </div>
          </div>

          {/* Comparison Layout */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Comparison Table</h4>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-6 rounded bg-secondary" />
                  <div className="h-6 rounded bg-primary/10" />
                  <div className="h-6 rounded bg-primary/10" />
                  <div className="h-6 rounded bg-primary/10" />
                </div>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="grid grid-cols-4 gap-2">
                    <div className="h-5 rounded bg-muted/60" />
                    <div className="h-5 rounded bg-muted/30" />
                    <div className="h-5 rounded bg-muted/30" />
                    <div className={cn("h-5 rounded", i === 2 ? "bg-primary/20" : "bg-muted/30")} />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Fixed first column for labels, scrollable flight columns.
                Highlight the best-value column with primary/10 bg.
              </p>
            </div>
          </div>

          {/* Dashboard Layout */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Dashboard / Tracker</h4>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-14 rounded-lg border border-border bg-muted/30 p-2">
                      <div className="h-2 w-10 rounded bg-muted" />
                      <div className="mt-1 h-4 w-8 rounded bg-primary/20" />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <div className="h-32 flex-1 rounded-lg border border-border bg-muted/20" />
                  <div className="h-32 w-1/3 rounded-lg border border-border bg-muted/20" />
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                KPI row (grid-cols-4) + main content area with sidebar widget.
                Use gap-2 for KPIs, gap-3 for main panels.
              </p>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Mobile Stack</h4>
            <div className="mx-auto w-48 rounded-lg border border-border bg-card p-3">
              <div className="space-y-2">
                <div className="h-6 rounded bg-secondary" />
                <div className="h-20 rounded bg-muted/30" />
                {[1, 2].map((i) => (
                  <div key={i} className="rounded-lg border border-border p-2">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-12 rounded bg-muted" />
                      <div className="h-3 w-8 rounded bg-primary/20" />
                    </div>
                    <div className="mt-1 h-2 w-full rounded bg-muted/40" />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Full-width stack, no sidebar.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Border Radius */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Border Radius</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "None", cls: "rounded-none", usage: "Table cells, dividers" },
            { name: "Small", cls: "rounded-md", usage: "Badges, tags, chips" },
            { name: "Default", cls: "rounded-lg", usage: "Cards, inputs, buttons" },
            { name: "Full", cls: "rounded-full", usage: "Avatars, pills, toggles" },
          ].map((r) => (
            <div key={r.name} className="rounded-lg border border-border bg-card p-4">
              <div className={cn("mb-3 h-16 bg-primary/20 border border-primary/30", r.cls)} />
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              <code className="text-xs font-mono text-primary">{r.cls}</code>
              <p className="mt-1 text-xs text-muted-foreground">{r.usage}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
