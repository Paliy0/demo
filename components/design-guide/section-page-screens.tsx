"use client"

import React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { useState } from "react"

function ScreenPreview({ label, description, children }: { label: string; description: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-semibold text-foreground">{label}</h4>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-background">
        {children}
      </div>
    </div>
  )
}

function HomeScreenMockup() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-foreground">SkyTrack</span>
          </div>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="text-foreground">Search</span>
            <span>Explore</span>
            <span>Track</span>
            <span>Alerts</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 rounded-full bg-secondary" />
        </div>
      </div>

      {/* Hero Search */}
      <div className="flex flex-col items-center px-6 py-10">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Where are you flying?</h2>
        <p className="mt-1 text-sm text-muted-foreground">Search millions of flights. Compare. Save.</p>

        {/* Search Bar */}
        <div className="mt-6 w-full max-w-3xl rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex gap-2">
            <Badge className="border-0 bg-primary/15 text-primary text-[10px]">Round-trip</Badge>
            <Badge variant="outline" className="text-[10px]">1 Adult</Badge>
            <Badge variant="outline" className="text-[10px]">Economy</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 rounded-lg border border-border bg-background px-3 py-2">
              <span className="text-xs text-muted-foreground">From</span>
            </div>
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 16l-4-4 4-4M17 8l4 4-4 4" /></svg>
            </div>
            <div className="flex-1 rounded-lg border border-border bg-background px-3 py-2">
              <span className="text-xs text-muted-foreground">To</span>
            </div>
            <div className="w-28 rounded-lg border border-border bg-background px-3 py-2">
              <span className="text-xs text-muted-foreground">Dates</span>
            </div>
            <div className="flex h-9 w-20 items-center justify-center rounded-lg bg-primary text-xs font-medium text-primary-foreground">Search</div>
          </div>
        </div>
      </div>

      {/* Explore section */}
      <div className="border-t border-border px-6 py-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Popular Routes</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { from: "JFK", to: "LAX", price: "$265" },
            { from: "SFO", to: "ORD", price: "$189" },
            { from: "BOS", to: "MIA", price: "$212" },
          ].map((route) => (
            <div key={`${route.from}-${route.to}`} className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-foreground">{route.from}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                <span className="font-mono text-xs font-bold text-foreground">{route.to}</span>
              </div>
              <p className="mt-1 font-mono text-sm font-bold text-primary">{route.price}</p>
              <p className="text-[10px] text-muted-foreground">from price</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SearchResultsScreenMockup() {
  const flights = [
    { airline: "B6", name: "JetBlue", dep: "09:30", arr: "12:10", dur: "5h 40m", stops: "Non-stop", price: "$265", best: true },
    { airline: "UA", name: "United", dep: "16:20", arr: "21:55", dur: "8h 35m", stops: "1 stop", price: "$287", best: false },
    { airline: "DL", name: "Delta", dep: "06:00", arr: "08:45", dur: "5h 45m", stops: "Non-stop", price: "$312", best: false },
  ]

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
          <span className="text-xs font-bold text-foreground">SkyTrack</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5 text-xs">
          <span className="font-mono font-bold text-foreground">JFK</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          <span className="font-mono font-bold text-foreground">LAX</span>
          <Separator orientation="vertical" className="h-3" />
          <span className="text-muted-foreground">Mar 15</span>
          <Separator orientation="vertical" className="h-3" />
          <span className="text-muted-foreground">1 Adult</span>
        </div>
        <Button variant="ghost" size="sm" className="ml-auto text-xs">Edit Search</Button>
      </div>

      {/* KPI Bar */}
      <div className="grid grid-cols-4 gap-3 border-b border-border bg-card/50 px-6 py-3">
        {[
          { label: "Lowest", value: "$265", accent: true },
          { label: "Average", value: "$342", accent: false },
          { label: "Results", value: "54", accent: false },
          { label: "Fastest", value: "5h 12m", accent: false },
        ].map((k) => (
          <div key={k.label}>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k.label}</p>
            <p className={cn("font-mono text-sm font-bold", k.accent ? "text-primary" : "text-foreground")}>{k.value}</p>
          </div>
        ))}
      </div>

      <div className="flex">
        {/* Filters sidebar */}
        <div className="w-44 shrink-0 border-r border-border p-4">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Stops</p>
          <div className="space-y-1.5">
            {["Non-stop", "1 stop", "2+ stops"].map((s) => (
              <label key={s} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <div className="h-3 w-3 rounded-sm border border-border bg-background" />
                {s}
              </label>
            ))}
          </div>
          <Separator className="my-3" />
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Price</p>
          <div className="h-1.5 rounded-full bg-secondary">
            <div className="h-1.5 w-2/3 rounded-full bg-primary" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-muted-foreground">
            <span>$50</span><span>$800</span>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 p-4">
          {/* Sort */}
          <div className="mb-3 flex items-center gap-2">
            {["Best", "Cheapest", "Fastest"].map((s, i) => (
              <span key={s} className={cn(
                "rounded-full px-2 py-0.5 text-[10px]",
                i === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}>{s}</span>
            ))}
            <span className="ml-auto font-mono text-[10px] text-muted-foreground">54 results</span>
          </div>

          {/* Flight cards */}
          <div className="space-y-2">
            {flights.map((f) => (
              <div
                key={f.airline}
                className={cn(
                  "rounded-lg border p-3",
                  f.best ? "border-primary/40 bg-primary/5" : "border-border"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded bg-secondary text-[9px] font-bold text-foreground">
                    {f.airline}
                  </div>
                  <div className="flex flex-1 items-center gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold text-foreground">{f.dep}</p>
                      <p className="font-mono text-[9px] text-muted-foreground">JFK</p>
                    </div>
                    <div className="flex flex-1 flex-col items-center">
                      <span className="font-mono text-[9px] text-muted-foreground">{f.dur}</span>
                      <div className="flex w-full items-center">
                        <div className="h-px flex-1 bg-border" />
                        <div className="mx-0.5 h-1 w-1 rounded-full bg-primary" />
                        <div className="h-px flex-1 bg-border" />
                      </div>
                      <span className={cn(
                        "text-[9px]",
                        f.stops === "Non-stop" ? "text-[hsl(var(--success))]" : "text-muted-foreground"
                      )}>{f.stops}</span>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-foreground">{f.arr}</p>
                      <p className="font-mono text-[9px] text-muted-foreground">LAX</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-foreground">{f.price}</p>
                    {f.best && (
                      <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] text-[8px]">Best</Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FlightDetailScreenMockup() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-6 py-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        <span className="text-sm font-medium text-foreground">Flight Details</span>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm" className="h-7 text-[10px] bg-transparent">Share</Button>
          <Button variant="outline" size="sm" className="h-7 text-[10px] bg-transparent">Save</Button>
        </div>
      </div>

      <div className="p-6">
        {/* Flight Summary */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-foreground">AA</div>
            <div>
              <p className="font-medium text-foreground">American Airlines</p>
              <p className="font-mono text-xs text-muted-foreground">AA 1234 - Boeing 737-800</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-2xl font-bold text-foreground">$342</p>
            <p className="text-xs text-muted-foreground">per person</p>
          </div>
        </div>

        {/* Route Timeline */}
        <div className="mt-6 flex items-center gap-6">
          <div className="text-center">
            <p className="font-mono text-xl font-bold tracking-wider text-foreground">JFK</p>
            <p className="font-mono text-sm text-foreground">14:35</p>
            <p className="text-[10px] text-muted-foreground">Terminal 8, Gate B22</p>
          </div>
          <div className="flex flex-1 flex-col items-center gap-1">
            <p className="font-mono text-xs text-muted-foreground">5h 32m</p>
            <div className="flex w-full items-center gap-1">
              <div className="h-0.5 flex-1 bg-primary/40" />
              <div className="h-2.5 w-2.5 rounded-full bg-primary" />
              <div className="h-0.5 flex-1 bg-border" />
            </div>
            <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] text-[10px]">Non-stop</Badge>
          </div>
          <div className="text-center">
            <p className="font-mono text-xl font-bold tracking-wider text-foreground">LAX</p>
            <p className="font-mono text-sm text-foreground">17:07</p>
            <p className="text-[10px] text-muted-foreground">Terminal 4</p>
          </div>
        </div>

        <Separator className="my-5" />

        {/* Details Grid */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Date", value: "Sat, Mar 15" },
            { label: "Class", value: "Economy" },
            { label: "Baggage", value: "1 checked bag" },
            { label: "Wi-Fi", value: "Available" },
          ].map((d) => (
            <div key={d.label}>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{d.label}</p>
              <p className="text-xs font-medium text-foreground">{d.value}</p>
            </div>
          ))}
        </div>

        <Separator className="my-5" />

        {/* Fare Comparison */}
        <h4 className="mb-3 text-sm font-semibold text-foreground">Fare Options</h4>
        <div className="grid grid-cols-3 gap-3">
          {[
            { name: "Basic Economy", price: "$342", features: ["No changes", "No seat selection", "1 personal item"], selected: false },
            { name: "Economy", price: "$398", features: ["Free changes", "Seat selection", "1 checked bag"], selected: true },
            { name: "Business", price: "$1,245", features: ["Full flexibility", "Priority boarding", "2 checked bags"], selected: false },
          ].map((fare) => (
            <div key={fare.name} className={cn(
              "rounded-lg border p-3",
              fare.selected ? "border-primary bg-primary/5" : "border-border"
            )}>
              <p className="text-xs font-semibold text-foreground">{fare.name}</p>
              <p className="mt-1 font-mono text-lg font-bold text-foreground">{fare.price}</p>
              <ul className="mt-2 space-y-1">
                {fare.features.map((f) => (
                  <li key={f} className="text-[10px] text-muted-foreground">{f}</li>
                ))}
              </ul>
              <Button size="sm" className={cn("mt-3 h-7 w-full text-[10px]", fare.selected ? "" : "bg-transparent")} variant={fare.selected ? "default" : "outline"}>
                {fare.selected ? "Selected" : "Select"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TrackerScreenMockup() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
            <span className="text-xs font-bold text-foreground">Track</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5">
            <span className="font-mono text-xs text-foreground">AA 1234</span>
            <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] text-[9px]">In Flight</Badge>
          </div>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">Updated 30s ago</span>
      </div>

      {/* Map */}
      <div className="relative bg-[hsl(220,20%,5%)] p-8" style={{ minHeight: 200 }}>
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            {[...Array(8)].map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={`${i * 12.5}%`} x2="100%" y2={`${i * 12.5}%`} stroke="hsl(168,70%,48%)" strokeWidth="0.5" />
            ))}
            {[...Array(12)].map((_, i) => (
              <line key={`v-${i}`} x1={`${i * 8.3}%`} y1="0" x2={`${i * 8.3}%`} y2="100%" stroke="hsl(168,70%,48%)" strokeWidth="0.5" />
            ))}
          </svg>
        </div>
        <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 15 55 Q 50 15 85 40" stroke="hsl(168,70%,48%)" strokeWidth="0.3" fill="none" strokeDasharray="1.5 0.8" opacity="0.6" />
          <path d="M 15 55 Q 35 35 50 30" stroke="hsl(168,70%,48%)" strokeWidth="0.4" fill="none" />
        </svg>
        <div className="absolute left-[12%] top-[50%]">
          <div className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
          <span className="absolute left-4 top-0 font-mono text-[9px] font-bold text-primary">JFK</span>
        </div>
        <div className="absolute left-[48%] top-[26%]">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
          </div>
        </div>
        <div className="absolute right-[12%] top-[35%]">
          <div className="h-2.5 w-2.5 rounded-full border-2 border-primary/50 bg-background" />
          <span className="absolute right-4 top-0 font-mono text-[9px] text-primary/50">LAX</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 border-t border-border bg-card p-4">
        {[
          { label: "Altitude", value: "36,000 ft" },
          { label: "Speed", value: "540 mph" },
          { label: "Progress", value: "62%" },
          { label: "ETA", value: "17:07 PST" },
          { label: "Remaining", value: "2h 05m" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
            <p className="font-mono text-xs font-bold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SectionPageScreens() {
  const [activeScreen, setActiveScreen] = useState<"home" | "results" | "detail" | "tracker">("home")

  const screens = [
    { id: "home" as const, label: "Home / Search" },
    { id: "results" as const, label: "Search Results" },
    { id: "detail" as const, label: "Flight Detail" },
    { id: "tracker" as const, label: "Flight Tracker" },
  ]

  return (
    <section id="page-screens" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Page Screens</h2>
        <p className="max-w-2xl text-muted-foreground">
          Interactive mockups of the four core screens. These define the layout, component
          placement, data hierarchy, and visual rhythm for each page. Use these as the
          source of truth when building.
        </p>
      </div>

      {/* Screen Selector */}
      <div className="flex items-center gap-2">
        {screens.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveScreen(s.id)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
              activeScreen === s.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Active Screen */}
      {activeScreen === "home" && (
        <ScreenPreview
          label="Home / Search Screen"
          description="Entry point. Hero search bar with popular routes and explore section. Clean, focused layout that drives users to search."
        >
          <HomeScreenMockup />
        </ScreenPreview>
      )}
      {activeScreen === "results" && (
        <ScreenPreview
          label="Search Results Screen"
          description="The core comparison view. KPI summary bar, sortable results, sidebar filters. Best-value flight highlighted."
        >
          <SearchResultsScreenMockup />
        </ScreenPreview>
      )}
      {activeScreen === "detail" && (
        <ScreenPreview
          label="Flight Detail Screen"
          description="Full flight information with fare class comparison. Shows route timeline, amenities, and booking options."
        >
          <FlightDetailScreenMockup />
        </ScreenPreview>
      )}
      {activeScreen === "tracker" && (
        <ScreenPreview
          label="Flight Tracker Screen"
          description="Real-time flight tracking with dark map, route visualization, and live stats panel."
        >
          <TrackerScreenMockup />
        </ScreenPreview>
      )}

      {/* Screen Map */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Full Screen Map</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Complete list of all screens in the application with their route, primary action, and data source.
        </p>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Screen</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Route</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">Primary Action</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground md:table-cell">Amadeus API</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { screen: "Home", route: "/", action: "Enter search query", api: "Airport Search (autocomplete)" },
                { screen: "Search Results", route: "/flights", action: "Compare and filter flights", api: "Flight Offers Search" },
                { screen: "Flight Detail", route: "/flights/[id]", action: "Select fare and book", api: "Flight Offers Price" },
                { screen: "Flight Tracker", route: "/track/[flight]", action: "Monitor live flight", api: "Flight Status" },
                { screen: "Price Alerts", route: "/alerts", action: "Create and manage alerts", api: "Price Analysis" },
                { screen: "Explore", route: "/explore", action: "Discover destinations", api: "Flight Inspiration Search" },
                { screen: "Airport Info", route: "/airports/[code]", action: "View departures/arrivals", api: "Airport Routes" },
              ].map((s) => (
                <tr key={s.screen} className="bg-background">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{s.screen}</td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">{s.route}</code>
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{s.action}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">{s.api}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
