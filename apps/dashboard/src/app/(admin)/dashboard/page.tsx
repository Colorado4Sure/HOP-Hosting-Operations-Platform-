"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { ArrowRight, Cpu, Database, HardDrive, MemoryStick, Server, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { reportsApi } from "@/lib/api/reports";
import { formatCurrency, formatDate } from "@/lib/utils";

const serverRows = [
  { name: "srv-001", customer: "John Doe", ip: "103.21.244.10", resources: "2 vCPU / 4GB / 30GB", status: "Online", statusTone: "success" },
  { name: "srv-002", customer: "Acme Ltd", ip: "103.21.244.11", resources: "4 vCPU / 8GB / 60GB", status: "Online", statusTone: "success" },
  { name: "srv-003", customer: "DevOps NG", ip: "103.21.244.12", resources: "2 vCPU / 4GB / 30GB", status: "High CPU", statusTone: "warning" },
  { name: "srv-004", customer: "WebCraft", ip: "103.21.244.13", resources: "6 vCPU / 120GB / 100GB", status: "Online", statusTone: "success" },
];

const alertRows = [
  { message: "High CPU on srv-003", time: "2m ago" },
  { message: "Backup failed on srv-006", time: "1h ago" },
  { message: "Cookie down on srv-009", time: "3h ago" },
  { message: "Disk usage > 85% on srv-012", time: "5h ago" },
];

export default function AdminDashboardPage() {
  const { data: overview, isLoading } = useQuery({
    queryKey: ["reports", "overview"],
    queryFn: reportsApi.getOverview,
  });

    const statCards = [
    { label: "Active Services", value: overview?.activeServices ?? 0, detail: "Online: 16" },
    { label: "Total Clients", value: overview?.totalClients ?? 31, detail: "+12 this month" },
    
    {
      label: "Monthly Revenue",
      value: formatCurrency(overview?.monthlyRevenue ?? 0, "USD"),
      detail: formatCurrency(overview?.revenueToday ?? 0, "USD") + " Today",
    },
    {
      label: "Overdue Invoices",
      value: overview?.overdueInvoices ?? 0,
      detail: "Paid: 5",
      // icon: <FileText className="h-4 w-4" />,
    },
    
    {
      label: "Open Tickets",
      value: overview?.openTickets ?? 0,
      detail: "New: 3",
      // icon: <MessageSquare className="h-4 w-4" />,
    },
    // { label: "CPU Usage", value: "47%", detail: "of 12 vCPU" },
    // { label: "RAM Usage", value: "62%", detail: "of 21 GB" },
    // { label: "Disk Usage", value: "54%", detail: "of 150 GB" },
  ];


  const statusClass = {
    success: "bg-emerald-500/15 text-emerald-400 ring-1 ring-inset ring-emerald-500/30",
    warning: "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/30",
  } as const;

  return (
    <div className="space-y-6 text-[hsl(var(--panel-text))]">
      <div className="flex items-center justify-between gap-4 pb-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[hsl(var(--panel-text))]">
          Dashboard Overview
        </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] p-4 shadow-sm shadow-slate-900/5"
          >
            <div className="text-sm font-medium text-[hsl(var(--panel-muted))]">{item.label}</div>
            <div className="mt-3 text-3xl font-bold tracking-tight text-[hsl(var(--panel-text))]">{item.value}</div>
            <div className="mt-1 text-xs text-[hsl(var(--panel-muted))]">{item.detail}</div>
          </div>
        ))}
      </div>

      <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-2xl font-semibold text-[hsl(var(--panel-text))]">Server Status</CardTitle>
          <Button variant="ghost" size="sm" className="text-[hsl(var(--panel-muted))] hover:text-[hsl(var(--panel-text))]">
            <Link href="/servers">View All</Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 text-left">
              <thead>
                <tr className="border-b border-[hsl(var(--panel-border))] text-sm text-[hsl(var(--panel-muted))]">
                  <th className="px-5 py-3 font-medium">Server</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">IP Address</th>
                  <th className="px-5 py-3 font-medium">Resources</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {serverRows.map((server) => (
                  <tr key={server.name} className="border-b border-[hsl(var(--panel-border))] text-sm last:border-b-0">
                    <td className="px-5 py-4 font-medium">{server.name}</td>
                    <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.customer}</td>
                    <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.ip}</td>
                    <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.resources}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusClass[server.statusTone as keyof typeof statusClass]}`}>
                        {server.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {[Server, ShieldAlert, ArrowRight].map((Icon, index) => (
                          <button
                            key={`${server.name}-${index}`}
                            type="button"
                            aria-label={`Server action ${index + 1}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-elevated))] text-[hsl(var(--panel-muted))] transition hover:text-[hsl(var(--panel-text))]"
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-semibold text-[hsl(var(--panel-text))]">Resource Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-4">
            {[
              { label: "CPU", value: "47%", icon: Cpu, accent: "text-sky-400", ring: "ring-sky-400/40" },
              { label: "RAM", value: "62%", icon: MemoryStick, accent: "text-amber-400", ring: "ring-amber-400/40" },
              { label: "Disk", value: "54%", icon: HardDrive, accent: "text-emerald-400", ring: "ring-emerald-400/40" },
              { label: "Network", value: "21%", icon: Database, accent: "text-violet-400", ring: "ring-violet-400/40" },
            ].map(({ label, value, icon: Icon, accent, ring }) => (
              <div key={label} className="rounded-2xl border border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-elevated))] p-4 text-center">
                <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ring-4 ${ring}`}>
                  <div className="flex flex-col items-center">
                    <Icon className={`h-5 w-5 ${accent}`} />
                    <span className="mt-2 text-xl font-bold text-[hsl(var(--panel-text))]">{value}</span>
                  </div>
                </div>
                <div className="mt-3 text-sm font-medium text-[hsl(var(--panel-muted))]">{label}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-2xl font-semibold text-[hsl(var(--panel-text))]">Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-0 px-2 pb-2">
            <div className="space-y-3">
              {alertRows.map((alert, index) => (
                <div key={`${alert.message}-${index}`} className="flex items-center justify-between rounded-xl border border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-elevated))] px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
                      <ShieldAlert className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm text-[hsl(var(--panel-text))]">{alert.message}</span>
                  </div>
                  <span className="text-xs text-[hsl(var(--panel-muted))]">{alert.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="link" className="px-0 text-sm text-[hsl(var(--panel-accent-strong))] hover:text-[hsl(var(--panel-accent-strong))]">
                <Link href="/monitoring">View All Alerts</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
