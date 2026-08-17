"use client";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Box,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Cloud,
  CreditCard,
  Database,
  Globe,
  HardDrive,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  MoreVertical,
  Plus,
  Rocket,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Terminal,
  TrendingUp,
  UploadCloud,
  Users,
  XCircle,
} from "lucide-react";

import { useState } from "react";

const servers = [
  {
    name: "Production Server",
    id: "srv-prod-01",
    cpu: "4 vCPU",
    ram: "8 GB RAM",
    disk: "80 GB NVMe",
    usage: 32,
    status: "Online",
  },
  {
    name: "API Server",
    id: "srv-api-01",
    cpu: "2 vCPU",
    ram: "4 GB RAM",
    disk: "40 GB NVMe",
    usage: 26,
    status: "Online",
  },
  {
    name: "Staging Server",
    id: "srv-staging-01",
    cpu: "2 vCPU",
    ram: "4 GB RAM",
    disk: "40 GB NVMe",
    usage: 14,
    status: "Stopped",
  },
];

const deployments = [
  {
    name: "api-service",
    server: "Production",
    status: "Success",
    time: "4m ago",
  },
  {
    name: "frontend",
    server: "Production",
    status: "Success",
    time: "31m ago",
  },
  {
    name: "worker",
    server: "API Server",
    status: "Success",
    time: "1h ago",
  },
  {
    name: "cron-worker",
    server: "Production",
    status: "Failed",
    time: "2h ago",
  },
];

const activities = [
  {
    title: "Deployment successful",
    description: "api-service deployed to Production",
    time: "4m ago",
    type: "success",
  },
  {
    title: "Backup completed",
    description: "Database backup on Production Server",
    time: "3h ago",
    type: "backup",
  },
  {
    title: "Server restarted",
    description: "API Server was restarted",
    time: "5h ago",
    type: "server",
  },
  {
    title: "SSL certificate renewed",
    description: "example.com",
    time: "Yesterday",
    type: "success",
  },
];

export default function OverviewPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050914] text-white">
      <div className="flex">

        {/* =====================================================
            SIDEBAR
        ===================================================== */}

        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[250px] border-r border-white/[0.06] bg-[#07101f] lg:block">

          {/* Logo */}
          <div className="flex h-[82px] items-center gap-3 px-6">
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

          {/* Navigation */}
          <nav className="px-3">

            <NavItem
              icon={<LayoutDashboard size={18} />}
              label="Overview"
              active
            />

            <div className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Infrastructure
            </div>

            <NavItem
              icon={<Server size={18} />}
              label="Servers"
            />

            <NavItem
              icon={<Rocket size={18} />}
              label="Deployments"
            />

            <NavItem
              icon={<Database size={18} />}
              label="Databases"
            />

            <NavItem
              icon={<HardDrive size={18} />}
              label="Backups"
            />

            <NavItem
              icon={<Activity size={18} />}
              label="Activity"
            />

            <div className="my-5 border-t border-white/[0.05]" />

            <NavItem
              icon={<Globe size={18} />}
              label="Domains"
            />

            <NavItem
              icon={<TrendingUp size={18} />}
              label="Usage"
            />

            <NavItem
              icon={<CreditCard size={18} />}
              label="Payments"
            />

            <NavItem
              icon={<LifeBuoy size={18} />}
              label="Support"
            />

            <NavItem
              icon={<SparkleIcon />}
              label="What's New"
            />

            <div className="my-5 border-t border-white/[0.05]" />

            <NavItem
              icon={<Settings size={18} />}
              label="Account"
              expandable
            />

          </nav>

          {/* User */}
          <div className="absolute bottom-4 left-3 right-3">
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-600 text-sm font-bold">
                C
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  Colorado Akpan
                </p>

                <p className="text-xs text-slate-500">
                  Personal Account
                </p>
              </div>

              <MoreVertical size={16} className="text-slate-600" />
            </div>
          </div>
        </aside>

        {/* =====================================================
            MAIN
        ===================================================== */}

        <main className="min-h-screen w-full lg:ml-[250px]">

          {/* Header */}
          <header className="flex items-center justify-between px-6 py-6 lg:px-8">

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Good evening, Colorado 👋
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Everything is running smoothly.
              </p>
            </div>

            <div className="flex items-center gap-3">

              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden h-11 w-[285px] items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0b1424] px-4 text-sm text-slate-500 transition hover:border-white/[0.12] md:flex"
              >
                <Search size={17} />
                <span>Search anything...</span>
                <kbd className="ml-auto rounded bg-white/[0.05] px-2 py-1 text-[10px]">
                  ⌘ K
                </kbd>
              </button>

              {/* Notification */}
              <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.07] bg-[#0b1424] text-slate-400 transition hover:text-white">
                <Bell size={18} />

                <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {/* Launch */}
              <button className="flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-medium shadow-lg shadow-violet-600/20 transition hover:scale-[1.01] hover:from-violet-500 hover:to-indigo-500">
                <Plus size={17} />
                Launch Server
                <ChevronDown size={15} className="ml-1 opacity-70" />
              </button>

            </div>
          </header>

          <div className="space-y-5 px-6 pb-10 lg:px-8">

            {/* =================================================
                SYSTEM HEALTH
            ================================================= */}

            <section className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#0b1729] to-[#08111f] p-5">

              <div className="mb-5 flex items-center justify-between">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Infrastructure Health
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Updated just now
                </div>

              </div>

              <div className="grid grid-cols-2 gap-6 lg:grid-cols-5">

                {/* System status */}
                <div className="col-span-2 flex items-center gap-4 lg:col-span-2">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 ring-1 ring-emerald-500/20">
                    <CheckCircle2
                      size={25}
                      className="text-emerald-400"
                    />
                  </div>

                  <div>
                    <p className="font-medium">
                      All Systems Operational
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Your infrastructure is healthy.
                    </p>

                    <button className="mt-2 text-xs text-violet-400 hover:text-violet-300">
                      View status page →
                    </button>
                  </div>

                </div>

                <Metric
                  icon={<Server size={19} />}
                  value="3"
                  label="Servers"
                  sub="Active"
                />

                <Metric
                  icon={<Box size={19} />}
                  value="12"
                  label="Applications"
                  sub="Running"
                />

                <Metric
                  icon={<Database size={19} />}
                  value="4"
                  label="Databases"
                  sub="Active"
                />

              </div>

              {/* Mini usage */}
              <div className="mt-6 grid gap-4 border-t border-white/[0.05] pt-5 md:grid-cols-3">

                <MiniProgress
                  label="CPU"
                  value={34}
                />

                <MiniProgress
                  label="RAM"
                  value={47}
                />

                <MiniProgress
                  label="Storage"
                  value={38}
                />

              </div>

            </section>

            {/* =================================================
                SERVERS + ATTENTION
            ================================================= */}

            <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">

              {/* Servers */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                <SectionHeader
                  title="Your Servers"
                  action="View all"
                />

                <div className="mt-4 space-y-2">

                  {servers.map((server) => (
                    <ServerRow
                      key={server.id}
                      server={server}
                    />
                  ))}

                </div>

                {/* Launch */}
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/[0.03] py-3 text-sm text-violet-400 transition hover:border-violet-400/50 hover:bg-violet-500/[0.06]">
                  <Plus size={17} />
                  Launch New Server
                </button>

              </section>

              {/* Attention */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                <SectionHeader
                  title="Attention Needed"
                  action="View all"
                />

                <div className="mt-4 space-y-2">

                  <AlertItem
                    type="warning"
                    title="Database backup failed"
                    description="Production Server · 18 minutes ago"
                  />

                  <AlertItem
                    type="warning"
                    title="Storage usage is above 80%"
                    description="API Server · 2 hours ago"
                  />

                  <AlertItem
                    type="success"
                    title="SSL certificate renewed"
                    description="Web Server · Today"
                  />

                </div>

                <button className="mt-4 w-full text-center text-xs text-violet-400 hover:text-violet-300">
                  Go to issues center →
                </button>

              </section>

            </div>

            {/* =================================================
                LOWER GRID
            ================================================= */}

            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">

              {/* Resource Usage */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                <SectionHeader
                  title="Resource Usage"
                  action="View all"
                />

                <div className="mt-5 space-y-5">

                  <UsageRow
                    icon={<Cloud size={16} />}
                    label="CPU Usage"
                    value="34%"
                  />

                  <UsageRow
                    icon={<Activity size={16} />}
                    label="RAM Usage"
                    value="47%"
                  />

                  <UsageRow
                    icon={<HardDrive size={16} />}
                    label="Storage"
                    value="38%"
                  />

                  <UsageRow
                    icon={<UploadCloud size={16} />}
                    label="Network Out"
                    value="18%"
                  />

                </div>

                <div className="mt-5 border-t border-white/[0.05] pt-4 text-center text-xs text-slate-500">
                  Period: Last 24 hours
                </div>

              </section>

              {/* Deployments */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                <SectionHeader
                  title="Recent Deployments"
                  action="View all"
                />

                <div className="mt-4 space-y-1">

                  {deployments.map((deployment) => (
                    <DeploymentRow
                      key={deployment.name}
                      deployment={deployment}
                    />
                  ))}

                </div>

              </section>

              {/* Activity */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                <SectionHeader
                  title="Recent Activity"
                  action="View all"
                />

                <div className="mt-4 space-y-4">

                  {activities.map((activity) => (
                    <ActivityRow
                      key={activity.title}
                      activity={activity}
                    />
                  ))}

                </div>

              </section>

              {/* Right column */}
              <div className="space-y-5">

                {/* Domains */}
                <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                  <SectionHeader
                    title="Domains"
                    action="Manage all"
                  />

                  <div className="mt-4 space-y-3">

                    <DomainRow
                      domain="example.com"
                      status="Active"
                    />

                    <DomainRow
                      domain="api.example.com"
                      status="Active"
                    />

                    <DomainRow
                      domain="app.example.com"
                      status="SSL expiring"
                      warning
                    />

                  </div>

                </section>

                {/* Account */}
                <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

                  <SectionHeader
                    title="Account Overview"
                    action="Manage"
                  />

                  <div className="mt-4">

                    <p className="text-xs text-slate-500">
                      Next payment
                    </p>

                    <p className="mt-1 text-2xl font-semibold">
                      ₦48,000
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Due on Sep 16, 2026
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Auto-renew enabled
                    </div>

                  </div>

                </section>

              </div>

            </div>

            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-5">

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick Actions
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

                <QuickAction
                  icon={<Plus size={19} />}
                  title="Launch Server"
                  description="Create a new server"
                />

                <QuickAction
                  icon={<Rocket size={19} />}
                  title="Deploy Application"
                  description="Deploy to existing server"
                />

                <QuickAction
                  icon={<Database size={19} />}
                  title="Create Database"
                  description="Add a new database"
                />

                <QuickAction
                  icon={<UploadCloud size={19} />}
                  title="Backup Now"
                  description="Run server backup"
                />

                <QuickAction
                  icon={<Globe size={19} />}
                  title="Add Domain"
                  description="Connect a domain"
                />

                <QuickAction
                  icon={<LifeBuoy size={19} />}
                  title="Open Support"
                  description="Get help from our team"
                />

              </div>

            </section>

          </div>
        </main>
      </div>
    </div>
  );
}


/* =============================================================
   COMPONENTS
============================================================= */

function NavItem({
  icon,
  label,
  active = false,
  expandable = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  expandable?: boolean;
}) {
  return (
    <button
      className={`
        group flex w-full items-center gap-3 rounded-lg px-3 py-2.5
        text-sm transition
        ${
          active
            ? "bg-violet-500/15 text-white shadow-inner"
            : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
        }
      `}
    >
      <span
        className={
          active
            ? "text-violet-400"
            : "text-slate-500 group-hover:text-slate-300"
        }
      >
        {icon}
      </span>

      <span>{label}</span>

      {expandable && (
        <ChevronDown
          size={14}
          className="ml-auto text-slate-600"
        />
      )}
    </button>
  );
}


function Metric({
  icon,
  value,
  label,
  sub,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3 border-l border-white/[0.05] pl-5">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
        {icon}
      </div>

      <div>
        <p className="text-xl font-semibold">{value}</p>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-[10px] text-slate-600">{sub}</p>
      </div>

    </div>
  );
}


function MiniProgress({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-4">

      <span className="w-14 text-xs text-slate-500">
        {label}
      </span>

      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400"
          style={{ width: `${value}%` }}
        />
      </div>

      <span className="w-10 text-right text-xs font-medium">
        {value}%
      </span>

    </div>
  );
}


function SectionHeader({
  title,
  action,
}: {
  title: string;
  action: string;
}) {
  return (
    <div className="flex items-center justify-between">

      <h3 className="text-sm font-semibold">
        {title}
      </h3>

      <button className="text-xs text-violet-400 transition hover:text-violet-300">
        {action} →
      </button>

    </div>
  );
}


function ServerRow({
  server,
}: {
  server: (typeof servers)[number];
}) {
  const online = server.status === "Online";

  return (
    <div className="group flex items-center gap-4 rounded-xl border border-white/[0.05] bg-white/[0.015] p-4 transition hover:border-white/[0.1] hover:bg-white/[0.025]">

      <span
        className={`h-2 w-2 rounded-full ${
          online ? "bg-emerald-400" : "bg-amber-400"
        }`}
      />

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
        <Server size={18} />
      </div>

      <div className="min-w-[150px] flex-1">

        <p className="text-sm font-medium">
          {server.name}
        </p>

        <p className="mt-0.5 text-[11px] text-slate-600">
          {server.id}
        </p>

      </div>

      <div className="hidden text-xs text-slate-500 md:block">
        {server.cpu}
      </div>

      <div className="hidden text-xs text-slate-500 lg:block">
        {server.ram}
      </div>

      <div className="hidden text-xs text-slate-500 xl:block">
        {server.disk}
      </div>

      <div className="hidden w-24 items-center gap-2 md:flex">

        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
          <div
            className="h-full rounded-full bg-violet-500"
            style={{
              width: `${server.usage}%`,
            }}
          />
        </div>

        <span className="text-[10px] text-slate-500">
          {server.usage}%
        </span>

      </div>

      <span
        className={`text-xs ${
          online ? "text-emerald-400" : "text-amber-400"
        }`}
      >
        {server.status}
      </span>

      <button className="text-slate-600 transition hover:text-white">
        <MoreVertical size={16} />
      </button>

    </div>
  );
}


function AlertItem({
  type,
  title,
  description,
}: {
  type: "warning" | "success";
  title: string;
  description: string;
}) {
  const warning = type === "warning";

  return (
    <button className="flex w-full items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.015] p-3 text-left transition hover:bg-white/[0.04]">

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          warning
            ? "bg-amber-500/10 text-amber-400"
            : "bg-emerald-500/10 text-emerald-400"
        }`}
      >
        {warning ? (
          <AlertTriangle size={17} />
        ) : (
          <CheckCircle2 size={17} />
        )}
      </div>

      <div className="min-w-0 flex-1">

        <p className="truncate text-xs font-medium">
          {title}
        </p>

        <p className="mt-1 truncate text-[10px] text-slate-600">
          {description}
        </p>

      </div>

      <ArrowUpRight
        size={14}
        className="text-slate-700"
      />

    </button>
  );
}


function UsageRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <span className="text-violet-400">
            {icon}
          </span>

          <span className="text-xs text-slate-400">
            {label}
          </span>

        </div>

        <span className="text-xs font-medium">
          {value}
        </span>

      </div>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.05]">

        <div
          className="h-full w-[38%] rounded-full bg-violet-500"
        />

      </div>

    </div>
  );
}


function DeploymentRow({
  deployment,
}: {
  deployment: (typeof deployments)[number];
}) {
  const success = deployment.status === "Success";

  return (
    <div className="flex items-center gap-3 border-b border-white/[0.04] py-3 last:border-0">

      <div
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${
          success
            ? "bg-emerald-500/10 text-emerald-400"
            : "bg-red-500/10 text-red-400"
        }`}
      >
        {success ? (
          <CheckCircle2 size={14} />
        ) : (
          <XCircle size={14} />
        )}
      </div>

      <div className="min-w-0 flex-1">

        <p className="truncate text-xs font-medium">
          {deployment.name}
        </p>

        <p className="text-[10px] text-slate-600">
          {deployment.server}
        </p>

      </div>

      <span
        className={`rounded-full px-2 py-1 text-[9px] ${
          success
            ? "bg-emerald-500/10 text-emerald-400"
            : "bg-red-500/10 text-red-400"
        }`}
      >
        {deployment.status}
      </span>

      <span className="text-[10px] text-slate-600">
        {deployment.time}
      </span>

    </div>
  );
}


function ActivityRow({
  activity,
}: {
  activity: (typeof activities)[number];
}) {
  return (
    <div className="flex gap-3">

      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />

      <div className="min-w-0 flex-1">

        <div className="flex justify-between gap-2">

          <p className="truncate text-xs font-medium">
            {activity.title}
          </p>

          <span className="shrink-0 text-[10px] text-slate-600">
            {activity.time}
          </span>

        </div>

        <p className="mt-1 truncate text-[10px] text-slate-600">
          {activity.description}
        </p>

      </div>

    </div>
  );
}


function DomainRow({
  domain,
  status,
  warning = false,
}: {
  domain: string;
  status: string;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">

      <Globe size={14} className="text-slate-600" />

      <span className="min-w-0 flex-1 truncate text-xs">
        {domain}
      </span>

      <span
        className={`text-[10px] ${
          warning
            ? "text-amber-400"
            : "text-emerald-400"
        }`}
      >
        {status}
      </span>

    </div>
  );
}


function QuickAction({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <button className="group flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3 text-left transition hover:border-violet-500/20 hover:bg-violet-500/[0.04]">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500/20">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="truncate text-xs font-medium">
          {title}
        </p>

        <p className="mt-0.5 truncate text-[10px] text-slate-600">
          {description}
        </p>

      </div>

    </button>
  );
}


function SparkleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.8 5.2L5 10l5.2 1.8L12 17l1.8-5.2L19 10l-5.2-1.8L12 3Z" />
      <path d="m19 16-.8 2.2L16 19l2.2.8L19 22l.8-2.2L22 19l-2.2-.8L19 16Z" />
    </svg>
  );
}