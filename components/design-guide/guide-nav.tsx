"use client"

import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

const sections = [
  { id: "overview", label: "Overview", group: "Foundation" },
  { id: "colors", label: "Color System", group: "Foundation" },
  { id: "typography", label: "Typography", group: "Foundation" },
  { id: "icons", label: "Icon System", group: "Foundation" },
  { id: "spacing", label: "Spacing & Layout", group: "Foundation" },
  { id: "animations", label: "Motion & Animation", group: "Foundation" },
  { id: "components", label: "Components", group: "Patterns" },
  { id: "flight-cards", label: "Flight Cards", group: "Patterns" },
  { id: "search", label: "Search Patterns", group: "Patterns" },
  { id: "data-display", label: "Data Display", group: "Patterns" },
  { id: "maps", label: "Maps & Tracking", group: "Patterns" },
  { id: "page-screens", label: "Page Screens", group: "Screens" },
  { id: "api", label: "Amadeus API", group: "Engineering" },
  { id: "responsive", label: "Responsive", group: "Engineering" },
  { id: "accessibility", label: "Accessibility", group: "Engineering" },
]

export function GuideNav() {
  const [active, setActive] = useState("overview")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    )

    for (const section of sections) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col gap-1 overflow-y-auto border-r border-border bg-card p-6 lg:flex">
      <div className="mb-8">
        <h2 className="text-lg font-bold tracking-tight text-foreground">SkyTrack</h2>
        <p className="text-xs text-muted-foreground">Design System v1.0</p>
      </div>
      {(() => {
        let lastGroup = ""
        return sections.map((section) => {
          const showGroup = section.group !== lastGroup
          lastGroup = section.group
          return (
            <div key={section.id}>
              {showGroup && (
                <p className="mb-1 mt-4 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60 first:mt-0">
                  {section.group}
                </p>
              )}
              <a
                href={`#${section.id}`}
                className={cn(
                  "block rounded-md px-3 py-1.5 text-sm transition-colors",
                  active === section.id
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
                onClick={() => setActive(section.id)}
              >
                {section.label}
              </a>
            </div>
          )
        })
      })()}
    </nav>
  )
}
