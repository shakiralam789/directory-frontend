"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { User, Search, PlusCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/AuthContext";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();

  const navLinks = [
    { to: "/search", label: "Search", icon: Search },
    { to: "/list", label: "List Your Business", icon: PlusCircle },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-14 items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="flex items-center text-sm font-semibold"
        >
          Thotic Directory
        </button>

        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Button
              key={link.to}
              asChild
              variant={pathname === link.to ? "default" : "ghost"}
              size="sm"
              className="text-xs font-medium"
            >
              <Link href={link.to}><link.icon className="h-3.5 w-3.5" /> {link.label}</Link>
            </Button>
          ))}
          <div className="ml-2 h-4 w-px bg-border" />

          {user ? (
            <>
              <Button
                asChild
                variant={pathname === "/dashboard" ? "default" : "ghost"}
                size="sm"
                className="text-xs font-medium"
              >
                <Link href="/dashboard"><User className="h-3.5 w-3.5" /> Dashboard</Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={signOut}
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </>
          ) : (
            <Button asChild size="sm" className="text-xs font-medium">
              <Link href="/login"><User className="h-3.5 w-3.5" /> Sign In</Link>
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
