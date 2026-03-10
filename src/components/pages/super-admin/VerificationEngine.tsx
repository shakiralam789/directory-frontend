"use client";
import { useState } from "react";
import {
  Search,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  FileText,
  Eye,
  Settings,
  Plus,
  MoreHorizontal,
  Download,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  verificationQueue,
  verificationTypes,
  verticals,
  type VerificationRequest,
  type VerificationType,
} from "@/lib/super-admin-mock-data";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// ── Helpers ────────────────────────────────────────────
const queueStatusStyles: Record<VerificationRequest["status"], string> = {
  pending: "bg-warning/10 text-warning border-warning/20",
  approved: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
  expired: "bg-muted text-muted-foreground border-border",
};

const riskColor = (score: number) => {
  if (score <= 15) return "text-success";
  if (score <= 40) return "text-warning";
  return "text-destructive";
};

const riskLabel = (score: number) => {
  if (score <= 15) return "Low";
  if (score <= 40) return "Medium";
  return "High";
};

const riskBg = (score: number) => {
  if (score <= 15) return "bg-success";
  if (score <= 40) return "bg-warning";
  return "bg-destructive";
};

const VerificationEngine = () => {
  const { toast } = useToast();
  const [queue, setQueue] = useState(verificationQueue);
  const [types, setTypes] = useState(verificationTypes);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [riskFilter, setRiskFilter] = useState("all");

  // Dialog states
  const [reviewItem, setReviewItem] = useState<VerificationRequest | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const [confirmAction, setConfirmAction] = useState<{
    open: boolean;
    action: "approve" | "reject";
    item: VerificationRequest | null;
  }>({ open: false, action: "approve", item: null });
  const [editType, setEditType] = useState<VerificationType | null>(null);
  const [createTypeOpen, setCreateTypeOpen] = useState(false);

  // Create type form
  const [newTypeName, setNewTypeName] = useState("");
  const [newTypeDesc, setNewTypeDesc] = useState("");
  const [newTypeRequired, setNewTypeRequired] = useState(false);
  const [newTypeAutoExpire, setNewTypeAutoExpire] = useState(true);
  const [newTypeExpiryDays, setNewTypeExpiryDays] = useState(365);
  const [newTypeVertical, setNewTypeVertical] = useState("all");

  // ── Queue Filtering ──────────────────────────────────
  const filtered = queue.filter((r) => {
    const matchSearch =
      r.providerName.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.tenant.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    const matchRisk =
      riskFilter === "all" ||
      (riskFilter === "low" && r.riskScore <= 15) ||
      (riskFilter === "medium" && r.riskScore > 15 && r.riskScore <= 40) ||
      (riskFilter === "high" && r.riskScore > 40);
    return matchSearch && matchStatus && matchRisk;
  });

  // ── Stats ────────────────────────────────────────────
  const pending = queue.filter((r) => r.status === "pending").length;
  const highRisk = queue.filter(
    (r) => r.status === "pending" && r.riskScore > 40
  ).length;
  const approvedToday = queue.filter(
    (r) => r.status === "approved" && r.reviewedAt?.startsWith("2026-02-2")
  ).length;
  const avgRisk = Math.round(
    queue.filter((r) => r.status === "pending").reduce((s, r) => s + r.riskScore, 0) /
      Math.max(pending, 1)
  );

  // ── Actions ──────────────────────────────────────────
  const openReview = (item: VerificationRequest) => {
    setReviewItem(item);
    setReviewNotes(item.notes);
  };

  const handleReviewAction = (action: "approve" | "reject") => {
    if (!reviewItem) return;
    setConfirmAction({ open: true, action, item: reviewItem });
  };

  const executeAction = () => {
    if (!confirmAction.item) return;
    setQueue((prev) =>
      prev.map((r) =>
        r.id === confirmAction.item!.id
          ? {
              ...r,
              status: confirmAction.action === "approve" ? "approved" as const : "rejected" as const,
              notes: reviewNotes,
              reviewedBy: "super@thotic.com",
              reviewedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
            }
          : r
      )
    );
    toast({
      title: `${confirmAction.action === "approve" ? "Approved" : "Rejected"}: ${confirmAction.item.providerName}`,
      description: `${confirmAction.item.type} — Action logged to audit trail.`,
    });
    setConfirmAction({ open: false, action: "approve", item: null });
    setReviewItem(null);
  };

  // ── Type Management ──────────────────────────────────
  const handleToggleType = (id: string) => {
    setTypes((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "active" ? "disabled" as const : "active" as const }
          : t
      )
    );
    const type = types.find((t) => t.id === id);
    toast({ title: `${type?.name} ${type?.status === "active" ? "disabled" : "enabled"}` });
  };

  const handleCreateType = () => {
    const newType: VerificationType = {
      id: `vt-${Date.now()}`,
      name: newTypeName,
      description: newTypeDesc,
      required: newTypeRequired,
      autoExpire: newTypeAutoExpire,
      expiryDays: newTypeExpiryDays,
      vertical: newTypeVertical,
      status: "active",
    };
    setTypes([...types, newType]);
    toast({ title: `Created verification type "${newTypeName}"` });
    setCreateTypeOpen(false);
    setNewTypeName("");
    setNewTypeDesc("");
    setNewTypeRequired(false);
    setNewTypeAutoExpire(true);
    setNewTypeExpiryDays(365);
    setNewTypeVertical("all");
  };

  const handleEditTypeSave = () => {
    if (!editType) return;
    toast({ title: `Updated "${editType.name}"` });
    setEditType(null);
  };

  const handleExport = () => {
    const headers = ["ID", "Provider", "Tenant", "Type", "Status", "Risk Score", "Submitted", "Reviewed By"];
    const rows = queue.map((r) => [r.id, r.providerName, r.tenant, r.type, r.status, r.riskScore, r.submittedAt, r.reviewedBy || ""]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `verification-queue-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Queue exported", description: `${queue.length} records exported to CSV.` });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">
            Trust & Verification Engine
          </h1>
          <p className="text-xs text-muted-foreground">
            Credential review · Risk scoring · Verification pipeline
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="text-xs h-8" onClick={handleExport}>
            <Download className="h-3 w-3 mr-1" /> Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Pending Review", value: pending, icon: Clock, alert: pending > 0 },
          { label: "High Risk", value: highRisk, icon: ShieldAlert, alert: highRisk > 0 },
          { label: "Avg Risk Score", value: avgRisk, icon: AlertTriangle, alert: avgRisk > 30 },
          { label: "Recently Approved", value: approvedToday, icon: ShieldCheck },
        ].map((kpi) => (
          <Card key={kpi.label} className="shadow-none border">
            <CardContent className="flex items-center gap-3 p-3">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                  kpi.alert ? "bg-destructive/10" : "bg-primary/5"
                }`}
              >
                <kpi.icon
                  className={`h-3.5 w-3.5 ${
                    kpi.alert ? "text-destructive" : "text-primary"
                  }`}
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {kpi.label}
                </p>
                <p className="text-sm font-semibold font-display">{kpi.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="queue" className="space-y-4">
        <TabsList className="h-8">
          <TabsTrigger value="queue" className="text-xs h-7 px-3">
            <FileText className="h-3 w-3 mr-1.5" />
            Verification Queue
          </TabsTrigger>
          <TabsTrigger value="types" className="text-xs h-7 px-3">
            <Settings className="h-3 w-3 mr-1.5" />
            Verification Types
          </TabsTrigger>
        </TabsList>

        {/* ── Queue Tab ─────────────────────────────── */}
        <TabsContent value="queue" className="space-y-4">
          {/* Filters */}
          <Card className="shadow-none border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search provider, type, or tenant…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 pl-8 text-xs"
                />
              </div>
              <div className="flex gap-1">
                {["pending", "all", "approved", "rejected", "expired"].map(
                  (s) => (
                    <Button
                      key={s}
                      variant={statusFilter === s ? "default" : "outline"}
                      size="sm"
                      className="h-7 text-[10px] px-2.5"
                      onClick={() => setStatusFilter(s)}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </Button>
                  )
                )}
              </div>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="h-8 w-28 text-xs">
                  <SelectValue placeholder="Risk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs">All Risk</SelectItem>
                  <SelectItem value="low" className="text-xs">Low (≤15)</SelectItem>
                  <SelectItem value="medium" className="text-xs">Medium (16-40)</SelectItem>
                  <SelectItem value="high" className="text-xs">High (41+)</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Queue Table */}
          <Card className="shadow-none border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[10px] uppercase tracking-wider">Provider</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Type</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Document</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-center">Risk</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Submitted</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Reviewed By</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((req) => (
                  <TableRow
                    key={req.id}
                    className={cn(
                      "cursor-pointer hover:bg-muted/50",
                      req.riskScore > 40 && req.status === "pending" && "bg-destructive/[0.02]"
                    )}
                    onClick={() => openReview(req)}
                  >
                    <TableCell>
                      <div>
                        <p className="text-xs font-medium">{req.providerName}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {req.tenant} · {req.category}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">{req.type}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <FileText className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground font-mono truncate max-w-[140px]">
                          {req.documentName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${queueStatusStyles[req.status]}`}
                      >
                        {req.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col items-center gap-0.5">
                        <span
                          className={`text-xs font-mono font-semibold ${riskColor(
                            req.riskScore
                          )}`}
                        >
                          {req.riskScore}
                        </span>
                        <div className="w-10 h-1 rounded-full bg-muted overflow-hidden">
                          <div
                            className={`h-full rounded-full ${riskBg(req.riskScore)}`}
                            style={{ width: `${Math.min(req.riskScore, 100)}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">
                      {req.submittedAt}
                    </TableCell>
                    <TableCell className="text-[10px] text-muted-foreground">
                      {req.reviewedBy || "—"}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          openReview(req);
                        }}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="text-center text-xs text-muted-foreground py-8"
                    >
                      No verification requests match the current filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* ── Types Tab ─────────────────────────────── */}
        <TabsContent value="types" className="space-y-4">
          <div className="flex justify-end">
            <Button
              size="sm"
              className="text-xs h-8"
              onClick={() => setCreateTypeOpen(true)}
            >
              <Plus className="h-3 w-3 mr-1" /> New Verification Type
            </Button>
          </div>

          <Card className="shadow-none border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[10px] uppercase tracking-wider">Type</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Vertical</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-center">Required</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-center">Auto-Expire</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-right">Expiry</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {types.map((type) => (
                  <TableRow key={type.id}>
                    <TableCell>
                      <div>
                        <p className="text-xs font-medium">{type.name}</p>
                        <p className="text-[10px] text-muted-foreground max-w-xs truncate">
                          {type.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">
                        {type.vertical}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {type.required ? (
                        <CheckCircle className="h-3.5 w-3.5 text-success mx-auto" />
                      ) : (
                        <span className="text-[10px] text-muted-foreground/40">
                          Optional
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {type.autoExpire ? (
                        <Clock className="h-3.5 w-3.5 text-warning mx-auto" />
                      ) : (
                        <span className="text-[10px] text-muted-foreground/40">
                          No
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-right font-mono">
                      {type.expiryDays > 0
                        ? `${type.expiryDays}d`
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={type.status === "active"}
                        onCheckedChange={() => handleToggleType(type.id)}
                        className="scale-75"
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setEditType(type)}
                      >
                        <Settings className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Credential Review Dialog ───────────────── */}
      <Dialog
        open={!!reviewItem}
        onOpenChange={(open) => !open && setReviewItem(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              Credential Review
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Review and verify submitted documentation.
            </DialogDescription>
          </DialogHeader>
          {reviewItem && (
            <div className="space-y-4">
              {/* Provider info */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Provider
                  </p>
                  <p className="text-xs font-medium mt-1">
                    {reviewItem.providerName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Tenant
                  </p>
                  <p className="text-xs mt-1">{reviewItem.tenant}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Type
                  </p>
                  <p className="text-xs mt-1">{reviewItem.type}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Category
                  </p>
                  <p className="text-xs mt-1">{reviewItem.category}</p>
                </div>
              </div>

              {/* Document */}
              <div className="rounded-md border p-3">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-mono">
                    {reviewItem.documentName}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground">
                  Submitted: {reviewItem.submittedAt}
                </p>
              </div>

              {/* Risk Score */}
              <div className="rounded-md border p-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Risk Assessment
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold font-mono ${riskColor(
                        reviewItem.riskScore
                      )}`}
                    >
                      {reviewItem.riskScore}/100
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        reviewItem.riskScore <= 15
                          ? "bg-success/10 text-success border-success/20"
                          : reviewItem.riskScore <= 40
                          ? "bg-warning/10 text-warning border-warning/20"
                          : "bg-destructive/10 text-destructive border-destructive/20"
                      }`}
                    >
                      {riskLabel(reviewItem.riskScore)}
                    </Badge>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full transition-all ${riskBg(
                      reviewItem.riskScore
                    )}`}
                    style={{
                      width: `${Math.min(reviewItem.riskScore, 100)}%`,
                    }}
                  />
                </div>
                {reviewItem.riskFactors.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {reviewItem.riskFactors.map((f) => (
                      <span
                        key={f}
                        className="rounded bg-destructive/5 border border-destructive/10 px-1.5 py-0.5 text-[9px] text-destructive"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Review Notes */}
              <div className="space-y-1.5">
                <Label className="text-xs">Review Notes</Label>
                <Textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder="Add notes about this credential review…"
                  className="text-xs min-h-[60px]"
                />
              </div>

              {/* Previous review info */}
              {reviewItem.reviewedBy && (
                <div className="rounded-md border bg-muted/30 p-3">
                  <p className="text-[10px] text-muted-foreground">
                    Reviewed by {reviewItem.reviewedBy} on{" "}
                    {reviewItem.reviewedAt}
                  </p>
                </div>
              )}

              {/* Action buttons */}
              {reviewItem.status === "pending" && (
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs h-8"
                    onClick={() => setReviewItem(null)}
                  >
                    Close
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="text-xs h-8"
                    onClick={() => handleReviewAction("reject")}
                  >
                    <XCircle className="h-3 w-3 mr-1" /> Reject
                  </Button>
                  <Button
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => handleReviewAction("approve")}
                  >
                    <CheckCircle className="h-3 w-3 mr-1" /> Approve
                  </Button>
                </div>
              )}
              {reviewItem.status !== "pending" && (
                <div className="flex justify-end pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs h-8"
                    onClick={() => setReviewItem(null)}
                  >
                    Close
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Confirm Approve/Reject Dialog ──────────── */}
      <AlertDialog
        open={confirmAction.open}
        onOpenChange={(open) =>
          setConfirmAction({ ...confirmAction, open })
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">
              {confirmAction.action === "approve" ? "Approve" : "Reject"}{" "}
              Credential
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              {confirmAction.action === "approve"
                ? `This will mark "${confirmAction.item?.providerName}" — ${confirmAction.item?.type} as verified. The provider's trust score will be updated.`
                : `This will reject "${confirmAction.item?.providerName}" — ${confirmAction.item?.type}. The provider will be notified and may resubmit.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className={`text-xs h-8 ${
                confirmAction.action === "reject"
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : ""
              }`}
              onClick={executeAction}
            >
              {confirmAction.action === "approve" ? "Approve" : "Reject"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Create Verification Type Dialog ────────── */}
      <Dialog open={createTypeOpen} onOpenChange={setCreateTypeOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              New Verification Type
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Define a new credential type for the verification pipeline.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Name</Label>
              <Input
                value={newTypeName}
                onChange={(e) => setNewTypeName(e.target.value)}
                placeholder="e.g. HIPAA Compliance Certificate"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Description</Label>
              <Textarea
                value={newTypeDesc}
                onChange={(e) => setNewTypeDesc(e.target.value)}
                placeholder="Brief description of this verification type…"
                className="text-xs min-h-[50px]"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Vertical</Label>
              <Select
                value={newTypeVertical}
                onValueChange={setNewTypeVertical}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs">
                    All Verticals
                  </SelectItem>
                  {verticals.map((v) => (
                    <SelectItem key={v} value={v} className="text-xs">
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <span className="text-xs">Required for listing</span>
              <Switch
                checked={newTypeRequired}
                onCheckedChange={setNewTypeRequired}
                className="scale-75"
              />
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <span className="text-xs">Auto-expire</span>
              <Switch
                checked={newTypeAutoExpire}
                onCheckedChange={setNewTypeAutoExpire}
                className="scale-75"
              />
            </div>
            {newTypeAutoExpire && (
              <div className="space-y-1.5">
                <Label className="text-xs">Expiry (days)</Label>
                <Input
                  type="number"
                  value={newTypeExpiryDays}
                  onChange={(e) =>
                    setNewTypeExpiryDays(Number(e.target.value))
                  }
                  className="h-8 text-xs font-mono"
                />
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={() => setCreateTypeOpen(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="text-xs h-8"
              onClick={handleCreateType}
              disabled={!newTypeName}
            >
              Create Type
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Edit Verification Type Dialog ──────────── */}
      <Dialog
        open={!!editType}
        onOpenChange={(open) => !open && setEditType(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              Edit: {editType?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Update verification type configuration.
            </DialogDescription>
          </DialogHeader>
          {editType && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Name</Label>
                <Input
                  defaultValue={editType.name}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Description</Label>
                <Textarea
                  defaultValue={editType.description}
                  className="text-xs min-h-[50px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Vertical</Label>
                <Select defaultValue={editType.vertical}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all" className="text-xs">
                      All Verticals
                    </SelectItem>
                    {verticals.map((v) => (
                      <SelectItem key={v} value={v} className="text-xs">
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between rounded-md border px-3 py-2">
                <span className="text-xs">Required for listing</span>
                <Switch
                  defaultChecked={editType.required}
                  className="scale-75"
                />
              </div>
              <div className="flex items-center justify-between rounded-md border px-3 py-2">
                <span className="text-xs">Auto-expire</span>
                <Switch
                  defaultChecked={editType.autoExpire}
                  className="scale-75"
                />
              </div>
              {editType.autoExpire && (
                <div className="space-y-1.5">
                  <Label className="text-xs">Expiry (days)</Label>
                  <Input
                    type="number"
                    defaultValue={editType.expiryDays}
                    className="h-8 text-xs font-mono"
                  />
                </div>
              )}
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={() => setEditType(null)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="text-xs h-8"
              onClick={handleEditTypeSave}
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VerificationEngine;
