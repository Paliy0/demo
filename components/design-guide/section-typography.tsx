export function SectionTypography() {
  return (
    <section id="typography" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Typography</h2>
        <p className="max-w-2xl text-muted-foreground">
          Two font families: Inter for UI and body text, JetBrains Mono for data, prices,
          flight codes, and timestamps. This dual-font approach creates a clear visual hierarchy
          between readable content and precise data.
        </p>
      </div>

      {/* Font Families */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Primary / UI Font
          </p>
          <p className="mt-2 font-sans text-4xl font-bold text-foreground">Inter</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Used for headings, body text, labels, and all UI copy. Clean geometric sans-serif
            with excellent readability at all sizes.
          </p>
          <div className="mt-4 space-y-1 border-t border-border pt-4">
            <p className="font-sans text-sm font-light text-foreground">Light 300 - Subtle labels</p>
            <p className="font-sans text-sm font-normal text-foreground">Regular 400 - Body text</p>
            <p className="font-sans text-sm font-medium text-foreground">Medium 500 - Emphasis</p>
            <p className="font-sans text-sm font-semibold text-foreground">Semibold 600 - Subheadings</p>
            <p className="font-sans text-sm font-bold text-foreground">Bold 700 - Headings</p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Data / Mono Font
          </p>
          <p className="mt-2 font-mono text-4xl font-bold text-foreground">JetBrains Mono</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Used for prices, times, IATA codes, flight numbers, durations, and all
            machine-readable data. Tabular figures ensure perfect column alignment.
          </p>
          <div className="mt-4 space-y-1 border-t border-border pt-4">
            <p className="font-mono text-sm font-normal text-foreground">Regular 400 - Data values</p>
            <p className="font-mono text-sm font-medium text-foreground">Medium 500 - Highlighted data</p>
            <p className="font-mono text-sm font-bold text-foreground">Bold 700 - Key prices</p>
          </div>
        </div>
      </div>

      {/* Type Scale */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Type Scale</h3>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Element
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Class
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Size
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Preview
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { element: "Page Title", cls: "text-5xl font-bold tracking-tight", size: "48px", preview: "Find Your Flight" },
                { element: "Section Heading", cls: "text-3xl font-bold tracking-tight", size: "30px", preview: "Price Comparison" },
                { element: "Card Heading", cls: "text-xl font-semibold", size: "20px", preview: "JFK to LAX" },
                { element: "Subheading", cls: "text-lg font-semibold", size: "18px", preview: "Flight Details" },
                { element: "Body Large", cls: "text-base leading-relaxed", size: "16px", preview: "Showing 24 results for your search" },
                { element: "Body", cls: "text-sm leading-relaxed", size: "14px", preview: "Includes 1 checked bag per passenger" },
                { element: "Caption", cls: "text-xs text-muted-foreground", size: "12px", preview: "Last updated 2 min ago" },
                { element: "Price (Mono)", cls: "font-mono text-2xl font-bold", size: "24px", preview: "$342.00" },
                { element: "Flight Code", cls: "font-mono text-sm font-medium", size: "14px", preview: "AA 1234" },
                { element: "IATA Code", cls: "font-mono text-lg font-bold tracking-wider", size: "18px", preview: "JFK" },
                { element: "Time", cls: "font-mono text-base", size: "16px", preview: "14:35" },
              ].map((row) => (
                <tr key={row.element} className="bg-background">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{row.element}</td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
                      {row.cls}
                    </code>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{row.size}</td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <span className={row.cls}>{row.preview}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Usage Rules */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">When to Use Mono</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-primary">Always Mono</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Prices: <span className="font-mono text-foreground">$342.00</span></li>
              <li>Times: <span className="font-mono text-foreground">14:35</span></li>
              <li>IATA codes: <span className="font-mono text-foreground">JFK, LAX</span></li>
              <li>Flight numbers: <span className="font-mono text-foreground">AA 1234</span></li>
              <li>Durations: <span className="font-mono text-foreground">5h 32m</span></li>
              <li>Dates: <span className="font-mono text-foreground">2026-02-08</span></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-primary">Always Sans</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Headings and titles</li>
              <li>Body paragraphs</li>
              <li>Button labels</li>
              <li>Navigation items</li>
              <li>Form labels</li>
              <li>Descriptions and help text</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-primary">Contextual</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Airport names: Sans (JFK is mono, but "John F. Kennedy" is sans)</li>
              <li>Airline names: Sans</li>
              <li>Seat labels: Mono</li>
              <li>Terminal/Gate: Mono</li>
              <li>Baggage allowance numbers: Mono</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
