"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"

const sections = [
  { id: "overview", label: "Overview" },
  { id: "colors", label: "Color System" },
  { id: "typography", label: "Typography" },
  { id: "icons", label: "Icon System" },
  { id: "spacing", label: "Spacing & Layout" },
  { id: "animations", label: "Motion & Animation" },
  { id: "components", label: "Components" },
  { id: "flight-cards", label: "Flight Cards" },
  { id: "search", label: "Search Patterns" },
  { id: "data-display", label: "Data Display" },
  { id: "maps", label: "Maps & Tracking" },
  { id: "page-screens", label: "Page Screens" },
  { id: "api", label: "Amadeus API" },
  { id: "responsive", label: "Responsive" },
  { id: "accessibility", label: "Accessibility" },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-50 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button size="lg" className="h-12 w-12 rounded-full shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <span className="sr-only">Open navigation</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 bg-card">
          <SheetHeader>
            <SheetTitle className="text-left">
              <span className="text-lg font-bold text-foreground">SkyTrack</span>
              <span className="ml-2 text-xs text-muted-foreground">Design System</span>
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-6 flex flex-col gap-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
