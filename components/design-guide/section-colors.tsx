"use client"

import { cn } from "@/lib/utils"

const coreColors = [
  {
    name: "Background",
    token: "bg-background",
    textToken: "text-foreground",
    css: "--background",
    hex: "#0A0D12",
    usage: "Page backgrounds, main canvas",
  },
  {
    name: "Card / Surface",
    token: "bg-card",
    textToken: "text-card-foreground",
    css: "--card",
    hex: "#111620",
    usage: "Cards, modals, panels",
  },
  {
    name: "Primary (Teal)",
    token: "bg-primary",
    textToken: "text-primary-foreground",
    css: "--primary",
    hex: "#2DD4A8",
    usage: "CTAs, active states, links, key highlights",
  },
  {
    name: "Secondary",
    token: "bg-secondary",
    textToken: "text-secondary-foreground",
    css: "--secondary",
    hex: "#1A1F2B",
    usage: "Secondary buttons, hover backgrounds",
  },
  {
    name: "Muted",
    token: "bg-muted",
    textToken: "text-muted-foreground",
    css: "--muted",
    hex: "#161A24",
    usage: "Disabled states, subtle backgrounds",
  },
]

const semanticColors = [
  {
    name: "Success / On Time",
    token: "bg-[hsl(var(--success))]",
    textToken: "text-[hsl(var(--success-foreground))]",
    hex: "#30B874",
    usage: "On-time flights, confirmed bookings, available seats",
  },
  {
    name: "Warning / Delayed",
    token: "bg-[hsl(var(--warning))]",
    textToken: "text-[hsl(var(--warning-foreground))]",
    hex: "#F0A830",
    usage: "Delayed flights, limited availability, price increases",
  },
  {
    name: "Destructive / Cancelled",
    token: "bg-destructive",
    textToken: "text-destructive-foreground",
    hex: "#E04545",
    usage: "Cancelled flights, errors, sold out, gate changes",
  },
  {
    name: "Info / Tracking",
    token: "bg-[hsl(var(--info))]",
    textToken: "text-[hsl(var(--info-foreground))]",
    hex: "#3B9FD9",
    usage: "Live tracking, informational badges, boarding status",
  },
]

const chartColors = [
  { name: "Chart 1 (Teal)", token: "--chart-1", hex: "#2DD4A8", usage: "Primary data series" },
  { name: "Chart 2 (Blue)", token: "--chart-2", hex: "#3B9FD9", usage: "Secondary data series" },
  { name: "Chart 3 (Amber)", token: "--chart-3", hex: "#F0A830", usage: "Tertiary / alerts" },
  { name: "Chart 4 (Red)", token: "--chart-4", hex: "#E04545", usage: "Negative trends" },
  { name: "Chart 5 (Violet)", token: "--chart-5", hex: "#9B59D0", usage: "Supplementary data" },
]

function ColorSwatch({
  name,
  token,
  textToken,
  hex,
  usage,
}: {
  name: string
  token: string
  textToken: string
  hex: string
  usage: string
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className={cn("flex h-20 items-end p-3", token)}>
        <span className={cn("text-xs font-mono font-medium", textToken)}>{hex}</span>
      </div>
      <div className="bg-card p-3">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">{token}</p>
        <p className="mt-1 text-xs text-muted-foreground">{usage}</p>
      </div>
    </div>
  )
}

export function SectionColors() {
  return (
    <section id="colors" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Color System</h2>
        <p className="max-w-2xl text-muted-foreground">
          A dark-first palette built for data-rich interfaces. Teal is the primary accent,
          chosen for its high visibility against dark backgrounds and its association with
          navigation and wayfinding.
        </p>
      </div>

      {/* Core Colors */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Core Palette</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {coreColors.map((color) => (
            <ColorSwatch key={color.name} {...color} />
          ))}
        </div>
      </div>

      {/* Semantic Colors */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Semantic / Flight Status Colors</h3>
        <p className="text-sm text-muted-foreground">
          These map directly to flight statuses and should be used consistently across the
          entire application. Never use these colors for non-semantic purposes.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {semanticColors.map((color) => (
            <ColorSwatch key={color.name} {...color} />
          ))}
        </div>
      </div>

      {/* Chart Colors */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Chart & Data Visualization</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {chartColors.map((color) => (
            <div key={color.name} className="overflow-hidden rounded-lg border border-border">
              <div
                className="h-14"
                style={{ backgroundColor: color.hex }}
              />
              <div className="bg-card p-3">
                <p className="text-sm font-semibold text-foreground">{color.name}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">{color.hex}</p>
                <p className="mt-1 text-xs text-muted-foreground">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Color Usage Rules */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Color Rules</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[hsl(var(--success))]">Do</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Use primary teal for interactive elements and key data points
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Use semantic colors consistently for flight statuses
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Maintain 4.5:1 contrast ratio minimum for text
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                Use opacity variants (primary/10, primary/20) for backgrounds
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-destructive">{"Don't"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Never use red/green as the sole indicator (colorblind users)
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                {"Don't"} use success green for decorative purposes
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Avoid mixing semantic colors (e.g., green text on amber bg)
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                Never use more than 3 accent colors in a single view
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
