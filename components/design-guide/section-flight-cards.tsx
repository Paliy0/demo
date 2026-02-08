import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function FlightCardExample({ highlighted = false }: { highlighted?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 transition-colors",
        highlighted
          ? "border-primary/40 bg-primary/5"
          : "border-border bg-card hover:border-primary/20"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Airline */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-foreground">
            AA
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">American Airlines</p>
            <p className="font-mono text-xs text-muted-foreground">AA 1234</p>
          </div>
        </div>
        {/* Price */}
        <div className="text-right">
          <p className="font-mono text-xl font-bold text-foreground">$342</p>
          <p className="text-xs text-muted-foreground">per person</p>
          {highlighted && (
            <Badge className="mt-1 border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
              Best Price
            </Badge>
          )}
        </div>
      </div>

      {/* Route */}
      <div className="mt-4 flex items-center gap-4">
        <div className="text-center">
          <p className="font-mono text-lg font-bold tracking-wider text-foreground">JFK</p>
          <p className="font-mono text-sm text-foreground">14:35</p>
          <p className="text-xs text-muted-foreground">Terminal 8</p>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1">
          <p className="font-mono text-xs text-muted-foreground">5h 32m</p>
          <div className="flex w-full items-center gap-1">
            <div className="h-px flex-1 bg-border" />
            <div className="h-2 w-2 rounded-full bg-primary" />
            <div className="h-px flex-1 bg-border" />
          </div>
          <Badge variant="outline" className="text-xs">
            Non-stop
          </Badge>
        </div>
        <div className="text-center">
          <p className="font-mono text-lg font-bold tracking-wider text-foreground">LAX</p>
          <p className="font-mono text-sm text-foreground">17:07</p>
          <p className="text-xs text-muted-foreground">Terminal 4</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <div className="flex gap-3 text-xs text-muted-foreground">
          <span>Boeing 737-800</span>
          <span>1 checked bag</span>
          <span>Wi-Fi</span>
        </div>
        <Button size="sm" variant={highlighted ? "default" : "outline"}>
          Select
        </Button>
      </div>
    </div>
  )
}

function FlightCardCompact() {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-3 hover:border-primary/20">
      <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary text-xs font-bold text-foreground">
        DL
      </div>
      <div className="flex flex-1 items-center gap-4">
        <div>
          <p className="font-mono text-sm font-bold text-foreground">JFK</p>
          <p className="font-mono text-xs text-muted-foreground">06:00</p>
        </div>
        <div className="flex flex-1 flex-col items-center">
          <p className="font-mono text-xs text-muted-foreground">2h 45m</p>
          <div className="flex w-full items-center">
            <div className="h-px flex-1 bg-border" />
            <div className="mx-1 h-1.5 w-1.5 rounded-full bg-primary" />
            <div className="h-px flex-1 bg-border" />
          </div>
        </div>
        <div>
          <p className="font-mono text-sm font-bold text-foreground">BOS</p>
          <p className="font-mono text-xs text-muted-foreground">08:45</p>
        </div>
      </div>
      <p className="font-mono text-base font-bold text-foreground">$128</p>
    </div>
  )
}

function FlightCardWithStops() {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-foreground">
            UA
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">United Airlines</p>
            <p className="font-mono text-xs text-muted-foreground">UA 456 / UA 789</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-xl font-bold text-foreground">$287</p>
          <p className="text-xs text-muted-foreground">per person</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <div className="text-center">
          <p className="font-mono text-lg font-bold tracking-wider text-foreground">SFO</p>
          <p className="font-mono text-sm text-foreground">08:15</p>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1">
          <p className="font-mono text-xs text-muted-foreground">8h 20m total</p>
          <div className="flex w-full items-center gap-1">
            <div className="h-px flex-1 bg-border" />
            <div className="flex flex-col items-center">
              <div className="h-2 w-2 rounded-full bg-[hsl(var(--warning))]" />
              <p className="mt-0.5 text-[10px] text-[hsl(var(--warning))]">ORD</p>
              <p className="text-[10px] text-muted-foreground">2h layover</p>
            </div>
            <div className="h-px flex-1 bg-border" />
          </div>
          <Badge className="border-0 bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]">
            1 Stop
          </Badge>
        </div>
        <div className="text-center">
          <p className="font-mono text-lg font-bold tracking-wider text-foreground">JFK</p>
          <p className="font-mono text-sm text-foreground">19:35</p>
        </div>
      </div>
    </div>
  )
}

export function SectionFlightCards() {
  return (
    <section id="flight-cards" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Flight Cards</h2>
        <p className="max-w-2xl text-muted-foreground">
          The primary content unit. Flight cards must show 4 critical data points at a glance:
          price, departure/arrival time, duration, and number of stops. Three variants
          serve different contexts.
        </p>
      </div>

      {/* Standard Card */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Standard Flight Card</h3>
        <p className="text-sm text-muted-foreground">
          Full detail view for search results. Shows airline, flight number, route,
          timing, amenities, and price. Highlighted variant marks the best-value option.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <FlightCardExample />
          <FlightCardExample highlighted />
        </div>
      </div>

      {/* Compact Card */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Compact Flight Card</h3>
        <p className="text-sm text-muted-foreground">
          For comparison lists and sidebars where space is constrained.
          Single-row layout with minimal details.
        </p>
        <div className="max-w-2xl space-y-2">
          <FlightCardCompact />
          <FlightCardCompact />
          <FlightCardCompact />
        </div>
      </div>

      {/* Multi-Stop Card */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Multi-Stop Flight Card</h3>
        <p className="text-sm text-muted-foreground">
          Shows layover information inline. Stop dots are color-coded: primary for
          scheduled, warning for long layovers ({">"} 3h), destructive for overnight.
        </p>
        <div className="max-w-2xl">
          <FlightCardWithStops />
        </div>
      </div>

      {/* Card Anatomy */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Card Anatomy Rules</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Data Hierarchy (top to bottom)</h4>
            <ol className="space-y-1 text-sm text-muted-foreground">
              <li>1. <strong className="text-foreground">Price</strong> - Top-right, largest mono text. Always visible.</li>
              <li>2. <strong className="text-foreground">Route & Times</strong> - IATA codes in bold mono. Times below.</li>
              <li>3. <strong className="text-foreground">Duration & Stops</strong> - Center timeline with visual indicator.</li>
              <li>4. <strong className="text-foreground">Airline & Flight</strong> - Top-left with logo/initials.</li>
              <li>5. <strong className="text-foreground">Details</strong> - Footer row: aircraft, baggage, amenities.</li>
            </ol>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Interaction States</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Default:</strong> border-border, bg-card</li>
              <li><strong className="text-foreground">Hover:</strong> border-primary/20</li>
              <li><strong className="text-foreground">Selected:</strong> border-primary/40, bg-primary/5</li>
              <li><strong className="text-foreground">Best value:</strong> Same as selected + "Best Price" badge</li>
              <li><strong className="text-foreground">Disabled:</strong> opacity-50, pointer-events-none</li>
              <li><strong className="text-foreground">Focus:</strong> ring-2 ring-primary ring-offset-2 ring-offset-background</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
