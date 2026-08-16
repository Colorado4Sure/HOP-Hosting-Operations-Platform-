'use client';

import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  CircleDollarSign,
  CreditCard,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Server,
  User,
  UserCircle2,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuthStore } from '@/store/auth.store';
import { authApi } from '@/lib/api/auth';
import { getInitials } from '@/lib/utils';

const navLinks: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Overview', href: '/portal/dashboard', icon: LayoutDashboard },
  { label: 'Servers', href: '/portal/servers', icon: Server },
  { label: 'Domains', href: '/portal/domains', icon: Globe },
  { label: 'Usage', href: '/portal/usage', icon: BarChart3 },
  { label: 'Payments', href: '/portal/billing', icon: CreditCard },
  { label: 'Help Center', href: '/portal/support', icon: MessageSquare },
  { label: 'Earn', href: '/portal/affiliates', icon: CircleDollarSign },
  { label: 'Account', href: '/portal/profile', icon: UserCircle2 },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, clearAuth, tokens, hasHydrated } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (!user) {
      router.replace('/login');
    } else if (user.role !== 'Client') {
      router.replace('/dashboard');
    }
  }, [hasHydrated, user, router]);

  if (!hasHydrated) return null;
  if (!user) return null;
  if (user.role !== 'Client') return null;

  async function handleLogout() {
    try {
      if (tokens?.refreshToken) await authApi.logout(tokens.refreshToken);
    } finally {
      clearAuth();
      router.push('/login');
    }
  }

  const initials = getInitials(user.firstName ?? '', user.lastName ?? '');

  return (
    <div className="flex h-screen overflow-hidden bg-[hsl(var(--app-bg))] text-[hsl(var(--panel-text))]">
      <aside className="hidden h-screen w-72 shrink-0 flex-col overflow-hidden border-r border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-bg))] text-[hsl(var(--sidebar-foreground))] md:flex">
        <div className="sticky top-0 z-20 border-b border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-bg))] px-5 py-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[hsl(var(--panel-muted))]">
            Client Area
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1.5">
            {navLinks.map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');

              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-sky-400/30 bg-[hsl(var(--panel-accent))] text-[hsl(var(--panel-text))] shadow-inner shadow-sky-500/10'
                        : 'text-[hsl(var(--sidebar-foreground))] opacity-80 hover:bg-[hsl(var(--sidebar-surface))] hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-sky-400/50 bg-sky-500/10 text-sky-500'
                          : 'border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-surface))] text-[hsl(var(--sidebar-foreground))]'
                      }`}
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

        <div className="sticky bottom-0 z-20 border-t border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-bg))] px-3 py-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[hsl(var(--sidebar-foreground))] opacity-80 transition-colors hover:bg-[hsl(var(--sidebar-surface))] hover:opacity-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-surface))]">
              <LogOut className="h-4 w-4" />
            </span>
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[hsl(var(--app-bg))]">
        <header className="sticky top-0 z-40 border-b border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))]/90 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-end px-4 md:px-6">
            <div className="flex items-center gap-2 md:pr-2">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="font-normal">
                    <p className="text-sm font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/portal/profile">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 border-r border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-bg))] p-0 text-[hsl(var(--sidebar-foreground))]">
                  <div className="border-b border-[hsl(var(--panel-border))] px-4 py-5">
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[hsl(var(--panel-muted))]">
                      Client Area
                    </p>
                  </div>
                  <nav className="px-3 py-4">
                    <ul className="space-y-1.5">
                      {navLinks.map(({ label, href, icon: Icon }) => {
                        const isActive = pathname === href || pathname.startsWith(href + '/');

                        return (
                          <li key={href}>
                            <Link
                              href={href}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'border border-sky-400/30 bg-[hsl(var(--panel-accent))] text-[hsl(var(--panel-text))]'
                                  : 'text-[hsl(var(--sidebar-foreground))] opacity-80 hover:bg-[hsl(var(--sidebar-surface))] hover:opacity-100'
                              }`}
                            >
                              <span
                                className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                                  isActive
                                    ? 'border-sky-400/50 bg-sky-500/10 text-sky-500'
                                    : 'border-[hsl(var(--panel-border))] bg-[hsl(var(--sidebar-surface))] text-[hsl(var(--sidebar-foreground))]'
                                }`}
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
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
