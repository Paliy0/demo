"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

export function SectionComponents() {
  return (
    <section id="components" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Components</h2>
        <p className="max-w-2xl text-muted-foreground">
          Built on shadcn/ui with customizations for flight-specific use cases.
          All components inherit the design tokens and should be used as shown below.
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Buttons</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Search Flights</Button>
            <Button variant="secondary">Filter</Button>
            <Button variant="outline">Compare</Button>
            <Button variant="ghost">Clear All</Button>
            <Button variant="destructive">Cancel Booking</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large Action</Button>
          </div>
          <Separator className="my-4" />
          <div className="space-y-2 text-sm text-muted-foreground">
            <p><strong className="text-foreground">Primary:</strong> Search, book, confirm actions. One per view.</p>
            <p><strong className="text-foreground">Secondary:</strong> Filters, sorting, secondary actions.</p>
            <p><strong className="text-foreground">Outline:</strong> Compare, save, share. Tertiary actions.</p>
            <p><strong className="text-foreground">Ghost:</strong> Clear, reset, dismiss. Lowest emphasis.</p>
            <p><strong className="text-foreground">Destructive:</strong> Cancel, remove. Use sparingly.</p>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Badges & Status Indicators</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Flight Status
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
                  On Time
                </Badge>
                <Badge className="border-0 bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]">
                  Delayed 45min
                </Badge>
                <Badge className="border-0 bg-destructive/15 text-destructive">
                  Cancelled
                </Badge>
                <Badge className="border-0 bg-[hsl(var(--info))]/15 text-[hsl(var(--info))]">
                  Boarding
                </Badge>
                <Badge variant="outline">Scheduled</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Fare Classes
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Economy</Badge>
                <Badge variant="outline" className="border-primary/30 text-primary">Premium Economy</Badge>
                <Badge className="border-0 bg-primary/15 text-primary">Business</Badge>
                <Badge className="border-0 bg-primary text-primary-foreground">First Class</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Price Indicators
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="border-0 bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]">
                  Best Price
                </Badge>
                <Badge className="border-0 bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]">
                  Price Rising
                </Badge>
                <Badge variant="outline">Average</Badge>
                <Badge className="border-0 bg-primary/15 text-primary">
                  Lowest in 30 days
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inputs */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Form Controls</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <Label>Origin</Label>
              <Input placeholder="City or airport code" />
            </div>
            <div className="space-y-2">
              <Label>Destination</Label>
              <Input placeholder="City or airport code" />
            </div>
            <div className="space-y-2">
              <Label>Departure Date</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label>Passengers</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="1 Adult" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Adult</SelectItem>
                  <SelectItem value="2">2 Adults</SelectItem>
                  <SelectItem value="3">3 Adults</SelectItem>
                  <SelectItem value="4">4 Adults</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Cabin Class</Label>
              <Select>
                <SelectTrigger>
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
            <div className="flex items-end gap-3 pb-0.5">
              <div className="flex items-center gap-2">
                <Switch id="nonstop" />
                <Label htmlFor="nonstop">Non-stop only</Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Tabs</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <Tabs defaultValue="oneway">
            <TabsList>
              <TabsTrigger value="oneway">One-way</TabsTrigger>
              <TabsTrigger value="roundtrip">Round-trip</TabsTrigger>
              <TabsTrigger value="multicity">Multi-city</TabsTrigger>
            </TabsList>
            <TabsContent value="oneway" className="mt-4 text-sm text-muted-foreground">
              Single origin to destination search form. Simplest search mode.
            </TabsContent>
            <TabsContent value="roundtrip" className="mt-4 text-sm text-muted-foreground">
              Origin to destination with return date. Shows outbound and return legs.
            </TabsContent>
            <TabsContent value="multicity" className="mt-4 text-sm text-muted-foreground">
              Up to 6 flight segments. Each with its own origin, destination, and date.
            </TabsContent>
          </Tabs>
          <Separator className="my-4" />
          <p className="text-sm text-muted-foreground">
            Use tabs for trip type selection, view toggles (list/grid/map), and
            comparison dimensions (price/duration/comfort).
          </p>
        </div>
      </div>

      {/* Skeleton Loading */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Loading States</h3>
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="mb-4 text-sm text-muted-foreground">
            Every data-fetching view must have a skeleton state. Match the layout of the
            final content exactly. Animate with pulse.
          </p>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border border-border p-4">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
