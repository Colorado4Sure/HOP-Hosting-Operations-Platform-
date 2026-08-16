"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Receipt,
  Package,
  Server,
  Globe,
  MessageSquare,
  BarChart,
  Settings,
  Database,
  Activity,
  ShieldCheck,
  FileText,
  UserCog,
  Monitor,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
  /** Required permission string. 'admin-only' means SuperAdmin/Admin/Staff only. */
  permission?: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Servers", href: "/servers", icon: Server, permission: "servers:read" },
  { label: "Customers", href: "/clients", icon: Users, permission: "clients:read" },
  { label: "Plans", href: "/products", icon: Package, permission: "products:read" },
  { label: "Billing", href: "/billing/invoices", icon: Receipt, permission: "invoices:read" },
  { label: "Domains", href: "/domains", icon: Globe, permission: "domains:read" },
  { label: "Support", href: "/support", icon: MessageSquare, permission: "support:read" },
  { label: "Reports", href: "/reports", icon: BarChart, permission: "reports:read" },
  { label: "IP Management", href: "/network/ip-management", icon: Globe, permission: "ip-management:read" },
  { label: "Nodes", href: "/nodes", icon: Database, permission: "nodes:read" },
  { label: "Monitoring", href: "/monitoring", icon: Activity, permission: "monitoring:read" },
  { label: "Backups", href: "/backups", icon: Database, permission: "backups:read" },
  { label: "Security", href: "/security", icon: ShieldCheck, permission: "security:read" },
  { label: "Logs", href: "/logs", icon: FileText, permission: "logs:read" },
  { label: "Staff", href: "/staff", icon: UserCog, permission: "staff:read" },
  { label: "Audit Logs", href: "/audit-logs", icon: Monitor, permission: "audit-logs:read" },
  { label: "Settings", href: "/settings", icon: Settings, permission: "admin-only" },
];

const ADMIN_ROLES = new Set(["SuperAdmin", "Admin"]);

function hasAccess(
  permission: string | undefined,
  role: string,
  customPermissions: string[],
): boolean {
  if (!permission) return true; // Dashboard always visible
  if (ADMIN_ROLES.has(role)) return true; // Admins see everything
  if (permission === "admin-only") return false;
  // Staff / Reseller: check custom permissions
  return customPermissions.includes(permission);
}

interface AdminSidebarProps {
  onNavigate?: () => void;
}

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthStore();

  const role = user?.role ?? "";
  const customPermissions: string[] = (user as any)?.customPermissions ?? [];

  const visibleItems = NAV_ITEMS.filter((item) =>
    hasAccess(item.permission, role, customPermissions),
  );

  return (
    <aside className="flex h-full w-64 flex-col border-r border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-bg))] text-[hsl(var(--sidebar-foreground))]">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b border-[hsl(var(--panel-border))] px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--panel-accent-strong))] text-sm font-black text-white shadow-lg shadow-sky-500/20">
          H
        </div>
        <span className="text-lg font-bold text-[hsl(var(--sidebar-foreground))]">HOP Admin</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {visibleItems.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "border border-sky-400/30 bg-[hsl(var(--panel-accent))] text-[hsl(var(--panel-text))] shadow-inner shadow-sky-500/10"
                      : "text-[hsl(var(--sidebar-foreground))] opacity-80 hover:bg-[hsl(var(--sidebar-surface))] hover:opacity-100",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                      isActive
                        ? "border-sky-400/50 bg-sky-500/10 text-sky-500"
                        : "border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-surface))] text-[hsl(var(--sidebar-foreground))]",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-[hsl(var(--panel-border))] px-6 py-4 text-xs text-[hsl(var(--panel-muted))]">
        HOP &copy; {new Date().getFullYear()}
      </div>
    </aside>
  );
}
