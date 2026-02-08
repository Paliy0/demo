import { Badge } from "@/components/ui/badge"

const apiEndpoints = [
  {
    category: "Flight Search",
    apis: [
      {
        name: "Flight Offers Search",
        endpoint: "GET /v2/shopping/flight-offers",
        description: "Core search endpoint. Returns flight offers with pricing. Supports one-way, round-trip, and multi-city.",
        uiMapping: "Search results page, flight cards",
        params: "originLocationCode, destinationLocationCode, departureDate, adults, travelClass, nonStop, max",
        rateLimit: "10 req/sec",
      },
      {
        name: "Flight Offers Price",
        endpoint: "POST /v1/shopping/flight-offers/pricing",
        description: "Confirms real-time price for selected offer. Call before showing booking page.",
        uiMapping: "Flight detail / booking confirmation",
        params: "flightOffers[] (from search response)",
        rateLimit: "5 req/sec",
      },
    ],
  },
  {
    category: "Flight Status & Tracking",
    apis: [
      {
        name: "Flight Status",
        endpoint: "GET /v2/schedule/flights",
        description: "Real-time flight status including delays, cancellations, gate info.",
        uiMapping: "Flight tracker, status badges, live map",
        params: "carrierCode, flightNumber, scheduledDepartureDate",
        rateLimit: "10 req/sec",
      },
      {
        name: "On-Demand Flight Status",
        endpoint: "GET /v2/schedule/flights/{id}",
        description: "Detailed status for a specific flight with position data.",
        uiMapping: "Live tracker map, position updates",
        params: "Flight ID from status endpoint",
        rateLimit: "10 req/sec",
      },
    ],
  },
  {
    category: "Airport & Reference",
    apis: [
      {
        name: "Airport & City Search",
        endpoint: "GET /v1/reference-data/locations",
        description: "Autocomplete for airport/city search. Returns IATA codes, names, coordinates.",
        uiMapping: "Airport autocomplete input",
        params: "keyword, subType (AIRPORT, CITY)",
        rateLimit: "20 req/sec",
      },
      {
        name: "Airport Nearest Relevant",
        endpoint: "GET /v1/reference-data/locations/airports",
        description: "Find airports near a geographic point. Useful for 'Airports near me'.",
        uiMapping: "Location-based airport suggestions",
        params: "latitude, longitude, radius",
        rateLimit: "10 req/sec",
      },
    ],
  },
  {
    category: "Analytics & Insights",
    apis: [
      {
        name: "Flight Price Analysis",
        endpoint: "GET /v1/analytics/itinerary-price-metrics",
        description: "Historical price data for a route. Shows min, max, median over time.",
        uiMapping: "Price history chart, 'Good deal' badge logic",
        params: "originIataCode, destinationIataCode, departureDate",
        rateLimit: "5 req/sec",
      },
      {
        name: "Flight Busiest Period",
        endpoint: "GET /v1/travel/analytics/air-traffic/busiest-period",
        description: "Busiest travel periods for a given origin. Useful for price guidance.",
        uiMapping: "Travel calendar heatmap, price prediction",
        params: "cityCode, period, direction",
        rateLimit: "5 req/sec",
      },
    ],
  },
]

export function SectionApi() {
  return (
    <section id="api" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Amadeus API Integration</h2>
        <p className="max-w-2xl text-muted-foreground">
          All flight data comes from the Amadeus Self-Service APIs. This section maps each API
          endpoint to its UI component and defines how data flows from API to screen.
        </p>
      </div>

      {/* API Endpoints */}
      {apiEndpoints.map((category) => (
        <div key={category.category} className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">{category.category}</h3>
          <div className="space-y-3">
            {category.apis.map((api) => (
              <div key={api.name} className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{api.name}</h4>
                    <code className="mt-1 inline-block rounded bg-secondary px-2 py-1 font-mono text-xs text-primary">
                      {api.endpoint}
                    </code>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs">{api.rateLimit}</Badge>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{api.description}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      UI Mapping
                    </p>
                    <p className="mt-0.5 text-sm text-foreground">{api.uiMapping}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Key Parameters
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">{api.params}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Data Flow */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Data Flow Architecture</h3>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-5">
            {[
              { step: "1", label: "Client", description: "User interaction triggers search via SWR or Server Action" },
              { step: "2", label: "Route Handler", description: "Next.js /api/flights/* validates params, adds auth token" },
              { step: "3", label: "Amadeus API", description: "External request with Bearer token. Cache responses." },
              { step: "4", label: "Transform", description: "Normalize response, extract UI-relevant fields, add computed values" },
              { step: "5", label: "Render", description: "Flight cards, tables, charts consume normalized data" },
            ].map((step) => (
              <div key={step.step} className="rounded-lg border border-border p-3 text-center">
                <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                  {step.step}
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">{step.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Auth & Caching */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-3 text-lg font-semibold text-foreground">Authentication</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>Amadeus uses OAuth2 Client Credentials flow:</p>
            <div className="rounded-lg bg-background p-3">
              <pre className="font-mono text-xs text-foreground">
{`POST /v1/security/oauth2/token
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials
&client_id=AMADEUS_API_KEY
&client_secret=AMADEUS_API_SECRET`}
              </pre>
            </div>
            <ul className="space-y-1">
              <li>Store API key and secret in environment variables</li>
              <li>Token expires in 1799 seconds (30 min)</li>
              <li>Cache token server-side, refresh proactively at 25 min</li>
              <li>Never expose credentials to the client</li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-3 text-lg font-semibold text-foreground">Caching Strategy</h3>
          <div className="space-y-3 text-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Data Type
                    </th>
                    <th className="pb-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      TTL
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  <tr>
                    <td className="py-2">Flight search results</td>
                    <td className="py-2 font-mono">5 min</td>
                  </tr>
                  <tr>
                    <td className="py-2">Flight status</td>
                    <td className="py-2 font-mono">30 sec</td>
                  </tr>
                  <tr>
                    <td className="py-2">Airport autocomplete</td>
                    <td className="py-2 font-mono">24 hours</td>
                  </tr>
                  <tr>
                    <td className="py-2">Price analytics</td>
                    <td className="py-2 font-mono">1 hour</td>
                  </tr>
                  <tr>
                    <td className="py-2">OAuth token</td>
                    <td className="py-2 font-mono">25 min</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              Use SWR on the client for stale-while-revalidate. Use Next.js Route Handler
              caching with revalidateTag for server-side.
            </p>
          </div>
        </div>
      </div>

      {/* Environment Variables */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-3 text-lg font-semibold text-foreground">Required Environment Variables</h3>
        <div className="rounded-lg bg-background p-4">
          <pre className="font-mono text-xs text-foreground">
{`# Amadeus API (required)
AMADEUS_API_KEY=your_api_key
AMADEUS_API_SECRET=your_api_secret
AMADEUS_BASE_URL=https://api.amadeus.com

# Map provider (for flight tracking)
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token

# Optional: for caching
UPSTASH_REDIS_URL=your_redis_url
UPSTASH_REDIS_TOKEN=your_redis_token`}
          </pre>
        </div>
      </div>
    </section>
  )
}
