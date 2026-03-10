"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserCog,
  FolderTree,
  ShieldCheck,
  ShieldAlert,
  ToggleLeft,
  DollarSign,
  Search,
  LogOut,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/super-admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/super-admin/providers", label: "Providers", icon: Users },
  { href: "/super-admin/users", label: "Users & Roles", icon: UserCog },
  { href: "/super-admin/categories", label: "Categories", icon: FolderTree },
  { href: "/super-admin/verification", label: "Verification", icon: ShieldAlert },
  { href: "/super-admin/feature-flags", label: "Feature Flags", icon: ToggleLeft },
  { href: "/super-admin/monetization", label: "Monetization", icon: DollarSign },
  { href: "/super-admin/audit", label: "Audit Log", icon: Activity },
];

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="flex w-56 flex-col border-r bg-card">
        {/* Logo / title */}
        <div className="flex h-12 items-center justify-between border-b px-3">
          <Link href="/super-admin" className="flex items-center gap-2">
            <span className="text-sm font-semibold">Thotic Admin</span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Super
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-0.5 p-2">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Exit */}
        <div className="border-t p-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            <span>Exit Admin</span>
          </Link>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-12 items-center justify-between border-b bg-card px-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Super Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search entities…"
                className="h-8 w-56 pl-8 text-xs"
              />
            </div>
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
              <span className="text-[10px] font-bold text-primary">SA</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}

