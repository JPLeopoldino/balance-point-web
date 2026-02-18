"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  IconLayoutDashboard,
  IconFileText,
  IconWallet,
  IconUser,
  IconLogout,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabase/client";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

/** Main header nav: Dashboard, Carteiras, Bills (no Profile) */
export const mainNav = [
  { name: "Dashboard", href: "/dashboard", icon: IconLayoutDashboard },
  { name: "Bills", href: "/bills", icon: IconFileText },
  { name: "Wallets", href: "/wallets", icon: IconWallet },
] as const;

/** Mobile sheet nav: Dashboard, Wallets, Bills, Profile (display names for sheet) */
export const sheetNav = [
  { name: "Dashboard", href: "/dashboard", icon: IconLayoutDashboard },
  { name: "Bills", href: "/bills", icon: IconFileText },
  { name: "Wallets", href: "/wallets", icon: IconWallet },
  { name: "Profile", href: "/profile", icon: IconUser },
];

export function SidebarSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    router.push("/login");
  };

  const handleNav = () => {
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="p-0 w-64">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex flex-col h-full">
          <div className="flex items-center h-16 px-6 border-b">
            <Link href="/dashboard" onClick={handleNav} className="font-heading text-xl font-bold">
              Balance Point
            </Link>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-1">
            {sheetNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={handleNav}
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5 shrink-0" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <IconLogout className="mr-3 h-5 w-5 shrink-0" />
              Logout
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
