"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  IconMenu2,
  IconBell,
  IconUser,
  IconLogout,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SidebarSheet, mainNav } from "@/components/layout/Sidebar";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabase/client";
import { Logo } from "@/assets/logo";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    router.push("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-10 h-16 shrink-0 bg-linear-to-b from-0% via-70% via-background/90 to-100% from-background to-transparent">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
          {/* Left: logo only */}
          <div className="flex min-w-0 shrink-0 items-center">
            <Link
              href="/dashboard"
              className="flex shrink-0 items-center"
              aria-label="Balance Point home"
            >
              <Logo className="fill-primary size-9" />
            </Link>
          </div>

          {/* Center: main nav (desktop only) */}
          <nav
            className="hidden flex-1 justify-center md:flex"
            aria-label="Main navigation"
          >
            <div className="flex items-center gap-1 rounded-lg bg-muted p-2">
              {mainNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                    )}
                  >
                    <item.icon className="size-4 shrink-0" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: notifications + hamburger (mobile) / notifications + user (desktop) */}
          <div className="flex shrink-0 items-center gap-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-lg"
                  aria-label="Notifications"
                >
                  <IconBell className="h-5 w-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72">
                <p className="text-sm text-muted-foreground">
                  No notifications yet.
                </p>
              </PopoverContent>
            </Popover>

            <Button
              variant="outline"
              size="icon"
              className="rounded-lg md:hidden"
              onClick={() => setSheetOpen(true)}
              aria-label="Open menu"
            >
              <IconMenu2 className="h-5 w-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="hidden rounded-lg md:flex"
                  aria-label="User menu"
                >
                  <IconUser className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center gap-2">
                  <IconUser className="size-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <IconLogout className="size-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        </div>
      </header>
      <SidebarSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}
