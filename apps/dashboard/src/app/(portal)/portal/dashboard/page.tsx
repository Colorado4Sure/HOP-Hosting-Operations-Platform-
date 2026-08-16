"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { MessageSquare, CreditCard, Server, ShieldAlert, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/features/PageHeader";
import { DataTable } from "@/components/features/DataTable";
import { InvoiceStatusBadge } from "@/components/features/InvoiceStatusBadge";
import { ServiceStatusBadge } from "@/components/features/ServiceStatusBadge";
import { TicketStatusBadge } from "@/components/features/TicketStatusBadge";
import { clientsApi } from "@/lib/api/clients";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function PortalDashboardPage() {
  const { data: summary, isLoading } = useQuery({
    queryKey: ["portal", "summary"],
    queryFn: clientsApi.getMySummary,
  });

    const statusClass = {
    success: "bg-emerald-500/15 text-emerald-400 ring-1 ring-inset ring-emerald-500/30",
    warning: "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/30",
  } as const;

  const serverRows = [
    { name: "srv-001", customer: "John Doe", ip: "103.21.244.10", resources: "2 vCPU / 4GB / 30GB", status: "Online", statusTone: "success" },
    { name: "srv-002", customer: "Acme Ltd", ip: "103.21.244.11", resources: "4 vCPU / 8GB / 60GB", status: "Online", statusTone: "success" },
    { name: "srv-003", customer: "DevOps NG", ip: "103.21.244.12", resources: "2 vCPU / 4GB / 30GB", status: "High CPU", statusTone: "warning" },
    { name: "srv-004", customer: "WebCraft", ip: "103.21.244.13", resources: "6 vCPU / 120GB / 100GB", status: "Online", statusTone: "success" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Dashboard"
        description="Welcome back — here's what's happening."
        action={
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/portal/billing">
                <CreditCard className="mr-1 h-4 w-4" />
                Pay Invoice
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/portal/support/new">
                <MessageSquare className="mr-1 h-4 w-4" />
                Open Ticket
              </Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardContent className="pt-6">
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-[hsl(var(--panel-muted))]">
                  Total Servers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight text-[hsl(var(--panel-text))]">
                  {summary?.totalServices ?? 0}
                </p>
                <div className="mt-1 text-xs text-[hsl(var(--panel-muted))]">{summary?.activeServices ?? 0} active</div>
              </CardContent>
            </Card>
            <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-[hsl(var(--panel-muted))]">
                  Total Invoices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight text-[hsl(var(--panel-text))]">
                  {summary?.totalInvoices ?? 0}
                </p>
                <div className="mt-1 text-xs text-[hsl(var(--panel-muted))]">{summary?.overdueInvoices ?? 0} overdue</div>
              </CardContent>
            </Card>
            <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-[hsl(var(--panel-muted))]">
                  Open Tickets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight text-[hsl(var(--panel-text))]">
                  {summary?.openTickets ?? 0}
                </p>
              </CardContent>
            </Card>
            <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-[hsl(var(--panel-muted))]">
                  Credit Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight text-[hsl(var(--panel-text))]">
                  {formatCurrency(Number(summary?.creditBalance ?? 0), "USD")}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      
      <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-2xl font-semibold text-[hsl(var(--panel-text))]">Recent Servers</CardTitle>
                {/* <Button variant="ghost" size="sm" className="text-[hsl(var(--panel-muted))] hover:text-[hsl(var(--panel-text))]">
                  <Link href="/portal/servers">View All</Link>
                </Button> */}
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full border-separate border-spacing-0 text-left">
                    <thead>
                      <tr className="border-b border-[hsl(var(--panel-border))] text-sm text-[hsl(var(--panel-muted))]">
                        <th className="px-5 py-3 font-medium">Name</th>
                        <th className="px-5 py-3 font-medium">IPv4</th>
                        <th className="px-5 py-3 font-medium">Resources</th>
                        {/* <th className="px-5 py-3 font-medium">Customer</th> */}
                        <th className="px-5 py-3 font-medium">Status</th>
                        <th className="px-5 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {serverRows.map((server) => (
                        <tr key={server.name} className="border-b border-[hsl(var(--panel-border))] text-sm last:border-b-0">
                          <td className="px-5 py-4 font-medium">{server.name}</td>
                          <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.ip}</td>
                          <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.resources}</td>
                          {/* <td className="px-5 py-4 text-[hsl(var(--panel-muted))]">{server.customer}</td> */}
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
                                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-elevated))] text-[hsl(var(--panel-muted))] transition hover:text-[hsl(var(--panel-text))]">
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
              
              <CardContent className="border-t border-[hsl(var(--panel-border))] p-4 py-2">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="text-xs font-medium tracking-tight text-[hsl(var(--panel-text))]">
                    Showing {serverRows.length} Server(s)
                    <span className="text-[hsl(var(--panel-muted))]"> · Last Created</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-xs font-medium tracking-tight text-[hsl(var(--panel-text))]">
                      <Link href="/portal/servers" className="text-primary hover:underline hover:text-primary/80">
                        View All Servers
                      </Link>
                    </div>
                      <Button
                      asChild
                      className="h-11 rounded-md bg-[hsl(var(--panel-accent-strong))] px-4 text-xs font-medium text-[hsl(var(--primary-foreground))] shadow-none hover:opacity-90"
                    >
                      <Link href="/servers/new" className="inline-flex items-center gap-2">
                        <Plus className="h-3 w-3" />
                        Create Server
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-[hsl(var(--panel-text))]">Active Services</CardTitle>
            <Button variant="ghost" size="sm" asChild className="text-[hsl(var(--panel-muted))] hover:text-[hsl(var(--panel-text))]">
              <Link href="/portal/servers">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={[
                { header: "Product", key: "productName" },
                {
                  header: "Status",
                  key: "status",
                  render: (v) => <ServiceStatusBadge status={String(v)} />,
                },
                {
                  header: "Next Due",
                  key: "nextDueDate",
                  render: (v) => formatDate(String(v)),
                },
              ]}
              data={[]}
              isLoading={isLoading}
              emptyMessage="No active services."
            />
          </CardContent>
        </Card>

        <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-[hsl(var(--panel-text))]">Due / Overdue Invoices</CardTitle>
            <Button variant="ghost" size="sm" asChild className="text-[hsl(var(--panel-muted))] hover:text-[hsl(var(--panel-text))]">
              <Link href="/portal/billing">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={[
                { header: "Invoice #", key: "number" },
                {
                  header: "Amount",
                  key: "total",
                  render: (v) => formatCurrency(Number(v), "USD"),
                },
                {
                  header: "Status",
                  key: "status",
                  render: (v) => <InvoiceStatusBadge status={String(v)} />,
                },
                {
                  header: "Due",
                  key: "dueDate",
                  render: (v) => formatDate(String(v)),
                },
              ]}
              data={[]}
              isLoading={isLoading}
              emptyMessage="No outstanding invoices."
            />
          </CardContent>
        </Card>
      </div>

      <Card className="border-[hsl(var(--panel-border))] bg-[hsl(var(--panel-bg))] shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-semibold text-[hsl(var(--panel-text))]">Recent Tickets</CardTitle>
          <Button variant="ghost" size="sm" asChild className="text-[hsl(var(--panel-muted))] hover:text-[hsl(var(--panel-text))]">
            <Link href="/portal/support">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable
            columns={[
              { header: "Subject", key: "subject" },
              {
                header: "Status",
                key: "status",
                render: (v) => <TicketStatusBadge status={String(v)} />,
              },
              {
                header: "Created",
                key: "createdAt",
                render: (v) => formatDate(String(v)),
              },
            ]}
            data={[]}
            isLoading={isLoading}
            emptyMessage="No tickets."
          />
        </CardContent>
      </Card>
    </div>
  );
}
