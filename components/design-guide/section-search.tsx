"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function SearchBarMockup() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-3">
        <Button variant="secondary" size="sm" className="rounded-full">One-way</Button>
        <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground">Round-trip</Button>
        <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground">Multi-city</Button>
        <Separator orientation="vertical" className="h-5" />
        <Select>
          <SelectTrigger className="w-32 border-0 bg-transparent">
            <SelectValue placeholder="1 Adult" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 Adult</SelectItem>
            <SelectItem value="2">2 Adults</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-36 border-0 bg-transparent">
            <SelectValue placeholder="Economy" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="economy">Economy</SelectItem>
            <SelectItem value="premium">Premium Economy</SelectItem>
            <SelectItem value="business">Business</SelectItem>
            <SelectItem value="first">First</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-end gap-3">
        <div className="relative flex-1">
          <Label className="text-xs text-muted-foreground">From</Label>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted-foreground">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
            <span className="font-mono text-sm font-bold text-foreground">JFK</span>
            <span className="text-sm text-muted-foreground">John F. Kennedy</span>
          </div>
        </div>
        <button className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground" aria-label="Swap origin and destination">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 16l-4-4 4-4M17 8l4 4-4 4M3 12h18" />
          </svg>
        </button>
        <div className="relative flex-1">
          <Label className="text-xs text-muted-foreground">To</Label>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted-foreground">
              <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="font-mono text-sm font-bold text-foreground">LAX</span>
            <span className="text-sm text-muted-foreground">Los Angeles Intl.</span>
          </div>
        </div>
        <div className="w-40">
          <Label className="text-xs text-muted-foreground">Departure</Label>
          <Input type="date" className="mt-1" defaultValue="2026-03-15" />
        </div>
        <Button className="mb-0 h-11 px-8">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          Search
        </Button>
      </div>
    </div>
  )
}

function AirportAutocompleteMockup() {
  return (
    <div className="max-w-sm">
      <Label className="text-xs text-muted-foreground">From</Label>
      <div className="mt-1 rounded-lg border border-primary bg-background">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-primary">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span className="text-sm text-foreground">New Yo</span>
          <span className="animate-pulse text-sm text-primary">|</span>
        </div>
        <Separator />
        <div className="space-y-0.5 p-1">
          {[
            { code: "JFK", name: "John F. Kennedy International", city: "New York, NY", type: "Airport" },
            { code: "EWR", name: "Newark Liberty International", city: "Newark, NJ", type: "Airport" },
            { code: "LGA", name: "LaGuardia", city: "New York, NY", type: "Airport" },
            { code: "NYC", name: "All New York Airports", city: "New York, NY", type: "City" },
          ].map((item, i) => (
            <div
              key={item.code}
              className={`flex items-center gap-3 rounded-md px-3 py-2 ${
                i === 0 ? "bg-primary/10" : "hover:bg-secondary"
              } cursor-pointer`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary">
                {item.type === "City" ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-muted-foreground">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-foreground">{item.code}</span>
                  <span className="text-sm text-foreground">{item.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{item.city}</span>
              </div>
              <Badge variant="outline" className="text-[10px]">{item.type}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FilterPanelMockup() {
  const [priceRange, setPriceRange] = useState([100, 800])

  return (
    <div className="w-64 space-y-6 rounded-xl border border-border bg-card p-5">
      <div>
        <h4 className="text-sm font-semibold text-foreground">Stops</h4>
        <div className="mt-3 space-y-2.5">
          {[
            { label: "Non-stop", count: 12, checked: true },
            { label: "1 stop", count: 34, checked: true },
            { label: "2+ stops", count: 8, checked: false },
          ].map((stop) => (
            <label key={stop.label} className="flex items-center gap-2.5 text-sm">
              <Checkbox defaultChecked={stop.checked} />
              <span className="flex-1 text-foreground">{stop.label}</span>
              <span className="font-mono text-xs text-muted-foreground">{stop.count}</span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">Price Range</h4>
          <span className="font-mono text-xs text-primary">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        <div className="mt-4">
          <Slider
            defaultValue={priceRange}
            min={50}
            max={1500}
            step={10}
            onValueChange={setPriceRange}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
          <span>$50</span>
          <span>$1,500</span>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-sm font-semibold text-foreground">Airlines</h4>
        <div className="mt-3 space-y-2.5">
          {[
            { label: "American Airlines", code: "AA", price: "$287" },
            { label: "Delta Air Lines", code: "DL", price: "$312" },
            { label: "United Airlines", code: "UA", price: "$298" },
            { label: "JetBlue Airways", code: "B6", price: "$265" },
          ].map((airline) => (
            <label key={airline.code} className="flex items-center gap-2.5 text-sm">
              <Checkbox defaultChecked />
              <div className="flex h-5 w-5 items-center justify-center rounded bg-secondary text-[9px] font-bold text-foreground">
                {airline.code}
              </div>
              <span className="flex-1 text-foreground">{airline.label}</span>
              <span className="font-mono text-xs text-muted-foreground">{airline.price}</span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-sm font-semibold text-foreground">Departure Time</h4>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { label: "Morning", time: "6am-12pm", active: false },
            { label: "Afternoon", time: "12pm-6pm", active: true },
            { label: "Evening", time: "6pm-12am", active: false },
            { label: "Night", time: "12am-6am", active: false },
          ].map((t) => (
            <button
              key={t.label}
              className={`rounded-lg border p-2 text-center text-xs transition-colors ${
                t.active
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:border-primary/20"
              }`}
            >
              <div className="font-medium">{t.label}</div>
              <div className="mt-0.5 font-mono text-[10px]">{t.time}</div>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="flex-1">Reset</Button>
        <Button size="sm" className="flex-1">Apply</Button>
      </div>
    </div>
  )
}

function SortBarMockup() {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2">
      <span className="text-xs text-muted-foreground">Sort by:</span>
      {[
        { label: "Best", active: true },
        { label: "Cheapest", active: false },
        { label: "Fastest", active: false },
        { label: "Departure", active: false },
      ].map((s) => (
        <button
          key={s.label}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            s.active
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          {s.label}
        </button>
      ))}
      <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="font-mono">54</span> results
      </div>
    </div>
  )
}

export function SectionSearch() {
  return (
    <section id="search" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Search Patterns</h2>
        <p className="max-w-2xl text-muted-foreground">
          The search experience is the core interaction. It must feel instant, forgiving,
          and guide users toward the best results. Powered by Amadeus Flight Offers Search API.
        </p>
      </div>

      {/* Search Bar */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Search Bar</h3>
        <p className="text-sm text-muted-foreground">
          Full-width search bar with inline trip type selection, passenger/class pickers,
          and a prominent search button. The swap button allows quick origin-destination reversal.
        </p>
        <SearchBarMockup />
      </div>

      {/* Airport Autocomplete */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Airport Autocomplete</h3>
        <p className="text-sm text-muted-foreground">
          Powered by Amadeus Airport & City Search API. Shows IATA code prominently
          in mono, full name in sans, and distinguishes airports from cities. Debounce
          input at 300ms, show results after 2 characters minimum.
        </p>
        <AirportAutocompleteMockup />
      </div>

      {/* Sort Bar */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Sort Options</h3>
        <p className="text-sm text-muted-foreground">
          Pill-style sort bar. "Best" is the default sort (composite of price, duration,
          and stops). Always show result count. Active sort option uses primary fill.
        </p>
        <SortBarMockup />
      </div>

      {/* Filter Panel */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Filter Panel</h3>
        <p className="text-sm text-muted-foreground">
          Sidebar filter on desktop, bottom sheet on mobile. Each filter shows the count
          of matching results. Price range uses a dual-handle slider. Airlines show the
          cheapest price per airline.
        </p>
        <FilterPanelMockup />
      </div>

      {/* Implementation Notes */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Search Implementation Notes</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Performance</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Debounce:</strong> 300ms on airport autocomplete input</li>
              <li><strong className="text-foreground">SWR key:</strong> Include all search params for deduplication</li>
              <li><strong className="text-foreground">Skeleton:</strong> Show immediately on search submit</li>
              <li><strong className="text-foreground">Pagination:</strong> Infinite scroll with intersection observer</li>
              <li><strong className="text-foreground">URL sync:</strong> All filter state in URL search params</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Edge Cases</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">No results:</strong> Show empty state with alternative date suggestions</li>
              <li><strong className="text-foreground">Error:</strong> Show inline error with retry button, preserve inputs</li>
              <li><strong className="text-foreground">Same city:</strong> Prevent same origin/destination, show warning</li>
              <li><strong className="text-foreground">Past dates:</strong> Disable in date picker, show tooltip on attempt</li>
              <li><strong className="text-foreground">Rate limit:</strong> Queue requests, show subtle loading indicator</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
