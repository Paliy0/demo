"use client"

import React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

function AnimationDemo({
  label,
  description,
  cssClass,
  children,
}: {
  label: string
  description: string
  cssClass: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-primary">{cssClass}</code>
      </div>
      <div className="flex items-center justify-center rounded-lg bg-background p-6">
        {children}
      </div>
    </div>
  )
}

function PulsingDot() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="h-3 w-3 rounded-full bg-[hsl(var(--success))]" />
        <div className="absolute inset-0 animate-ping rounded-full bg-[hsl(var(--success))] opacity-75" />
      </div>
      <span className="text-sm text-foreground">Live Tracking Active</span>
    </div>
  )
}

function LoadingSkeletonDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="w-full space-y-3">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setLoading(!loading)}
        className="mb-2"
      >
        Toggle {loading ? "Content" : "Loading"}
      </Button>
      {loading ? (
        <div className="flex items-center gap-3 rounded-lg border border-border p-3">
          <Skeleton className="h-8 w-8 rounded-lg" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-2.5 w-40" />
          </div>
          <Skeleton className="h-5 w-14" />
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border border-border p-3 animate-in fade-in duration-300">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-[10px] font-bold text-foreground">AA</div>
          <div className="flex-1">
            <p className="text-xs font-medium text-foreground">American Airlines AA 1234</p>
            <p className="text-[10px] text-muted-foreground">JFK to LAX - 5h 32m - Non-stop</p>
          </div>
          <span className="font-mono text-sm font-bold text-foreground">$342</span>
        </div>
      )}
    </div>
  )
}

function HoverCardDemo() {
  return (
    <div className="flex gap-3">
      {["$265", "$312", "$342"].map((price, i) => (
        <div
          key={price}
          className={cn(
            "cursor-pointer rounded-lg border p-3 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5",
            i === 0 ? "border-primary/30 hover:border-primary" : "border-border hover:border-primary/20"
          )}
        >
          <span className="font-mono text-sm font-bold text-foreground">{price}</span>
          <p className="text-[10px] text-muted-foreground">{["JetBlue", "Delta", "American"][i]}</p>
        </div>
      ))}
    </div>
  )
}

function ProgressDemo() {
  const [progress, setProgress] = useState(62)

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Flight Progress</span>
        <span className="font-mono text-xs font-bold text-primary">{progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>-10%</Button>
        <Button variant="outline" size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>+10%</Button>
      </div>
    </div>
  )
}

export function SectionAnimations() {
  return (
    <section id="animations" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Motion & Animation</h2>
        <p className="max-w-2xl text-muted-foreground">
          Animation should be purposeful, never decorative. Use motion to indicate state
          changes, guide attention, and provide feedback. All animations must respect
          prefers-reduced-motion.
        </p>
      </div>

      {/* Principles */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Duration", value: "150-300ms", description: "Fast enough to feel instant, slow enough to be perceived. Use 150ms for micro-interactions, 300ms for layout changes." },
          { label: "Easing", value: "ease-out", description: "Decelerate into final position. Natural feeling. Use ease-in-out only for looping animations." },
          { label: "Reduced Motion", value: "prefers-reduced-motion", description: "Respect user preference. Replace animations with instant state changes. Never disable transitions entirely." },
        ].map((p) => (
          <div key={p.label} className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.label}</p>
            <p className="mt-1 font-mono text-sm font-bold text-primary">{p.value}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.description}</p>
          </div>
        ))}
      </div>

      {/* Animation Demos */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Interactive Demos</h3>
        <div className="grid gap-4 lg:grid-cols-2">
          <AnimationDemo
            label="Live Status Ping"
            description="Pulsing dot for real-time tracking indicators"
            cssClass="animate-ping"
          >
            <PulsingDot />
          </AnimationDemo>

          <AnimationDemo
            label="Card Hover Lift"
            description="Subtle scale + shadow on hover for flight cards"
            cssClass="hover:scale-[1.02]"
          >
            <HoverCardDemo />
          </AnimationDemo>

          <AnimationDemo
            label="Skeleton to Content"
            description="Pulse loading state with fade-in content reveal"
            cssClass="animate-pulse / animate-in"
          >
            <LoadingSkeletonDemo />
          </AnimationDemo>

          <AnimationDemo
            label="Progress Bar"
            description="Smooth width transition for flight progress"
            cssClass="transition-all duration-700"
          >
            <ProgressDemo />
          </AnimationDemo>
        </div>
      </div>

      {/* Animation Tokens */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Animation Tokens</h3>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Use Case</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Duration</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Easing</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">Tailwind Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { use: "Button hover/press", dur: "150ms", ease: "ease-out", tw: "transition-colors duration-150" },
                { use: "Card hover lift", dur: "200ms", ease: "ease-out", tw: "transition-all duration-200" },
                { use: "Modal open/close", dur: "200ms", ease: "ease-in-out", tw: "animate-in fade-in duration-200" },
                { use: "Toast enter", dur: "300ms", ease: "ease-out", tw: "animate-in slide-in-from-right" },
                { use: "Skeleton pulse", dur: "2000ms", ease: "ease-in-out", tw: "animate-pulse" },
                { use: "Live status ping", dur: "1500ms", ease: "ease-out", tw: "animate-ping" },
                { use: "Page transition", dur: "300ms", ease: "ease-out", tw: "animate-in fade-in duration-300" },
                { use: "Flight progress", dur: "700ms", ease: "ease-out", tw: "transition-all duration-700 ease-out" },
                { use: "Map plane movement", dur: "1000ms", ease: "linear", tw: "transition-transform duration-1000" },
                { use: "Price change flash", dur: "500ms", ease: "ease-out", tw: "animate-pulse once, text-primary" },
              ].map((a) => (
                <tr key={a.use} className="bg-background">
                  <td className="px-4 py-3 text-sm text-foreground">{a.use}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{a.dur}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{a.ease}</td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-primary">{a.tw}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reduced Motion */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-3 text-lg font-semibold text-foreground">Reduced Motion Support</h3>
        <div className="rounded-lg bg-background p-4">
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground">
{`/* globals.css - add to your base styles */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Or per-component with Tailwind */
<div className="animate-ping motion-reduce:animate-none" />
<div className="transition-transform motion-reduce:transition-none" />`}
          </pre>
        </div>
      </div>
    </section>
  )
}
