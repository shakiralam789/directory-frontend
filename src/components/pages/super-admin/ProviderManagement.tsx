"use client";
import { useState } from "react";
import {
  Search,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Pause,
  Eye,
  ArrowRightLeft,
  RotateCcw,
  Flag,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { platformProviders, tenants, type PlatformProvider } from "@/lib/super-admin-mock-data";
import { useToast } from "@/hooks/use-toast";

const statusStyles: Record<PlatformProvider["status"], string> = {
  active: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  suspended: "bg-destructive/10 text-destructive border-destructive/20",
  rejected: "bg-muted text-muted-foreground border-border",
};

const ProviderManagement = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Dialog states
  const [viewProvider, setViewProvider] = useState<PlatformProvider | null>(null);
  const [transferProvider, setTransferProvider] = useState<PlatformProvider | null>(null);
  const [transferTarget, setTransferTarget] = useState("");
  const [confirmAction, setConfirmAction] = useState<{ open: boolean; action: string; provider: PlatformProvider | null }>({ open: false, action: "", provider: null });
  const [bulkConfirm, setBulkConfirm] = useState<{ open: boolean; action: string }>({ open: false, action: "" });

  const filtered = platformProviders.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tenant.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
    return matchSearch && matchStatus && matchCategory;
  });

  const categories = [...new Set(platformProviders.map((p) => p.category))];

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); } else { next.add(id); }
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((p) => p.id)));
    }
  };

  const handleConfirm = () => {
    if (confirmAction.provider) {
      toast({ title: `${confirmAction.action}: ${confirmAction.provider.name}`, description: "Action logged to audit trail." });
    }
    setConfirmAction({ open: false, action: "", provider: null });
  };

  const handleBulkConfirm = () => {
    toast({ title: `${bulkConfirm.action}: ${selected.size} providers`, description: "Action logged to audit trail." });
    setSelected(new Set());
    setBulkConfirm({ open: false, action: "" });
  };

  const handleTransfer = () => {
    if (transferProvider && transferTarget) {
      toast({ title: `Transferred ${transferProvider.name} to ${transferTarget}` });
    }
    setTransferProvider(null);
    setTransferTarget("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">Provider Management</h1>
          <p className="text-xs text-muted-foreground">
            {platformProviders.length} providers · Platform-level control
          </p>
        </div>
        {selected.size > 0 && (
          <div className="flex gap-1.5">
            <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => setBulkConfirm({ open: true, action: "Bulk Approve" })}>
              <CheckCircle className="h-3 w-3 mr-1" /> Approve ({selected.size})
            </Button>
            <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => setBulkConfirm({ open: true, action: "Bulk Suspend" })}>
              <Pause className="h-3 w-3 mr-1" /> Suspend ({selected.size})
            </Button>
          </div>
        )}
      </div>

      {/* Filters */}
      <Card className="shadow-none border">
        <CardContent className="flex items-center gap-3 p-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search providers or tenants…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-8 w-32 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">All Status</SelectItem>
              <SelectItem value="active" className="text-xs">Active</SelectItem>
              <SelectItem value="pending" className="text-xs">Pending</SelectItem>
              <SelectItem value="suspended" className="text-xs">Suspended</SelectItem>
              <SelectItem value="rejected" className="text-xs">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="h-8 w-40 text-xs"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">All Categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c} className="text-xs">{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-none border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox checked={selected.size === filtered.length && filtered.length > 0} onCheckedChange={toggleAll} />
              </TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Provider</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Tenant</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Category</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-center">Verified</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Rating</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Reviews</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-right">Revenue</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Last Active</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((provider) => (
              <TableRow key={provider.id} className={provider.flagged ? "bg-destructive/[0.02]" : ""}>
                <TableCell>
                  <Checkbox checked={selected.has(provider.id)} onCheckedChange={() => toggleSelect(provider.id)} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium">{provider.name}</p>
                    {provider.flagged && <Flag className="h-3 w-3 text-destructive" />}
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{provider.tenant}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{provider.category}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] ${statusStyles[provider.status]}`}>{provider.status}</Badge>
                </TableCell>
                <TableCell className="text-center">
                  {provider.verified ? <CheckCircle className="h-3.5 w-3.5 text-success mx-auto" /> : <XCircle className="h-3.5 w-3.5 text-muted-foreground/40 mx-auto" />}
                </TableCell>
                <TableCell className="text-xs text-right font-mono">{provider.rating > 0 ? provider.rating.toFixed(1) : "—"}</TableCell>
                <TableCell className="text-xs text-right font-mono">{provider.reviews}</TableCell>
                <TableCell className="text-xs text-right font-mono">{provider.revenue > 0 ? `$${provider.revenue.toLocaleString()}` : "—"}</TableCell>
                <TableCell className="text-[10px] text-muted-foreground">{provider.lastActive}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="text-xs" onClick={() => setViewProvider(provider)}>
                        <Eye className="h-3 w-3 mr-2" /> View Full Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Approve", provider })}>
                        <CheckCircle className="h-3 w-3 mr-2" /> Approve Listing
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Reset Verification", provider })}>
                        <RotateCcw className="h-3 w-3 mr-2" /> Reset Verification
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => setTransferProvider(provider)}>
                        <ArrowRightLeft className="h-3 w-3 mr-2" /> Transfer Tenant
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Suspend", provider })}>
                        <Pause className="h-3 w-3 mr-2" /> Suspend Account
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={11} className="text-center text-xs text-muted-foreground py-8">No providers match the current filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* View Profile Dialog */}
      <Dialog open={!!viewProvider} onOpenChange={(open) => !open && setViewProvider(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">{viewProvider?.name}</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Full provider profile and metrics.</DialogDescription>
          </DialogHeader>
          {viewProvider && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Tenant</p>
                  <p className="text-xs mt-1">{viewProvider.tenant}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Category</p>
                  <p className="text-xs mt-1">{viewProvider.category}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</p>
                  <Badge variant="outline" className={`text-[10px] mt-1 ${statusStyles[viewProvider.status]}`}>{viewProvider.status}</Badge>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Verified</p>
                  <p className="text-xs mt-1">{viewProvider.verified ? "✓ Yes" : "✗ No"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Rating</p>
                  <p className="text-xs font-mono mt-1">{viewProvider.rating > 0 ? `${viewProvider.rating.toFixed(1)} (${viewProvider.reviews} reviews)` : "No reviews"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Revenue</p>
                  <p className="text-xs font-mono mt-1">{viewProvider.revenue > 0 ? `$${viewProvider.revenue.toLocaleString()}` : "—"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Listed</p>
                  <p className="text-xs mt-1">{viewProvider.listed}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Last Active</p>
                  <p className="text-xs mt-1">{viewProvider.lastActive}</p>
                </div>
              </div>
              {viewProvider.flagged && (
                <div className="rounded-md border border-destructive/20 bg-destructive/5 p-3">
                  <p className="text-xs font-medium text-destructive flex items-center gap-1.5">
                    <Flag className="h-3 w-3" /> This provider has been flagged for review
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Transfer Tenant Dialog */}
      <Dialog open={!!transferProvider} onOpenChange={(open) => !open && setTransferProvider(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Transfer Provider</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Move "{transferProvider?.name}" to a different tenant.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Current Tenant</Label>
              <Input value={transferProvider?.tenant || ""} disabled className="h-8 text-xs" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Target Tenant</Label>
              <Select value={transferTarget} onValueChange={setTransferTarget}>
                <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select tenant…" /></SelectTrigger>
                <SelectContent>
                  {tenants.filter((t) => t.name !== transferProvider?.tenant).map((t) => (
                    <SelectItem key={t.id} value={t.name} className="text-xs">{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setTransferProvider(null)}>Cancel</Button>
            <Button size="sm" className="text-xs h-8" onClick={handleTransfer} disabled={!transferTarget}>Transfer</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm Action Dialog */}
      <AlertDialog open={confirmAction.open} onOpenChange={(open) => setConfirmAction({ ...confirmAction, open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">{confirmAction.action}: {confirmAction.provider?.name}</AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              {confirmAction.action === "Suspend"
                ? `This will suspend "${confirmAction.provider?.name}" and remove them from all search results.`
                : `Are you sure you want to ${confirmAction.action.toLowerCase()} "${confirmAction.provider?.name}"? This action will be logged.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">Cancel</AlertDialogCancel>
            <AlertDialogAction className="text-xs h-8" onClick={handleConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk Confirm Dialog */}
      <AlertDialog open={bulkConfirm.open} onOpenChange={(open) => setBulkConfirm({ ...bulkConfirm, open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">{bulkConfirm.action}</AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              This will apply "{bulkConfirm.action}" to {selected.size} selected providers. This action will be logged to the audit trail.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">Cancel</AlertDialogCancel>
            <AlertDialogAction className="text-xs h-8" onClick={handleBulkConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ProviderManagement;
