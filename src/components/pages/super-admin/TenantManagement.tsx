"use client";
import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Pause,
  Trash2,
  Settings,
  BarChart3,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { tenants, type Tenant } from "@/lib/super-admin-mock-data";
import { useToast } from "@/hooks/use-toast";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const statusStyles: Record<Tenant["status"], string> = {
  active: "bg-success/10 text-success border-success/20",
  suspended: "bg-destructive/10 text-destructive border-destructive/20",
  trial: "bg-warning/10 text-warning border-warning/20",
};

const tierLabel: Record<Tenant["tier"], string> = {
  starter: "Starter",
  professional: "Professional",
  enterprise: "Enterprise",
};

const TenantManagement = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { toast } = useToast();

  // Dialog states
  const [createOpen, setCreateOpen] = useState(false);
  const [editTenant, setEditTenant] = useState<Tenant | null>(null);
  const [analyticsTenant, setAnalyticsTenant] = useState<Tenant | null>(null);
  const [confirmAction, setConfirmAction] = useState<{ open: boolean; action: string; tenant: Tenant | null }>({ open: false, action: "", tenant: null });

  // Create form state
  const [newName, setNewName] = useState("");
  const [newDomain, setNewDomain] = useState("");
  const [newTier, setNewTier] = useState<Tenant["tier"]>("starter");
  const [newVertical, setNewVertical] = useState("");

  const filtered = tenants.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.domain.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreate = () => {
    toast({ title: `Tenant "${newName}" created`, description: `Domain: ${newDomain} · Tier: ${newTier}` });
    setNewName(""); setNewDomain(""); setNewTier("starter"); setNewVertical("");
    setCreateOpen(false);
  };

  const handleConfirm = () => {
    if (confirmAction.tenant) {
      toast({ title: `${confirmAction.action}: ${confirmAction.tenant.name}`, description: "Action logged to audit trail." });
    }
    setConfirmAction({ open: false, action: "", tenant: null });
  };

  const handleEditSave = () => {
    if (editTenant) {
      toast({ title: `Settings saved for ${editTenant.name}` });
    }
    setEditTenant(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">Tenant Management</h1>
          <p className="text-xs text-muted-foreground">
            {tenants.length} tenants · Multi-tenant control
          </p>
        </div>
        <Button size="sm" className="text-xs h-8" onClick={() => setCreateOpen(true)}>
          <Plus className="h-3 w-3 mr-1" /> Create Tenant
        </Button>
      </div>

      {/* Filters */}
      <Card className="shadow-none border">
        <CardContent className="flex items-center gap-3 p-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name or domain…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" />
          </div>
          <div className="flex gap-1">
            {["all", "active", "trial", "suspended"].map((s) => (
              <Button key={s} variant={statusFilter === s ? "default" : "outline"} size="sm" className="h-7 text-[10px] px-2.5" onClick={() => setStatusFilter(s)}>
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-none border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-[10px] uppercase tracking-wider">Tenant</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Tier</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Vertical</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Providers</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Users</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Revenue</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Features</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Created</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((tenant) => (
              <TableRow key={tenant.id}>
                <TableCell>
                  <div>
                    <p className="text-xs font-medium">{tenant.name}</p>
                    <p className="text-[10px] text-muted-foreground">{tenant.domain}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] ${statusStyles[tenant.status]}`}>{tenant.status}</Badge>
                </TableCell>
                <TableCell className="text-xs">{tierLabel[tenant.tier]}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{tenant.vertical}</TableCell>
                <TableCell className="text-xs text-right font-mono">{tenant.providers.toLocaleString()}</TableCell>
                <TableCell className="text-xs text-right font-mono">{tenant.users.toLocaleString()}</TableCell>
                <TableCell className="text-xs text-right font-mono">${tenant.revenue.toLocaleString()}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {tenant.features.slice(0, 3).map((f) => (
                      <span key={f} className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">{f}</span>
                    ))}
                    {tenant.features.length > 3 && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">+{tenant.features.length - 3}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-[10px] text-muted-foreground">{tenant.createdAt}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                      <DropdownMenuItem className="text-xs" onClick={() => setEditTenant(tenant)}>
                        <Settings className="h-3 w-3 mr-2" /> Edit Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => setAnalyticsTenant(tenant)}>
                        <BarChart3 className="h-3 w-3 mr-2" /> View Analytics
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => window.open(`https://${tenant.domain}`, "_blank")}>
                        <ExternalLink className="h-3 w-3 mr-2" /> Open Domain
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Suspend", tenant })}>
                        <Pause className="h-3 w-3 mr-2" /> Suspend
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs text-destructive" onClick={() => setConfirmAction({ open: true, action: "Delete", tenant })}>
                        <Trash2 className="h-3 w-3 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} className="text-center text-xs text-muted-foreground py-8">No tenants match the current filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Create Tenant Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Create New Tenant</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Set up a new tenant with basic configuration.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Tenant Name</Label>
              <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. HealthConnect Bay Area" className="h-8 text-xs" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Domain</Label>
              <Input value={newDomain} onChange={(e) => setNewDomain(e.target.value)} placeholder="e.g. healthconnect-ba.com" className="h-8 text-xs" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Tier</Label>
              <Select value={newTier} onValueChange={(v) => setNewTier(v as Tenant["tier"])}>
                <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="starter" className="text-xs">Starter</SelectItem>
                  <SelectItem value="professional" className="text-xs">Professional</SelectItem>
                  <SelectItem value="enterprise" className="text-xs">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Vertical</Label>
              <Input value={newVertical} onChange={(e) => setNewVertical(e.target.value)} placeholder="e.g. Health & Medical" className="h-8 text-xs" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button size="sm" className="text-xs h-8" onClick={handleCreate} disabled={!newName || !newDomain}>Create Tenant</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Settings Dialog */}
      <Dialog open={!!editTenant} onOpenChange={(open) => !open && setEditTenant(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Edit: {editTenant?.name}</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Update tenant configuration and settings.</DialogDescription>
          </DialogHeader>
          {editTenant && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Tenant Name</Label>
                <Input defaultValue={editTenant.name} className="h-8 text-xs" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Domain</Label>
                <Input defaultValue={editTenant.domain} className="h-8 text-xs" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Admin Email</Label>
                <Input defaultValue={editTenant.adminEmail} className="h-8 text-xs" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Tier</Label>
                <Select defaultValue={editTenant.tier}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="starter" className="text-xs">Starter</SelectItem>
                    <SelectItem value="professional" className="text-xs">Professional</SelectItem>
                    <SelectItem value="enterprise" className="text-xs">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Features</Label>
                <div className="flex flex-wrap gap-1.5">
                  {editTenant.features.map((f) => (
                    <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setEditTenant(null)}>Cancel</Button>
            <Button size="sm" className="text-xs h-8" onClick={handleEditSave}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Analytics Dialog */}
      <Dialog open={!!analyticsTenant} onOpenChange={(open) => !open && setAnalyticsTenant(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Analytics: {analyticsTenant?.name}</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Performance overview for this tenant.</DialogDescription>
          </DialogHeader>
          {analyticsTenant && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-md border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Providers</p>
                  <p className="text-lg font-semibold font-display">{analyticsTenant.providers.toLocaleString()}</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Users</p>
                  <p className="text-lg font-semibold font-display">{analyticsTenant.users.toLocaleString()}</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Revenue</p>
                  <p className="text-lg font-semibold font-display">${analyticsTenant.revenue.toLocaleString()}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Revenue Distribution (Mock)</p>
                <ResponsiveContainer width="100%" height={140}>
                  <BarChart data={[
                    { month: "Sep", revenue: Math.round(analyticsTenant.revenue * 0.7) },
                    { month: "Oct", revenue: Math.round(analyticsTenant.revenue * 0.8) },
                    { month: "Nov", revenue: Math.round(analyticsTenant.revenue * 0.85) },
                    { month: "Dec", revenue: Math.round(analyticsTenant.revenue * 0.9) },
                    { month: "Jan", revenue: Math.round(analyticsTenant.revenue * 0.95) },
                    { month: "Feb", revenue: analyticsTenant.revenue },
                  ]}>
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
                    <Bar dataKey="revenue" fill="hsl(224, 76%, 33%)" radius={[2, 2, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm Suspend / Delete */}
      <AlertDialog open={confirmAction.open} onOpenChange={(open) => setConfirmAction({ ...confirmAction, open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">
              {confirmAction.action} Tenant
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              {confirmAction.action === "Delete"
                ? `This will permanently delete "${confirmAction.tenant?.name}" and all associated data. This cannot be undone.`
                : `This will suspend "${confirmAction.tenant?.name}". All users and providers will lose access until reactivated.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">Cancel</AlertDialogCancel>
            <AlertDialogAction
              className={`text-xs h-8 ${confirmAction.action === "Delete" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}`}
              onClick={handleConfirm}
            >
              {confirmAction.action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default TenantManagement;
