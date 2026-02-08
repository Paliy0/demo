import { GuideNav } from "@/components/design-guide/guide-nav"
import { SectionOverview } from "@/components/design-guide/section-overview"
import { SectionColors } from "@/components/design-guide/section-colors"
import { SectionTypography } from "@/components/design-guide/section-typography"
import { SectionIcons } from "@/components/design-guide/section-icons"
import { SectionSpacing } from "@/components/design-guide/section-spacing"
import { SectionAnimations } from "@/components/design-guide/section-animations"
import { SectionComponents } from "@/components/design-guide/section-components"
import { SectionFlightCards } from "@/components/design-guide/section-flight-cards"
import { SectionSearch } from "@/components/design-guide/section-search"
import { SectionDataDisplay } from "@/components/design-guide/section-data-display"
import { SectionMaps } from "@/components/design-guide/section-maps"
import { SectionPageScreens } from "@/components/design-guide/section-page-screens"
import { SectionApi } from "@/components/design-guide/section-api"
import { SectionResponsive } from "@/components/design-guide/section-responsive"
import { SectionAccessibility } from "@/components/design-guide/section-accessibility"
import { MobileNav } from "@/components/design-guide/mobile-nav"

export default function Page() {
  return (
    <>
      <GuideNav />
      <MobileNav />
      <main className="lg:ml-64">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Foundation */}
          <div className="space-y-24">
            <SectionOverview />
            <SectionColors />
            <SectionTypography />
            <SectionIcons />
            <SectionSpacing />
            <SectionAnimations />
          </div>

          <div className="my-24 border-t border-border" />

          {/* Patterns */}
          <div className="space-y-24">
            <SectionComponents />
            <SectionFlightCards />
            <SectionSearch />
            <SectionDataDisplay />
            <SectionMaps />
          </div>

          <div className="my-24 border-t border-border" />

          {/* Screens */}
          <div className="space-y-24">
            <SectionPageScreens />
          </div>

          <div className="my-24 border-t border-border" />

          {/* Engineering */}
          <div className="space-y-24">
            <SectionApi />
            <SectionResponsive />
            <SectionAccessibility />
          </div>

          <footer className="mt-24 border-t border-border pt-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">SkyTrack Design System</p>
                <p className="text-xs text-muted-foreground">v2.0 -- Flight Tracker & Comparator</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              15 sections. 4 interactive screen mockups. Complete Amadeus API mapping.
              <br />
              Built to compete with Google Flights.
            </p>
          </footer>
        </div>
      </main>
    </>
  )
}
