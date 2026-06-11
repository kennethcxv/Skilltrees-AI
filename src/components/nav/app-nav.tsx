"use client";

import {
  Flame,
  Home,
  LogOut,
  Plus,
  RefreshCcw,
  Settings,
  User,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { cn, formatNumber } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/create", label: "Create", icon: Plus },
  { href: "/review", label: "Review", icon: RefreshCcw },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppNav({
  xp,
  streak,
  level,
  reviewDue,
}: {
  xp: number;
  streak: number;
  level: number;
  reviewDue: number;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const links = NAV.map((item) => {
    const active =
      item.href === "/dashboard"
        ? pathname === "/dashboard" || pathname.startsWith("/paths")
        : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
          active
            ? "bg-primary/12 text-primary"
            : "text-muted hover:bg-foreground/5 hover:text-foreground",
        )}
      >
        <item.icon className="size-5 shrink-0" />
        <span className="hidden lg:inline">{item.label}</span>
        {item.href === "/review" && reviewDue > 0 && (
          <span className="absolute right-2 top-1.5 hidden min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-background lg:flex">
            {reviewDue > 99 ? "99+" : reviewDue}
          </span>
        )}
      </Link>
    );
  });

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-16 shrink-0 flex-col border-r border-edge px-2.5 py-5 sm:flex lg:w-56 lg:px-4">
        <Link href="/dashboard" className="mb-8 flex justify-center lg:justify-start">
          <span className="lg:hidden">
            <Logo compact />
          </span>
          <span className="hidden lg:block">
            <Logo />
          </span>
        </Link>
        <nav className="flex flex-1 flex-col gap-1.5">{links}</nav>
        <div className="space-y-3">
          <div className="hidden rounded-xl border border-edge p-3 lg:block">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-gold">
                <Zap className="size-3.5" /> {formatNumber(xp)} XP
              </span>
              <span className="flex items-center gap-1 font-bold text-danger">
                <Flame className="size-3.5" /> {streak}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-muted">Level {level}</p>
          </div>
          <button
            onClick={logout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <LogOut className="size-5" />
            <span className="hidden lg:inline">Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-edge bg-background/90 px-2 py-2 backdrop-blur-lg sm:hidden">
        {NAV.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard" || pathname.startsWith("/paths")
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] font-semibold",
                active ? "text-primary" : "text-muted",
              )}
            >
              <item.icon className="size-5" />
              {item.label}
              {item.href === "/review" && reviewDue > 0 && (
                <span className="absolute -top-0.5 right-1 size-2 rounded-full bg-secondary" />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
