"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function KpiCards() {
  const kpis = [
    { label: "Lowest Price", value: "$265", change: "-12%", trend: "down", good: true },
    { label: "Avg. Price", value: "$342", change: "+3%", trend: "up", good: false },
    { label: "Results Found", value: "54", change: null, trend: null, good: null },
    { label: "Fastest Route", value: "5h 12m", change: null, trend: null, good: null },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <div key={kpi.label} className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {kpi.label}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <p className="font-mono text-2xl font-bold text-foreground">{kpi.value}</p>
            {kpi.change && (
              <span
                className={cn(
                  "mb-1 font-mono text-xs font-medium",
                  kpi.good ? "text-[hsl(var(--success))]" : "text-destructive"
                )}
              >
                {kpi.change}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function ComparisonTable() {
  const flights = [
    {
      airline: "AA",
      name: "American",
      dep: "14:35",
      arr: "17:07",
      dur: "5h 32m",
      stops: "Non-stop",
      price: "$342",
      best: false,
    },
    {
      airline: "DL",
      name: "Delta",
      dep: "06:00",
      arr: "08:45",
      dur: "5h 45m",
      stops: "Non-stop",
      price: "$312",
      best: false,
    },
    {
      airline: "B6",
      name: "JetBlue",
      dep: "09:30",
      arr: "12:10",
      dur: "5h 40m",
      stops: "Non-stop",
      price: "$265",
      best: true,
    },
    {
      airline: "UA",
      name: "United",
      dep: "16:20",
      arr: "21:55",
      dur: "8h 35m",
      stops: "1 stop (ORD)",
      price: "$287",
      best: false,
    },
  ]

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Airline
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Departure
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Arrival
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Duration
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Stops
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {flights.map((f) => (
              <tr
                key={f.airline}
                className={cn(
                  "transition-colors hover:bg-secondary/50",
                  f.best && "bg-primary/5"
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded bg-secondary text-[10px] font-bold text-foreground">
                      {f.airline}
                    </div>
                    <span className="text-sm font-medium text-foreground">{f.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-sm text-foreground">{f.dep}</td>
                <td className="px-4 py-3 font-mono text-sm text-foreground">{f.arr}</td>
                <td className="px-4 py-3 font-mono text-sm text-muted-foreground">{f.dur}</td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "text-sm",
                    f.stops === "Non-stop" ? "text-[hsl(var(--success))]" : "text-muted-foreground"
                  )}>
                    {f.stops}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-mono text-sm font-bold text-foreground">{f.price}</span>
                    {f.best && (
                      <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] text-[10px]">
                        Best
                      </Badge>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PriceHistoryChart() {
  const data = [
    { day: "Mon", price: 342 },
    { day: "Tue", price: 318 },
    { day: "Wed", price: 295 },
    { day: "Thu", price: 310 },
    { day: "Fri", price: 385 },
    { day: "Sat", price: 420 },
    { day: "Sun", price: 365 },
  ]
  const max = Math.max(...data.map(d => d.price))
  const min = Math.min(...data.map(d => d.price))

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-foreground">Price Trend - JFK to LAX</h4>
          <p className="text-xs text-muted-foreground">Last 7 days</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Your route</span>
          </div>
          <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
            Best: Wed $295
          </Badge>
        </div>
      </div>
      <div className="relative h-48">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 flex h-full flex-col justify-between font-mono text-[10px] text-muted-foreground">
          <span>${max}</span>
          <span>${Math.round((max + min) / 2)}</span>
          <span>${min}</span>
        </div>
        {/* Chart area */}
        <div className="ml-10 flex h-full items-end gap-2">
          {data.map((d) => {
            const height = ((d.price - min + 30) / (max - min + 60)) * 100
            const isMin = d.price === min
            return (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                <span className={cn(
                  "font-mono text-[10px]",
                  isMin ? "font-bold text-[hsl(var(--success))]" : "text-muted-foreground"
                )}>
                  ${d.price}
                </span>
                <div
                  className={cn(
                    "w-full rounded-t transition-all",
                    isMin ? "bg-[hsl(var(--success))]" : "bg-primary/60"
                  )}
                  style={{ height: `${height}%` }}
                />
                <span className="font-mono text-[10px] text-muted-foreground">{d.day}</span>
              </div>
            )
          })}
        </div>
      </div>
      <Separator className="my-4" />
      <p className="text-xs text-muted-foreground">
        <strong className="text-foreground">Implementation:</strong> Use Amadeus Flight Price Analysis
        API (GET /v1/analytics/itinerary-price-metrics). Render with Recharts AreaChart.
        Highlight current-day and lowest-price points. Show tooltip on hover with exact price and date.
      </p>
    </div>
  )
}

function DataFormattingRules() {
  const rules = [
    { type: "Prices", format: "$342.00", rule: "USD prefix, 2 decimal places, font-mono, tabular-nums", token: "font-mono text-foreground" },
    { type: "Times", format: "14:35", rule: "24-hour format, no seconds, font-mono", token: "font-mono text-foreground" },
    { type: "Dates", format: "Sat, Mar 15", rule: "Abbreviated day + month + date for display", token: "text-foreground" },
    { type: "Dates (ISO)", format: "2026-03-15", rule: "ISO 8601 in API params and data attributes", token: "font-mono text-muted-foreground" },
    { type: "IATA Codes", format: "JFK", rule: "Always uppercase, font-mono, font-bold, tracking-wider", token: "font-mono font-bold tracking-wider" },
    { type: "Flight Numbers", format: "AA 1234", rule: "Carrier code + space + number, font-mono", token: "font-mono text-foreground" },
    { type: "Durations", format: "5h 32m", rule: "Hours + minutes, font-mono. No leading zeros.", token: "font-mono text-muted-foreground" },
    { type: "Distances", format: "2,475 mi", rule: "Comma-separated with unit, font-mono", token: "font-mono text-muted-foreground" },
    { type: "Percentages", format: "-12%", rule: "No space before %. Color-code: green for good, red for bad.", token: "font-mono" },
    { type: "Timestamps", format: "2 min ago", rule: "Relative for < 24h, absolute date otherwise. Always show freshness.", token: "text-xs text-muted-foreground" },
  ]

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Data Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Example</th>
              <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">Formatting Rule</th>
              <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground lg:table-cell">CSS Classes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rules.map((r) => (
              <tr key={r.type} className="bg-background">
                <td className="px-4 py-3 text-sm font-medium text-foreground">{r.type}</td>
                <td className="px-4 py-3">
                  <span className={cn("text-sm", r.token)}>{r.format}</span>
                </td>
                <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{r.rule}</td>
                <td className="hidden px-4 py-3 lg:table-cell">
                  <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">{r.token}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function import_separator() {
  return null
}

import { Separator } from "@/components/ui/separator"

export function SectionDataDisplay() {
  return (
    <section id="data-display" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Data Display</h2>
        <p className="max-w-2xl text-muted-foreground">
          Flight data is dense and time-sensitive. Every data visualization must prioritize
          scannability, accurate formatting, and clear hierarchy. All numbers use monospace.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">KPI Summary Cards</h3>
        <p className="text-sm text-muted-foreground">
          Shown at the top of search results. Provide at-a-glance summary of the
          result set. Change indicators use semantic colors.
        </p>
        <KpiCards />
      </div>

      {/* Comparison Table */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Comparison Table</h3>
        <p className="text-sm text-muted-foreground">
          Side-by-side comparison of selected flights. Best value row highlighted with
          primary/5 background. Sortable columns with aria-sort attributes.
        </p>
        <ComparisonTable />
      </div>

      {/* Price Chart */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Price History Chart</h3>
        <p className="text-sm text-muted-foreground">
          Historical price data from Amadeus Price Analysis API. Shows trend over time
          with the lowest-price day highlighted in success green.
        </p>
        <PriceHistoryChart />
      </div>

      {/* Formatting Rules */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Data Formatting Rules</h3>
        <p className="text-sm text-muted-foreground">
          Strict formatting rules ensure data consistency across the entire application.
          Deviating from these rules will create visual inconsistency and reduce trust.
        </p>
        <DataFormattingRules />
      </div>
    </section>
  )
}
