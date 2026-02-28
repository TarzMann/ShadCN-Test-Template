"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FileText,
  Settings,
  Palette,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

/* DESIGNER: Side navigation — adjust width (w-56), background (bg-card), padding, or item spacing below. */
const sideNavConfig = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Documents", href: "#", icon: FileText },
  { label: "Settings", href: "#", icon: Settings },
  { label: "Theme", href: "#", icon: Palette },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    /* DESIGNER: Change width (e.g. w-48, w-64), border-r, or bg-card to match your layout. */
    <aside className="flex w-56 flex-col border-r bg-card">
      {/* DESIGNER: Logo/brand area — adjust padding, font, or add a logo image. */}
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <span className="font-semibold text-foreground">Template</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {sideNavConfig.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Button
              key={item.href + item.label}
              variant={isActive ? "secondary" : "ghost"}
              className="justify-start gap-3"
              asChild
            >
              <Link href={item.href}>
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          );
        })}
      </nav>

      <Separator />

      {/* DESIGNER: Bottom section (e.g. help, logout) — adjust padding or add more links. */}
      <div className="p-3">
        <Button variant="ghost" className="w-full justify-start gap-3" asChild>
          <Link href="#">Help</Link>
        </Button>
      </div>
    </aside>
  );
}
