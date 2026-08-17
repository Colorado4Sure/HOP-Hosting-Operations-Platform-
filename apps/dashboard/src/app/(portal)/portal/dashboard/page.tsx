"use client";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Database,
  Globe,
  HardDrive,
  LifeBuoy,
  MoreVertical,
  Network,
  Plus,
  Rocket,
  Server,
  UploadCloud,
  XCircle,
} from "lucide-react";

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

export default function PortalDashboardPage() {
  return (
    <div className="space-y-5 px-3 pb-6 sm:px-4 md:px-5 lg:px-8">
      {/* =================================================
          SYSTEM HEALTH
      ================================================= */}

      <section className="overflow-hidden rounded-md border border-white/[0.07] bg-gradient-to-br from-[#0b1729] to-[#08111f] px-4 py-4 sm:px-5">

        {/* Section title */}
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Infrastructure Health
        </p>

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">

          {/* =================================================
              SYSTEM STATUS
          ================================================= */}

          <div className="flex items-center gap-3 xl:min-w-[245px] xl:pr-6">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00c100]/10 ring-1 ring-[#00c100]/20">
              <CheckCircle2
                size={22}
                strokeWidth={2.5}
                className="text-[#00c100]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                All Systems Operational
              </p>

              <p className="mt-0.5 text-[10px] text-slate-500">
                Your infrastructure is healthy and active.
              </p>

              <button className="mt-1.5 text-[11px] font-medium text-violet-400 transition hover:text-violet-300">
                View status page →
              </button>
            </div>

          </div>

          {/* Divider */}
          <div className="hidden h-12 w-px bg-white/[0.06] xl:block" />

          {/* =================================================
              SERVERS
          ================================================= */}

          <div className="flex items-center gap-3 xl:flex-1 xl:px-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500/10">
              <Server
                size={19}
                className="text-sky-400"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold leading-none text-white">
                  3
                </span>

                <span className="text-xs text-slate-300">
                  Servers
                </span>
              </div>

              <p className="mt-1 text-[10px] text-slate-500">
                Active
              </p>
            </div>

          </div>

          {/* Divider */}
          <div className="hidden h-12 w-px bg-white/[0.06] xl:block" />

          {/* =================================================
              APPLICATIONS
          ================================================= */}

          <div className="flex items-center gap-3 xl:flex-1 xl:px-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
              <Box
                size={19}
                className="text-[#00c100]"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold leading-none text-white">
                  12
                </span>

                <span className="text-xs text-slate-300">
                  Applications
                </span>
              </div>

              <p className="mt-1 text-[10px] text-slate-500">
                Running
              </p>
            </div>

          </div>

          {/* Divider */}
          <div className="hidden h-12 w-px bg-white/[0.06] xl:block" />

          {/* =================================================
              DATABASES
          ================================================= */}

          <div className="flex items-center gap-3 xl:flex-1 xl:px-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/10">
              <Database
                size={19}
                className="text-violet-400"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold leading-none text-white">
                  4
                </span>

                <span className="text-xs text-slate-300">
                  Databases
                </span>
              </div>

              <p className="mt-1 text-[10px] text-slate-500">
                Active
              </p>
            </div>

          </div>

          {/* Divider */}
          <div className="hidden h-12 w-px bg-white/[0.06] xl:block" />

          {/* =================================================
              RESOURCE USAGE
          ================================================= */}

          <div className="flex w-full max-w-[240px] flex-col gap-2 xl:ml-5 xl:w-[240px] xl:shrink-0">

            {/* CPU */}
            <div className="flex items-center gap-3">

              <span className="w-12 text-[10px] font-medium text-slate-300">
                CPU
              </span>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: "34%" }}
                />
              </div>

              <span className="w-7 text-right text-[10px] text-slate-300">
                34%
              </span>

            </div>

            {/* RAM */}
            <div className="flex items-center gap-3">

              <span className="w-12 text-[10px] font-medium text-slate-300">
                RAM
              </span>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: "47%" }}
                />
              </div>

              <span className="w-7 text-right text-[10px] text-slate-300">
                47%
              </span>

            </div>

            {/* Storage */}
            <div className="flex items-center gap-3">

              <span className="w-12 text-[10px] font-medium text-slate-300">
                Storage
              </span>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-[#00c100]"
                  style={{ width: "38%" }}
                />
              </div>

              <span className="w-7 text-right text-[10px] text-slate-300">
                38%
              </span>

            </div>

          </div>

        </div>

      </section>
      
      {/* =================================================
                SERVERS + ATTENTION
      ================================================= */}
      
      <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">

              {/* Servers */}
              <section className="rounded-2xl border border-white/[0.07] bg-[#091321] p-4 sm:p-5">

                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                    Your Servers
                  </h3>

                  <button className="text-xs text-violet-400 transition hover:text-violet-300">
                    View all →
                  </button>
                </div>

                <div className="mt-4 space-y-2">

                  {servers.map((server) => (
                    <ServerRow
                      key={server.id}
                      server={server}
                    />
                  ))}

                </div>

                {/* Launch */}
                <button className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/[0.03] py-3.5 text-left transition hover:border-violet-400/50 hover:bg-violet-500/[0.06]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                    <Plus size={19} />
                  </span>

                  <span>
                    <span className="block text-sm font-medium text-violet-400">
                      Launch New Server
                    </span>
                    <span className="block text-xs text-slate-500">
                      Deploy in seconds. Anytime, anywhere.
                    </span>
                  </span>
                </button>

              </section>

              {/* Attention */}
              <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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
              {/* =================================================
                  RESOURCE USAGE
              ================================================= */}
              <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#091321]">

                {/* Header */}
                <div className="flex items-center justify-between px-5 pt-4">
                  <h3 className="text-xs font-medium uppercase tracking-wide text-slate-300">
                    Resource Usage
                  </h3>

                  <button className="flex items-center gap-1 text-xs text-violet-400 transition hover:text-violet-300">
                    View all
                    <span className="text-[14px]">→</span>
                  </button>
                </div>

                {/* Usage rows */}
                <div className="mt-4 space-y-3 px-5 pb-5">

                  {/* CPU */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                      <Cpu size={16} strokeWidth={1.8} />
                    </div>

                    <span className="w-[76px] shrink-0 text-xs font-medium text-slate-200">
                      CPU Usage
                    </span>

                    <div className="flex flex-1 items-center justify-end gap-3">
                      <svg
                        viewBox="0 0 72 24"
                        className="h-6 w-[52%]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M1 15
                            C5 15 6 14 9 11
                            C12 8 15 8 18 9
                            C21 10 23 15 26 17
                            C29 19 31 16 34 13
                            C37 10 39 8 42 10
                            C45 12 47 17 50 18
                            C53 19 55 15 58 12
                            C61 9 64 12 66 14
                            C68 16 70 12 72 9"
                          stroke="#2498F3"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      <span className="w-7 text-right text-[12px] font-medium text-slate-200">
                        34%
                      </span>
                    </div>
                  </div>

                  {/* RAM */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-[#00c100]">
                      <Activity size={16} strokeWidth={1.8} />
                    </div>

                    <span className="w-[76px] shrink-0 text-xs font-medium text-slate-200">
                      RAM Usage
                    </span>

                    <div className="flex flex-1 items-center justify-end gap-3">
                      <svg
                        viewBox="0 0 72 24"
                        className="h-6 w-[52%]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M1 16
                            C5 16 7 16 10 14
                            C13 12 15 13 18 13
                            C21 13 23 12 26 10
                            C29 8 31 8 34 10
                            C37 12 39 17 42 18
                            C45 19 47 14 50 12
                            C53 10 55 12 58 14
                            C61 16 63 15 66 14
                            C68 13 70 14 72 13"
                          stroke="#22C55E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      <span className="w-7 text-right text-[12px] font-medium text-slate-200">
                        47%
                      </span>
                    </div>
                  </div>

                  {/* Storage */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                      <HardDrive size={16} strokeWidth={1.8} />
                    </div>

                    <span className="w-[76px] shrink-0 text-xs font-medium text-slate-200">
                      Storage
                    </span>

                    <div className="flex flex-1 items-center justify-end gap-3">
                      <svg
                        viewBox="0 0 72 24"
                        className="h-6 w-[52%]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M1 14
                            C5 14 7 13 10 10
                            C13 7 16 8 19 10
                            C22 12 24 16 27 17
                            C30 18 32 16 35 13
                            C38 10 40 9 43 10
                            C46 11 48 16 51 17
                            C54 18 56 16 59 14
                            C62 12 64 13 67 15
                            C69 17 71 15 72 14"
                          stroke="#A855F7"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      <span className="w-7 text-right text-[12px] font-medium text-slate-200">
                        38%
                      </span>
                    </div>
                  </div>

                  {/* Network */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Network size={16} strokeWidth={1.8} />
                    </div>

                    <span className="w-[76px] shrink-0 text-xs font-medium text-slate-200">
                      Network Out
                    </span>

                    <div className="flex flex-1 items-center justify-end gap-3">
                      <svg
                        viewBox="0 0 72 24"
                        className="h-6 w-[52%]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M1 15
                            C4 15 6 13 9 12
                            C12 11 14 13 17 14
                            C20 15 22 12 25 9
                            C28 6 30 7 33 10
                            C36 13 38 18 41 18
                            C44 18 46 14 49 12
                            C52 10 54 12 57 14
                            C60 16 63 16 66 14
                            C69 12 70 12 72 13"
                          stroke="#35D4E8"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      <span className="w-7 text-right text-[12px] font-medium text-slate-200">
                        18%
                      </span>
                    </div>
                  </div>

                </div>

                {/* Footer */}
                <div className="flex items-center justify-center gap-2 border-t border-white/[0.05] py-4 text-[12px] text-slate-400">
                  <span>Period: Last 24 hours</span>
                  <ChevronDown size={13} className="text-slate-500" />
                </div>

              </section>

              {/* Deployments */}
              <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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
              <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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
                <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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
                <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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

                    <div className="mt-4 flex items-center gap-2 text-xs text-[#00c100]">
                      <span className="h-2 w-2 rounded-full bg-[#00c100]" />
                      Auto-renew enabled
                    </div>

                  </div>

                </section>

              </div>

            </div>

            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">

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
  );
}


/* =============================================================
   COMPONENTS
============================================================= */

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
    <div className="group flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-[#0b1726]/80 p-3.5 transition hover:border-white/[0.1] hover:bg-white/[0.025] sm:flex-row sm:items-center sm:gap-4 sm:px-4">

      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className={`h-2 w-2 rounded-full ${
            online ? "bg-[#00c100]" : "bg-amber-400"
          }`}
        />

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-400">
          <Server size={19} />
        </div>

        <div className="min-w-0 flex-1 sm:min-w-[150px]">
          <p className="text-sm font-medium">
            {server.name}
          </p>

          <p className="mt-0.5 text-[11px] text-slate-600">
            {server.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 sm:contents">
        <div className="hidden text-xs text-slate-500 md:block">
          {server.cpu}
        </div>

        <div className="hidden text-xs text-slate-500 lg:block">
          {server.ram}
        </div>

        <div className="hidden text-xs text-slate-500 xl:block">
          {server.disk}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <span className="w-8 text-right text-sm font-medium text-slate-200">
            {server.usage}%
          </span>

          <span className="w-7 text-[10px] text-slate-400">
            CPU
          </span>

          <svg
            viewBox="0 0 72 24"
            className="h-6 w-24"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1 15 C6 15 7 13 11 14 C15 15 16 12 20 14 C24 16 25 18 29 16 C33 14 34 8 38 9 C42 10 43 17 47 16 C51 15 52 10 56 12 C60 14 61 18 64 16 C67 14 69 8 72 7"
              stroke="#2498F3"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="hidden w-24 items-center gap-2 md:flex xl:hidden">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
            <div
              className="h-full rounded-full bg-violet-500"
              style={{ width: `${server.usage}%` }}
            />
          </div>

          <span className="text-[10px] text-slate-500">
            {server.usage}%
          </span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3 sm:ml-0">
        <span
          className={`text-xs ${
            online ? "text-[#00c100]" : "text-amber-400"
          }`}
        >
          {server.status}
        </span>

        <button className="text-slate-600 transition hover:text-white">
          <MoreVertical size={16} />
        </button>
      </div>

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
            : "bg-[#00c100]/10 text-[#00c100]"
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


function DeploymentRow({
  deployment,
}: {
  deployment: (typeof deployments)[number];
}) {
  const success = deployment.status === "Success";

  return (
    <div className="flex flex-col gap-2 border-b border-white/[0.04] py-3 last:border-0 sm:flex-row sm:items-center sm:gap-3">

      <div className="flex items-center gap-3 sm:flex-1">
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
            success
              ? "bg-emerald-500/10 text-[#00c100]"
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
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span
          className={`rounded-full px-2 py-1 text-[9px] ${
            success
              ? "bg-emerald-500/10 text-[#00c100]"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {deployment.status}
        </span>

        <span className="text-[10px] text-slate-600">
          {deployment.time}
        </span>
      </div>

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
            : "text-[#00c100]"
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



