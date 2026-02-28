import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

/**
 * DESIGNER: Main page — this is the only page in the template.
 * Adjust the grid, card layout, typography, and spacing below.
 * All components are from ShadCN; override styles via className or edit components in @/components/ui.
 */
export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* DESIGNER: Page header — change title size, description, or add a CTA. */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to the template
        </h1>
        <p className="mt-2 text-muted-foreground">
          A single-page template with side nav, top nav, and ShadCN components. Use the comments to find where to adjust styles.
        </p>
      </header>

      <Separator />

      {/* DESIGNER: Card grid — change grid-cols (e.g. grid-cols-1 md:grid-cols-3), gap, or card content. */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Card one</CardTitle>
            <CardDescription>
              Card description. Edit in app/page.tsx or style via Card components in @/components/ui/card.tsx.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Card content area. Use ShadCN Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm">
              Action
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Card two</CardTitle>
            <CardDescription>
              Buttons support variants: default, outline, secondary, ghost, link, destructive.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Default</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="ghost" size="sm">Ghost</Button>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="sm">Primary</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Card three</CardTitle>
            <CardDescription>
              Theme is driven by CSS variables in app/globals.css. Change --primary, --radius, etc.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Tailwind theme is extended in tailwind.config.ts. Use the cn() helper from @/lib/utils for class overrides.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="destructive" size="sm">Destructive</Button>
          </CardFooter>
        </Card>
      </section>

      {/* DESIGNER: Extra section — add more sections, change spacing (space-y-8), or remove. */}
      <section className="rounded-lg border bg-muted/30 p-6">
        <h2 className="text-lg font-semibold">Where to customize</h2>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
          <li><strong>app/globals.css</strong> — CSS variables (colors, radius)</li>
          <li><strong>tailwind.config.ts</strong> — theme extension (colors, fonts, spacing)</li>
          <li><strong>components/ui/*.tsx</strong> — ShadCN component styles (comments inside each file)</li>
          <li><strong>components/layout/side-nav.tsx</strong> — sidebar width, nav items, links</li>
          <li><strong>components/layout/top-nav.tsx</strong> — top bar height, search, user menu</li>
          <li><strong>app/page.tsx</strong> — main page layout and content</li>
        </ul>
      </section>
    </div>
  );
}
