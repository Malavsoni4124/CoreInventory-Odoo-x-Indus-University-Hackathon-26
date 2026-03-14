"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Activity,
  History,
  Settings,
  User,
  Warehouse,
  LogOut
} from "lucide-react";
import { logout } from "@/app/actions/auth";

const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/products", icon: Package },
  { name: "Operations", href: "/operations", icon: Activity },
  { name: "Move History", href: "/movements", icon: History },
];

const bottomLinks = [
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Profile", href: "/profile", icon: User },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar shadow-2xl z-10 transition-colors duration-300">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link href="/" className="flex items-center gap-3 font-semibold text-lg hover:opacity-80 transition-opacity">
          <Warehouse className="h-6 w-6 text-primary" />
          <span>IMS Portal</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-6">
        <nav className="grid items-start px-4 text-sm font-medium space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 group relative overflow-hidden",
                  isActive
                    ? "text-primary-foreground font-semibold shadow-[0_0_15px_-3px_var(--primary)]"
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40 opacity-20 -z-10" />
                )}
                {/* Fallback solid background just in case */}
                {isActive && (
                   <div className="absolute inset-0 bg-primary/10 -z-20" />
                )}
                
                <Icon className={cn("h-4 w-4", isActive ? "text-primary drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" : "group-hover:text-primary")} strokeWidth={isActive ? 2.5 : 2} />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t border-sidebar-border">
        <nav className="grid items-start gap-1 text-sm font-medium">
          {bottomLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 group relative",
                  isActive
                    ? "text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                 {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40 opacity-20 -z-10 rounded-xl" />
                )}
                <Icon className={cn("h-4 w-4", isActive ? "text-primary" : "group-hover:text-foreground")} />
                {link.name}
              </Link>
            );
          })}
          <button 
            disabled
            className="flex w-full mt-2 items-center gap-3 rounded-xl px-3 py-2.5 text-muted-foreground opacity-40 cursor-not-allowed bg-black/10 transition-opacity"
          >
            <Warehouse className="h-4 w-4" />
            Demo Mode
          </button>
          
          <form action={logout} className="w-full mt-4 border-t border-sidebar-border/50 pt-2">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-destructive hover:bg-destructive/10 transition-colors font-medium">
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </form>
        </nav>
      </div>
    </div>
  );
}
