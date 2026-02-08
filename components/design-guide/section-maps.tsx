import { Badge } from "@/components/ui/badge"

function FlightTrackerMockup() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Map area */}
      <div className="relative bg-[hsl(220,20%,6%)] p-8" style={{ minHeight: 280 }}>
        {/* Simulated map grid */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" className="text-primary">
            {[...Array(10)].map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="currentColor" strokeWidth="0.5" />
            ))}
            {[...Array(10)].map((_, i) => (
              <line key={`v-${i}`} x1={`${i * 10}%`} y1="0" x2={`${i * 10}%`} y2="100%" stroke="currentColor" strokeWidth="0.5" />
            ))}
          </svg>
        </div>

        {/* Route line */}
        <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 15 60 Q 50 20 85 45"
            stroke="hsl(168, 70%, 48%)"
            strokeWidth="0.4"
            fill="none"
            strokeDasharray="2 1"
          />
        </svg>

        {/* Origin dot */}
        <div className="absolute left-[12%] top-[55%] flex flex-col items-center">
          <div className="h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <p className="mt-1 font-mono text-xs font-bold text-primary">JFK</p>
        </div>

        {/* Plane indicator */}
        <div className="absolute left-[45%] top-[30%] flex flex-col items-center">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
          <div className="mt-1 rounded bg-card/80 px-1.5 py-0.5 backdrop-blur-sm">
            <p className="font-mono text-[10px] text-primary">AA 1234</p>
          </div>
        </div>

        {/* Destination dot */}
        <div className="absolute right-[12%] top-[40%] flex flex-col items-center">
          <div className="h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <p className="mt-1 font-mono text-xs font-bold text-primary">LAX</p>
        </div>
      </div>

      {/* Info panel */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
              In Flight
            </Badge>
            <span className="font-mono text-sm text-foreground">AA 1234</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">ETA</p>
            <p className="font-mono text-sm font-bold text-foreground">17:07 PST</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-4">
          {[
            { label: "Altitude", value: "36,000 ft" },
            { label: "Speed", value: "540 mph" },
            { label: "Progress", value: "62%" },
            { label: "Remaining", value: "2h 05m" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="font-mono text-sm font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SectionMaps() {
  return (
    <section id="maps" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Maps & Tracking</h2>
        <p className="max-w-2xl text-muted-foreground">
          Real-time flight tracking powered by Amadeus Flight Status API. Maps should be
          dark-themed to match the overall UI, with the route highlighted in primary color.
        </p>
      </div>

      {/* Flight Tracker */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Live Flight Tracker</h3>
        <p className="text-sm text-muted-foreground">
          Shows current flight position on a dark map with route arc, origin/destination
          markers, and a real-time info panel. Use Mapbox GL JS or Leaflet with a dark
          tile style.
        </p>
        <FlightTrackerMockup />
      </div>

      {/* Map Specification */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Map Implementation Spec</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Visual Style</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Tile provider:</strong> Mapbox Dark or CartoDB Dark Matter</li>
              <li><strong className="text-foreground">Route line:</strong> primary color, 2px, dashed for future path, solid for completed</li>
              <li><strong className="text-foreground">Airport markers:</strong> 12px circles, border-2 border-primary, bg-background</li>
              <li><strong className="text-foreground">Plane icon:</strong> 24px, primary fill, rotated to heading</li>
              <li><strong className="text-foreground">Labels:</strong> font-mono, text-xs, bg-card/80 backdrop-blur</li>
              <li><strong className="text-foreground">Zoom controls:</strong> Bottom-right, matching card style</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Behavior</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Auto-center:</strong> Fit route to viewport with 20% padding</li>
              <li><strong className="text-foreground">Update interval:</strong> 30 seconds for position polling</li>
              <li><strong className="text-foreground">Animation:</strong> Smooth plane icon transition between positions</li>
              <li><strong className="text-foreground">Click plane:</strong> Show flight detail popover</li>
              <li><strong className="text-foreground">Click airport:</strong> Show airport info + departures/arrivals</li>
              <li><strong className="text-foreground">Multi-flight:</strong> Show all tracked flights with unique colors</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Route Map variant */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Route Map (Search Results)</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          A simplified map showing just the route and airports. Used alongside search results
          to provide geographic context. No live tracking, just static route visualization.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Direct flight", description: "Simple arc, primary color, no stops" },
            { label: "1 stop", description: "Arc with intermediate dot, labeled with layover city" },
            { label: "Multi-stop", description: "Multiple arcs, each segment a different opacity" },
          ].map((variant) => (
            <div key={variant.label} className="rounded-lg border border-border p-4">
              <p className="text-sm font-semibold text-foreground">{variant.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{variant.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
