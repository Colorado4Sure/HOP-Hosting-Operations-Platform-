'use client';

import { useState, useEffect, type ReactNode, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  TrendingUp,
  Bell,
  ChevronDown,
  CircleDollarSign,
  CreditCard,
  Globe,
  LayoutDashboard,
  Menu,
  MoreVertical,
  Search,
  Server,
  UserCircle2,
  Database,
  Activity,
  HardDrive,
  type LucideIcon,
  Cloud,
  Rocket,
  LifeBuoy,
  SparkleIcon,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuthStore } from '@/store/auth.store';
import { authApi } from '@/lib/api/auth';
import { getInitials } from '@/lib/utils';
import NavItem from '@/components/ui/navItem';


const navLinks: { label: string; href: string; icon: LucideIcon; category: string }[] = [
  { label: 'Overview', href: '/portal/dashboard', icon: LayoutDashboard, category: 'Overview' },
  { label: 'Servers', href: '/portal/servers', icon: Server, category: 'Infrastructure' },
  { label: 'Deployments', href: '/portal/deployments', icon: Rocket, category: 'Infrastructure' },
  { label: 'Databases', href: '/portal/databases', icon: Database, category: 'Infrastructure' },
  { label: 'Backups', href: '/portal/backups', icon: HardDrive, category: 'Infrastructure' },
  { label: 'Activity', href: '/portal/activity', icon: Activity, category: 'Infrastructure' },
  { label: 'Domains', href: '/portal/domains', icon: Globe, category: 'Services' },
  { label: 'Usage', href: '/portal/usage', icon: TrendingUp, category: 'Services' },
  { label: 'Payments', href: '/portal/billing', icon: CreditCard, category: 'Services' },
  { label: 'Support', href: '/portal/support', icon: LifeBuoy, category: 'Services' },
  { label: "What's New", href: '/portal/whats-new', icon: SparkleIcon, category: 'Services' },
  { label: 'Earn', href: '/portal/affiliates', icon: CircleDollarSign, category: 'Services' },
  { label: 'Account', href: '/portal/profile', icon: UserCircle2, category: 'Account' },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, clearAuth, tokens, hasHydrated } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);


  
const searchRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  const handleShortcut = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchRef.current?.focus();
    }
  };

  window.addEventListener("keydown", handleShortcut);

  return () => {
    window.removeEventListener("keydown", handleShortcut);
  };
}, []);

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
    <div className="flex h-screen overflow-hidden bg-[#07101f] text-white">
      <aside className="hidden w-[250px] shrink-0 flex-col border-r border-white/10 bg-[#091324] md:flex">
        <div className="flex h-[84px] items-center gap-3 border-b border-white/10 px-5">

          {/* Logo */}
          <div className="flex h-[82px] items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
              <Cloud className="h-5 w-5 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                HOP
              </h1>

              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Hosting Operations
              </p>
            </div>
            </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navLinks.filter(link => link.category === 'Overview').map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');
              return (
                <NavItem
                  icon={<Icon className="h-4 w-4" />}
                  label={label}
                  active={isActive}
                  href={href}
                />
              );
            })}
          
            <div className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Infrastructure
            </div>
            {navLinks.filter(link => link.category === 'Infrastructure').map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');
              return (
                <NavItem
                  icon={<Icon className="h-4 w-4" />}
                  label={label}
                  active={isActive}
                  href={href}
                />
              );
            })}
            
            <div className="my-5 border-t border-white/[0.05]" />

            {navLinks.filter(link => link.category === 'Services').map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');
              return (
                <NavItem
                  icon={<Icon className="h-4 w-4" />}
                  label={label}
                  active={isActive}
                  href={href}
                />
              );
            })}

            <div className="my-5 border-t border-white/[0.05]" />
            {navLinks.filter(link => link.category === 'Account').map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');
              return (
                <NavItem
                  icon={<Icon className="h-4 w-4" />}
                  label={label}
                  active={isActive}
                  href={href}
                />
              );
            })}
          {/* <ul className="space-y-1.5">
            {navLinks.map(({ label, href, icon: Icon, category }) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');

              if (category === 'Services') {
                return (
                  <div className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {category}
                  </div>
                );
              }
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-violet-400/30 bg-violet-500/15 text-white shadow-inner shadow-violet-500/10'
                        : 'text-slate-300 opacity-80 hover:bg-white/5 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-violet-400/40 bg-violet-500/10 text-violet-300'
                          : 'border-white/10 bg-[#0d1a2d] text-slate-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul> */}
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-violet-500 text-xs font-semibold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-[11px] text-slate-500">Personal Account</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Logout"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0b1525] text-slate-400 transition hover:text-white"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#050b17]">
        <header className="flex h-[84px] items-center justify-between border-b border-white/10 bg-[#050b17] px-5 lg:px-8">
        {/* Greeting */}
        <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-[-0.04em] text-white">
            Good evening, {user.lastName} 👋
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Everything is running smoothly.
          </p>
        </div>

        {/* Right Controls */}
        <div className="flex items-start gap-3">

          {/* Search */}
          <div className="hidden h-10 w-[270px] items-center gap-3 rounded-xl border border-white/10 bg-[#0c1324] px-3 text-xs text-slate-400 md:flex">
            <Search className="h-3.5 w-3.5 shrink-0" />

            <input
              ref={searchRef}
              type="search"
              placeholder="Search anything..."
              className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-500"
            />

            <kbd className="ml-auto inline-flex h-5 shrink-0 items-center rounded bg-white/5 px-2 text-[8px] text-slate-300">
              ⌘ K
            </kbd>
          </div>

          {/* Notification */}
          <button className="relative flex h-11 w-11 items-center justify-center text-slate-400 transition hover:text-white">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {/* Launch + Status */}
          <div className="flex flex-col items-end gap-1.5">
            <button className="flex items-center gap-2 rounded-sm bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs font-medium text-white shadow-lg shadow-violet-600/20 transition hover:from-violet-500 hover:to-indigo-500">
              <Plus className="h-3.5 w-3.5" />
              Launch Server
              <ChevronDown className="h-4 w-4 opacity-80" />
            </button>

            <div className="flex items-center gap-2 text-[10px] text-slate-300 font-medium mt-1">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00c100]" />
              Last updated: just now <RefreshCw className="ml-1 h-3 w-3 opacity-70" />
            </div>
          </div>

        </div>
      </header>

        <main className="flex-1 overflow-y-auto px-5 py-6 lg:px-8">{children}</main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="absolute right-4 top-4 z-50 md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-r border-white/10 bg-[#091324] p-0 text-slate-200">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-400 text-sm font-black text-white">
              H
            </div>
            <div className="leading-none">
              <div className="text-lg font-bold text-white">HOP</div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-slate-500">
                Client Area
              </div>
            </div>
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
                          ? 'border border-violet-400/30 bg-violet-500/15 text-white'
                          : 'text-slate-300 opacity-80 hover:bg-white/5 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isActive
                            ? 'border-violet-400/40 bg-violet-500/10 text-violet-300'
                            : 'border-white/10 bg-[#0d1a2d] text-slate-400'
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
  );
}
