"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Server,
  Plus,
  Search,
  Loader2,
  AlertCircle,
  Pencil,
} from "lucide-react";
import { servicesApi } from "@/lib/api/services";
import { clientsApi } from "@/lib/api/clients";
import { productsApi } from "@/lib/api/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Suspended: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Terminated: "bg-gray-100 text-gray-600",
  Cancelled: "bg-gray-100 text-gray-600",
};

const BILLING_CYCLES = [
  { value: "Monthly", label: "Monthly" },
  { value: "Quarterly", label: "Quarterly" },
  { value: "SemiAnnually", label: "Semi-Annually" },
  { value: "Annually", label: "Annually" },
  { value: "Biennially", label: "Biennially" },
  { value: "Triennially", label: "Triennially" },
];

function defaultNextDueDate() {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d.toISOString().split("T")[0];
}

export default function AdminServicesPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Edit service ──────────────────────────────────────────────────────
  const [editOpen, setEditOpen] = useState(false);
  const [editSvc, setEditSvc] = useState<any | null>(null);
  const [editForm, setEditForm] = useState({ status: "", domain: "", nextDueDate: "", billingCycle: "", amount: "" });
  const [editError, setEditError] = useState<string | null>(null);

  const [form, setForm] = useState({
    clientId: "",
    productId: "",
    billingCycle: "Monthly",
    currency: "USD",
    amount: "",
    setupFee: "",
    domain: "",
    nextDueDate: defaultNextDueDate(),
    notes: "",
  });

  const { data, isLoading } = useQuery({
    queryKey: ["admin-services", page, statusFilter],
    queryFn: () =>
      servicesApi.list({
        page,
        perPage: 25,
        status: statusFilter !== "all" ? statusFilter : undefined,
      }),
  });

  const { data: clientsData } = useQuery({
    queryKey: ["clients-select"],
    queryFn: () => clientsApi.listClients({ perPage: 200 }),
    enabled: open,
  });

  const { data: productsData } = useQuery({
    queryKey: ["products-select"],
    queryFn: () => productsApi.listProducts({ perPage: 200 }),
    enabled: open,
  });

  const editMutation = useMutation({
    mutationFn: () =>
      servicesApi.update(editSvc!.id, {
        status: editForm.status || undefined,
        domain: editForm.domain || undefined,
        nextDueDate: editForm.nextDueDate
        ? new Date(editForm.nextDueDate + "T00:00:00.000Z").toISOString()
        : undefined,
        billingCycle: editForm.billingCycle || undefined,
        amount: editForm.amount ? parseFloat(editForm.amount) : undefined,
      } as any),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      setEditOpen(false);
      setEditSvc(null);
      setEditError(null);
    },
    onError: (e: Error) => setEditError(e.message),
  });

  function openEdit(svc: any) {
    setEditForm({
      status: svc.status ?? "",
      domain: svc.domain ?? "",
      nextDueDate: svc.nextDueDate ? new Date(svc.nextDueDate).toISOString().split("T")[0] : "",
      billingCycle: svc.billingCycle ?? "",
      amount: svc.amount != null ? String(svc.amount) : "",
    });
    setEditSvc(svc);
    setEditError(null);
    setEditOpen(true);
  }

  const services: any[] = (data as any)?.data ?? [];
  const clients = clientsData?.data ?? [];
  const products = (productsData as any)?.data ?? [];

  // Auto-populate price when product or billing cycle changes
  const selectedProduct = products.find((p: any) => p.id === form.productId);
  const selectedPricing = selectedProduct?.pricing?.find(
    (pr: any) => pr.billingCycle === form.billingCycle
  );

  const createMutation = useMutation({
    mutationFn: () =>
      servicesApi.create({
        clientId: form.clientId,
        productId: form.productId,
        billingCycle: form.billingCycle,
        currency: form.currency || "USD",
        amount: form.amount ? parseFloat(form.amount) : (selectedPricing?.price ?? 0),
        setupFee: form.setupFee ? parseFloat(form.setupFee) : (selectedPricing?.setupFee ?? 0),
        domain: form.domain || undefined,
        nextDueDate: form.nextDueDate || defaultNextDueDate(),
        notes: form.notes || undefined,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      setOpen(false);
      setForm({ clientId: "", productId: "", billingCycle: "Monthly", currency: "USD", amount: "", setupFee: "", domain: "", nextDueDate: defaultNextDueDate(), notes: "" });
      setError(null);
    },
    onError: (err: Error) => {
      setError(err.message ?? "Failed to create service");
    },
  });

  const filtered = search
    ? services.filter(
        (s) =>
          s.domain?.toLowerCase().includes(search.toLowerCase()) ||
          s.client?.firstName?.toLowerCase().includes(search.toLowerCase()) ||
          s.client?.lastName?.toLowerCase().includes(search.toLowerCase()) ||
          s.product?.name?.toLowerCase().includes(search.toLowerCase()),
      )
    : services;

  const handleCreate = () => {
    setError(null);
    if (!form.clientId) { setError("Please select a client."); return; }
    if (!form.productId) { setError("Please select a product."); return; }
    createMutation.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Services</h1>
          <p className="text-muted-foreground mt-1">
            Manage all client hosting services
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Service
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by domain, client, product…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Suspended">Suspended</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Terminated">Terminated</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b">
          <div className="hidden sm:grid grid-cols-[1fr_1fr_120px_120px_48px] gap-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">
            <span>Client / Product</span>
            <span>Domain</span>
            <span>Status</span>
            <span>Next Due</span>
            <span></span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-14 rounded bg-muted animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Server className="h-10 w-10 text-muted-foreground mb-3" />
              <p className="font-medium">No services found</p>
              <p className="text-sm text-muted-foreground mb-4">
                {search ? "Try a different search term" : "Create the first service to get started"}
              </p>
              {!search && (
                <Button size="sm" onClick={() => setOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              )}
            </div>
          ) : (
            <div className="divide-y">
              {filtered.map((svc) => (
                <div
                  key={svc.id}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_120px_120px_48px] gap-2 px-6 py-4 hover:bg-muted/30 transition-colors items-center"
                >
                  <div>
                    <p className="font-medium text-sm">
                      {svc.client?.firstName} {svc.client?.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">{svc.product?.name}</p>
                  </div>
                  <p className="text-sm self-center">{svc.domain ?? "—"}</p>
                  <div className="self-center">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[svc.status] ?? "bg-gray-100 text-gray-600"}`}
                    >
                      {svc.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground self-center">
                    {svc.nextDueDate
                      ? new Date(svc.nextDueDate).toLocaleDateString()
                      : "—"}
                  </p>
                  <div className="self-center flex justify-end">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(svc)} title="Edit service">
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ══ ADD SERVICE DIALOG ═══════════════════════════════════════════════ */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Service</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="svc-client">
                Client <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.clientId}
                onValueChange={(v) => setForm((p) => ({ ...p, clientId: v }))}
              >
                <SelectTrigger id="svc-client">
                  <SelectValue placeholder="Select client…" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((c: any) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.firstName} {c.lastName}
                      {c.companyName ? ` · ${c.companyName}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="svc-product">
                Product <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.productId}
                onValueChange={(v) => {
                  const prod = products.find((p: any) => p.id === v);
                  const pricing = prod?.pricing?.find((pr: any) => pr.billingCycle === form.billingCycle);
                  setForm((p) => ({
                    ...p,
                    productId: v,
                    amount: pricing ? String(pricing.price) : p.amount,
                    setupFee: pricing?.setupFee ? String(pricing.setupFee) : p.setupFee,
                    currency: pricing?.currency ?? p.currency,
                  }));
                }}
              >
                <SelectTrigger id="svc-product">
                  <SelectValue placeholder="Select product…" />
                </SelectTrigger>
                <SelectContent>
                  {products.map((pr: any) => (
                    <SelectItem key={pr.id} value={pr.id}>
                      {pr.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="svc-cycle">Billing Cycle</Label>
              <Select
                value={form.billingCycle}
                onValueChange={(v) => {
                  const pricing = selectedProduct?.pricing?.find((pr: any) => pr.billingCycle === v);
                  setForm((p) => ({
                    ...p,
                    billingCycle: v,
                    amount: pricing ? String(pricing.price) : p.amount,
                    setupFee: pricing?.setupFee ? String(pricing.setupFee) : p.setupFee,
                    currency: pricing?.currency ?? p.currency,
                  }));
                }}
              >
                <SelectTrigger id="svc-cycle">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BILLING_CYCLES.map((b) => (
                    <SelectItem key={b.value} value={b.value}>
                      {b.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price — auto-filled from product pricing, editable */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="svc-amount">
                  Amount <span className="text-destructive">*</span>
                  {selectedPricing && (
                    <span className="text-xs font-normal text-muted-foreground ml-1">(auto-filled)</span>
                  )}
                </Label>
                <Input
                  id="svc-amount"
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder={selectedPricing ? String(selectedPricing.price) : "0.00"}
                  value={form.amount}
                  onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="svc-setup">Setup Fee</Label>
                <Input
                  id="svc-setup"
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  value={form.setupFee}
                  onChange={(e) => setForm((p) => ({ ...p, setupFee: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="svc-domain">Domain / Hostname</Label>
              <Input
                id="svc-domain"
                placeholder="e.g. example.com"
                value={form.domain}
                onChange={(e) => setForm((p) => ({ ...p, domain: e.target.value }))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="svc-due">Next Due Date</Label>
              <Input
                id="svc-due"
                type="date"
                value={form.nextDueDate}
                onChange={(e) => setForm((p) => ({ ...p, nextDueDate: e.target.value }))}
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-destructive rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                {error}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={createMutation.isPending}>
              {createMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Create Service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ══ EDIT SERVICE DIALOG ══════════════════════════════════════════════ */}
      <Dialog open={editOpen} onOpenChange={(o) => { if (!o) { setEditOpen(false); setEditSvc(null); setEditError(null); } }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Service — {editSvc?.domain ?? editSvc?.product?.name ?? ""}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={editForm.status} onValueChange={(v) => setEditForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                  <SelectItem value="Terminated">Terminated</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Billing Cycle</Label>
              <Select value={editForm.billingCycle} onValueChange={(v) => setEditForm((p) => ({ ...p, billingCycle: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {BILLING_CYCLES.map((b) => <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Amount</Label>
                <Input type="number" min={0} step="0.01"
                  value={editForm.amount}
                  onChange={(e) => setEditForm((p) => ({ ...p, amount: e.target.value }))}
                  placeholder="0.00" />
              </div>
              <div className="space-y-1.5">
                <Label>Domain / Hostname</Label>
                <Input value={editForm.domain}
                  onChange={(e) => setEditForm((p) => ({ ...p, domain: e.target.value }))}
                  placeholder="e.g. example.com" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Next Due Date</Label>
              <Input type="date" value={editForm.nextDueDate}
                onChange={(e) => setEditForm((p) => ({ ...p, nextDueDate: e.target.value }))} />
            </div>
            {editError && <p className="text-sm text-destructive bg-destructive/10 border border-destructive/30 px-3 py-2 rounded">{editError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button onClick={() => editMutation.mutate()} disabled={editMutation.isPending}>
              {editMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}