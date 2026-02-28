"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Menu, Bell, Search } from "lucide-react";

/* DESIGNER: Top bar — adjust height (h-14), border, background, or padding. */
export function TopNav() {
  return (
    /* DESIGNER: Change h-14, border-b, bg-background, or px-6 to style the top bar. */
    <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
      {/* DESIGNER: Mobile menu trigger — optional; style or hide on larger breakpoints. */}
      <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </Button>

      {/* DESIGNER: Search or breadcrumb area — replace the div below with a Search input component or breadcrumbs. */}
      <div className="flex flex-1 items-center gap-2">
        <div className="hidden max-w-sm flex-1 rounded-md border bg-muted/50 px-3 py-2 text-sm text-muted-foreground md:flex">
          Search...
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* DESIGNER: Icon buttons — change size, variant, or add tooltips. */}
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Search" className="md:hidden">
          <Search className="h-5 w-5" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* DESIGNER: User menu — adjust avatar size, dropdown content, or add name. */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src="/avatar-placeholder.png" alt="User" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">Designer</p>
                <p className="text-xs text-muted-foreground">designer@template.dev</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
