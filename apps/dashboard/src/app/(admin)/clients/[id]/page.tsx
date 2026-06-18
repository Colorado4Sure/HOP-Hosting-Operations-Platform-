"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Edit, DollarSign, Plus, Minus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/features/PageHeader";
import { DataTable } from "@/components/features/DataTable";
import { InvoiceStatusBadge } from "@/components/features/InvoiceStatusBadge";
import { ServiceStatusBadge } from "@/components/features/ServiceStatusBadge";
import { clientsApi } from "@/lib/api/clients";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const qc = useQueryClient();

  const [noteText, setNoteText] = useState("");

  // ── Edit Client dialog ────────────────────────────────────────────────────
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", companyName: "", status: "Active",
  });
  const [editError, setEditError] = useState<string | null>(null);

  // ── Adjust Credit dialog ──────────────────────────────────────────────────
  const [creditOpen, setCreditOpen] = useState(false);
  const [creditForm, setCreditForm] = useState({ type: "add", amount: "", reason: "" });
  const [creditError, setCreditError] = useState<string | null>(null);

  // ── Queries ───────────────────────────────────────────────────────────────
  const { data: client, isLoading } = useQuery({
    queryKey: ["client", id],
    queryFn: () => clientsApi.getClient(id),
  });

  const { data: creditHistory = [] } = useQuery({
    queryKey: ["client-credit-history", id],
    queryFn: () => clientsApi.getCreditHistory(id),
  });

  // ── Mutations ─────────────────────────────────────────────────────────────
  const addNote = useMutation({
    mutationFn: (content: string) => clientsApi.addNote(id, { content }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["client", id] });
      setNoteText("");
    },
  });

  const updateClientMutation = useMutation({
    mutationFn: () => clientsApi.updateClient(id, editForm as any),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["client", id] });
      setEditOpen(false);
      setEditError(null);
    },
    onError: (e: Error) => setEditError(e.message),
  });

  const adjustCreditMutation = useMutation({
    mutationFn: () => {
      const sign = creditForm.type === "deduct" ? -1 : 1;
      const amount = parseFloat(creditForm.amount) * sign;
      return clientsApi.adjustCredit(id, amount, creditForm.reason);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["client", id] });
      qc.invalidateQueries({ queryKey: ["client-credit-history", id] });
      setCreditOpen(false);
      setCreditForm({ type: "add", amount: "", reason: "" });
      setCreditError(null);
    },
    onError: (e: Error) => setCreditError(e.message),
  });

  function openEdit() {
    if (!client) return;
    setEditForm({
      firstName: client.firstName ?? "",
      lastName: client.lastName ?? "",
      email: client.email ?? "",
      phone: (client as any).phone ?? "",
      companyName: (client as any).companyName ?? "",
      status: client.status ?? "Active",
    });
    setEditError(null);
    setEditOpen(true);
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!client)
    return <p className="text-muted-foreground">Client not found.</p>;

  return (
    <div className="space-y-5">
      <PageHeader
        title={`${client.firstName ?? ""} ${client.lastName ?? ""}`.trim()}
        description={client.email}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => { setCreditError(null); setCreditOpen(true); }}>
              <DollarSign className="mr-1 h-4 w-4" />
              Adjust Credit ({formatCurrency(Number((client as any).creditBalance ?? 0), "USD")})
            </Button>
            <Button size="sm" onClick={openEdit}>
              <Edit className="mr-1 h-4 w-4" />
              Edit
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="credit">Credit History</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span>{client.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span>{(client as any).phone ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company</span>
                  <span>{(client as any).companyName ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={client.status === "Active" ? "success" : "destructive"}>
                    {client.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Credit Balance</span>
                  <span className="font-medium">{formatCurrency(Number((client as any).creditBalance ?? 0), "USD")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span>{formatDate(client.createdAt)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notes" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Note</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Textarea
                placeholder="Write a note…"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <Button
                size="sm"
                onClick={() => addNote.mutate(noteText)}
                disabled={!noteText.trim()}
                isLoading={addNote.isPending}
              >
                Save Note
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="mt-4">
          <DataTable
            columns={[
              { header: "Product", key: "productName" },
              { header: "Domain", key: "domain" },
              { header: "Status", key: "status", render: (v) => <ServiceStatusBadge status={String(v)} /> },
              { header: "Next Due", key: "nextDueDate", render: (v) => formatDate(String(v)) },
            ]}
            data={(client as unknown as { services?: never[] }).services ?? []}
            emptyMessage="No services."
          />
        </TabsContent>

        <TabsContent value="invoices" className="mt-4">
          <DataTable
            columns={[
              { header: "Invoice #", key: "number" },
              { header: "Amount", key: "total", render: (v) => formatCurrency(Number(v), "USD") },
              { header: "Status", key: "status", render: (v) => <InvoiceStatusBadge status={String(v)} /> },
              { header: "Due", key: "dueDate", render: (v) => formatDate(String(v)) },
            ]}
            data={(client as unknown as { invoices?: never[] }).invoices ?? []}
            emptyMessage="No invoices."
          />
        </TabsContent>

        <TabsContent value="domains" className="mt-4">
          <DataTable
            columns={[
              { header: "Domain", key: "name" },
              { header: "Registrar", key: "registrar" },
              { header: "Expires", key: "expiresAt", render: (v) => formatDate(String(v)) },
            ]}
            data={(client as unknown as { domains?: never[] }).domains ?? []}
            emptyMessage="No domains."
          />
        </TabsContent>

        <TabsContent value="tickets" className="mt-4">
          <DataTable
            columns={[
              { header: "Subject", key: "subject" },
              { header: "Status", key: "status" },
              { header: "Created", key: "createdAt", render: (v) => formatDate(String(v)) },
            ]}
            data={(client as unknown as { tickets?: never[] }).tickets ?? []}
            emptyMessage="No tickets."
          />
        </TabsContent>

        {/* ── Credit History Tab ── */}
        <TabsContent value="credit" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base">Credit Transactions</CardTitle>
              <Button size="sm" variant="outline" onClick={() => { setCreditError(null); setCreditOpen(true); }}>
                <DollarSign className="h-4 w-4 mr-1" />
                Adjust Credit
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {creditHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground px-6 py-8 text-center">No credit transactions yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-xs text-muted-foreground uppercase tracking-wide">
                      <th className="px-6 py-2 text-left">Date</th>
                      <th className="px-6 py-2 text-left">Type</th>
                      <th className="px-6 py-2 text-right">Amount</th>
                      <th className="px-6 py-2 text-right">Balance After</th>
                      <th className="px-6 py-2 text-left">Reason</th>
                      <th className="px-6 py-2 text-left">By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {creditHistory.map((tx) => (
                      <tr key={tx.id} className="hover:bg-muted/30">
                        <td className="px-6 py-3 text-muted-foreground">{formatDate(tx.createdAt)}</td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                            tx.type === "add" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {tx.type === "add" ? <Plus className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                            {tx.type === "add" ? "Credit Added" : "Credit Deducted"}
                          </span>
                        </td>
                        <td className={`px-6 py-3 text-right font-medium ${tx.amount >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {tx.amount >= 0 ? "+" : ""}{formatCurrency(tx.amount, "USD")}
                        </td>
                        <td className="px-6 py-3 text-right">{formatCurrency(tx.balanceAfter, "USD")}</td>
                        <td className="px-6 py-3 max-w-[200px] truncate" title={tx.reason}>{tx.reason}</td>
                        <td className="px-6 py-3 text-muted-foreground">{tx.actorName ?? "System"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <p className="text-sm text-muted-foreground">Activity timeline coming soon.</p>
        </TabsContent>
      </Tabs>

      {/* ══ EDIT CLIENT DIALOG ═══════════════════════════════════════════════ */}
      <Dialog open={editOpen} onOpenChange={(o) => { if (!o) { setEditOpen(false); setEditError(null); } }}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Edit Client</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>First Name</Label>
                <Input value={editForm.firstName}
                  onChange={(e) => setEditForm((p) => ({ ...p, firstName: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Last Name</Label>
                <Input value={editForm.lastName}
                  onChange={(e) => setEditForm((p) => ({ ...p, lastName: e.target.value }))} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" value={editForm.email}
                onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={editForm.phone}
                  onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Company</Label>
                <Input value={editForm.companyName}
                  onChange={(e) => setEditForm((p) => ({ ...p, companyName: e.target.value }))} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={editForm.status} onValueChange={(v) => setEditForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {editError && <p className="text-sm text-destructive bg-destructive/10 border border-destructive/30 px-3 py-2 rounded">{editError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button onClick={() => updateClientMutation.mutate()} disabled={updateClientMutation.isPending}>
              {updateClientMutation.isPending && <span className="mr-2 h-4 w-4 animate-spin inline-block border-2 border-current border-t-transparent rounded-full" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ══ ADJUST CREDIT DIALOG ═════════════════════════════════════════════ */}
      <Dialog open={creditOpen} onOpenChange={(o) => { if (!o) { setCreditOpen(false); setCreditError(null); } }}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Adjust Credit Balance</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="rounded-md bg-muted px-4 py-2 text-sm text-center">
              Current balance: <strong>{formatCurrency(Number((client as any).creditBalance ?? 0), "USD")}</strong>
            </div>
            <div className="space-y-1.5">
              <Label>Action</Label>
              <Select value={creditForm.type} onValueChange={(v) => setCreditForm((p) => ({ ...p, type: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="add">Add Credit</SelectItem>
                  <SelectItem value="deduct">Deduct Credit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Amount (USD) <span className="text-destructive">*</span></Label>
              <Input
                type="number"
                min={0.01}
                step="0.01"
                placeholder="0.00"
                value={creditForm.amount}
                onChange={(e) => setCreditForm((p) => ({ ...p, amount: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Reason <span className="text-destructive">*</span></Label>
              <Input
                placeholder="e.g. Compensation for downtime, Promotional credit…"
                value={creditForm.reason}
                onChange={(e) => setCreditForm((p) => ({ ...p, reason: e.target.value }))}
              />
              <p className="text-xs text-muted-foreground">This reason is logged and visible in the credit history for full transparency.</p>
            </div>
            {creditError && <p className="text-sm text-destructive bg-destructive/10 border border-destructive/30 px-3 py-2 rounded">{creditError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreditOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                if (!creditForm.amount || parseFloat(creditForm.amount) <= 0) { setCreditError("Enter a valid amount."); return; }
                if (!creditForm.reason.trim()) { setCreditError("Reason is required."); return; }
                adjustCreditMutation.mutate();
              }}
              disabled={adjustCreditMutation.isPending}
            >
              {adjustCreditMutation.isPending && <span className="mr-2 h-4 w-4 animate-spin inline-block border-2 border-current border-t-transparent rounded-full" />}
              {creditForm.type === "add" ? "Add Credit" : "Deduct Credit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

