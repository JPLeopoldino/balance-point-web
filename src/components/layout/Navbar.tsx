"use client";

import { useState } from "react";
import Link from "next/link";
import { IconMenu2 } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SidebarSheet } from "@/components/layout/Sidebar";
import { useAuthStore } from "@/store/authStore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Navbar() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const user = useAuthStore((state) => state.user);

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?";

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setSheetOpen(true)}
          aria-label="Open menu"
        >
          <IconMenu2 className="h-5 w-5" />
        </Button>
        <div className="flex-1 md:flex-none">
          <Link href="/dashboard" className="text-lg font-semibold md:hidden">
            Balance Point
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {user?.name || user?.email}
          </span>
        </div>
      </header>
      <SidebarSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}
