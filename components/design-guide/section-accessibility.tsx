import { Badge } from "@/components/ui/badge"

export function SectionAccessibility() {
  return (
    <section id="accessibility" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Accessibility</h2>
        <p className="max-w-2xl text-muted-foreground">
          WCAG 2.1 Level AA compliance is the minimum standard. Flight information is
          critical data that must be accessible to all users, including those using
          screen readers, keyboard-only navigation, and high-contrast modes.
        </p>
      </div>

      {/* Color Contrast */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Color & Contrast</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Requirements</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  4.5:1 contrast ratio for normal text (WCAG AA)
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  3:1 contrast ratio for large text (18px+ or 14px bold)
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  3:1 for UI components and graphical objects
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Never use color alone to convey flight status
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Status Indicators (Color + Text + Icon)</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
                    On Time
                  </Badge>
                  <span className="text-xs text-muted-foreground">Color + label + checkmark icon</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="border-0 bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]">
                    Delayed 45min
                  </Badge>
                  <span className="text-xs text-muted-foreground">Color + label + clock icon</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="border-0 bg-destructive/15 text-destructive">
                    Cancelled
                  </Badge>
                  <span className="text-xs text-muted-foreground">Color + label + X icon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Keyboard Navigation</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Key
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Action
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Context
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {[
                  { key: "Tab", action: "Move focus to next interactive element", context: "Global" },
                  { key: "Shift+Tab", action: "Move focus to previous element", context: "Global" },
                  { key: "Enter", action: "Select flight / activate button", context: "Flight list" },
                  { key: "Space", action: "Toggle checkbox / expand details", context: "Filters, cards" },
                  { key: "Arrow Up/Down", action: "Navigate between flight results", context: "Flight list" },
                  { key: "Escape", action: "Close modal / dismiss popover / clear search", context: "Global" },
                  { key: "/", action: "Focus search input", context: "Global shortcut" },
                ].map((row) => (
                  <tr key={row.key}>
                    <td className="px-4 py-2">
                      <kbd className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-xs text-foreground">
                        {row.key}
                      </kbd>
                    </td>
                    <td className="px-4 py-2 text-muted-foreground">{row.action}</td>
                    <td className="px-4 py-2 text-muted-foreground">{row.context}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Screen Reader */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Screen Reader Guidelines</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">ARIA Patterns</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Flight card:</strong> role="article" with aria-label summarizing route, time, and price</p>
                <p><strong className="text-foreground">Flight list:</strong> role="feed" with aria-busy during loading</p>
                <p><strong className="text-foreground">Status updates:</strong> aria-live="polite" for flight status changes</p>
                <p><strong className="text-foreground">Price changes:</strong> aria-live="assertive" for significant price drops</p>
                <p><strong className="text-foreground">Sort controls:</strong> aria-sort on active column header</p>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">SR-Only Content</h4>
              <div className="rounded-lg bg-background p-3">
                <pre className="font-mono text-xs text-foreground">
{`{/* Flight card SR summary */}
<span className="sr-only">
  American Airlines flight AA 1234,
  departing JFK at 14:35,
  arriving LAX at 17:07,
  duration 5 hours 32 minutes,
  non-stop, $342 per person
</span>

{/* Price comparison */}
<span className="sr-only">
  Best price among 24 results
</span>`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Focus Styles */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Focus Styles</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          All interactive elements must have visible focus indicators. Use the ring utility
          with primary color. Never remove outlines without providing an alternative.
        </p>
        <div className="rounded-lg bg-background p-4">
          <pre className="font-mono text-xs text-foreground">
{`/* Default focus ring for all interactive elements */
focus-visible:ring-2 
focus-visible:ring-primary 
focus-visible:ring-offset-2 
focus-visible:ring-offset-background
focus-visible:outline-none

/* Flight card focus */
focus-within:border-primary/40
focus-within:ring-1
focus-within:ring-primary/20`}
          </pre>
        </div>
      </div>

      {/* Checklist */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Launch Checklist</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "All images have alt text describing flight/airline context",
            "Flight status uses color + text + icon (never color alone)",
            "All forms have associated labels (visible or sr-only)",
            "Tab order follows visual reading order (left to right, top to bottom)",
            "Modal and popover trap focus when open",
            "Loading states announced to screen readers (aria-busy)",
            "Error messages associated with inputs via aria-describedby",
            "Touch targets minimum 44x44px on mobile",
            "Animations respect prefers-reduced-motion",
            "Page title updates on route change for screen readers",
          ].map((item) => (
            <label key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <div className="mt-0.5 h-4 w-4 shrink-0 rounded border border-border bg-background" />
              {item}
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}
