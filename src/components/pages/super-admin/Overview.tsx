"use client";
import { useState } from "react";
import {
  Building2,
  Users,
  ShieldAlert,
  Clock,
  DollarSign,
  CreditCard,
  CalendarCheck,
  TrendingUp,
  Flag,
  ArrowUpRight,
  Eye,
  Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  platformMetrics,
  revenueByMonth,
  providersByCategory,
  auditLog,
  platformProviders,
} from "@/lib/super-admin-mock-data";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import { useToast } from "@/hooks/use-toast";

const fmt = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : n.toString();
const fmtUsd = (n: number) =>
  `$${n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : n}`;

const m = platformMetrics;
const revDelta = ((m.revenueThisMonth - m.revenuePrevMonth) / m.revenuePrevMonth * 100).toFixed(1);

const kpis = [
  { label: "Total Tenants", value: m.totalTenants, icon: Building2 },
  { label: "Active Providers", value: fmt(m.activeProviders), icon: Users },
  { label: "Pending Verifications", value: m.pendingVerifications, icon: ShieldAlert, alert: true, detailKey: "verifications" as const },
  { label: "Pending Approvals", value: m.pendingApprovals, icon: Clock, alert: true, detailKey: "approvals" as const },
  { label: "Revenue (Month)", value: fmtUsd(m.revenueThisMonth), icon: DollarSign, delta: `+${revDelta}%` },
  { label: "Active Subscriptions", value: fmt(m.activeSubscriptions), icon: CreditCard },
  { label: "Bookings Today", value: m.bookingsToday, icon: CalendarCheck },
  { label: "Conversion Rate", value: `${m.conversionRate}%`, icon: TrendingUp },
  { label: "Flagged Content", value: m.flaggedContent, icon: Flag, alert: m.flaggedContent > 0, detailKey: "flagged" as const },
];

const pendingProviders = platformProviders.filter((p) => p.status === "pending");
const flaggedProviders = platformProviders.filter((p) => p.flagged);

const Overview = () => {
  const { toast } = useToast();
  const [detailDialog, setDetailDialog] = useState<{ open: boolean; type: string }>({ open: false, type: "" });
  const [selectedAuditEntry, setSelectedAuditEntry] = useState<typeof auditLog[0] | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg font-semibold font-display tracking-tight">Platform Overview</h1>
        <p className="text-xs text-muted-foreground">
          Real-time snapshot · {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-3 gap-3">
        {kpis.map((kpi) => (
          <Card
            key={kpi.label}
            className={`shadow-none border ${kpi.detailKey ? "cursor-pointer hover:border-primary/30 transition-colors" : ""}`}
            onClick={() => kpi.detailKey && setDetailDialog({ open: true, type: kpi.detailKey })}
          >
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${kpi.alert ? "bg-destructive/10" : "bg-primary/5"}`}>
                <kpi.icon className={`h-4 w-4 ${kpi.alert ? "text-destructive" : "text-primary"}`} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground truncate">{kpi.label}</p>
                <div className="flex items-baseline gap-1.5">
                  <p className="text-lg font-semibold font-display">{kpi.value}</p>
                  {kpi.delta && (
                    <span className="flex items-center text-[10px] font-medium text-success">
                      <ArrowUpRight className="h-2.5 w-2.5" /> {kpi.delta}
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="shadow-none border">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Revenue Trend (6mo)
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={revenueByMonth}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(224, 76%, 33%)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="hsl(224, 76%, 33%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ fontSize: 11, borderRadius: 6, border: "1px solid hsl(214, 20%, 89%)" }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(224, 76%, 33%)" strokeWidth={1.5} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-none border">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Providers by Category
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={providersByCategory} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="category" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6, border: "1px solid hsl(214, 20%, 89%)" }} />
                <Bar dataKey="count" fill="hsl(224, 76%, 33%)" radius={[0, 2, 2, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Audit Log */}
      <Card className="shadow-none border">
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="space-y-2">
            {auditLog.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-3 rounded-md border p-2.5 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setSelectedAuditEntry(entry)}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-muted">
                  <Activity className="h-3 w-3 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">{entry.details}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {entry.actor} · {entry.timestamp}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                  {entry.action}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>



      {/* Detail Dialog - Pending Verifications / Approvals / Flagged */}
      <Dialog open={detailDialog.open} onOpenChange={(open) => setDetailDialog({ ...detailDialog, open })}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              {detailDialog.type === "verifications" && "Pending Verifications"}
              {detailDialog.type === "approvals" && "Pending Approvals"}
              {detailDialog.type === "flagged" && "Flagged Content"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {detailDialog.type === "verifications" && `${m.pendingVerifications} providers awaiting credential verification.`}
              {detailDialog.type === "approvals" && `${m.pendingApprovals} providers awaiting listing approval.`}
              {detailDialog.type === "flagged" && `${m.flaggedContent} items flagged for review.`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {detailDialog.type === "approvals" && pendingProviders.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-xs font-medium">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.tenant} · {p.category}</p>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" className="text-[10px] h-6 px-2" onClick={() => {
                    toast({ title: `Approved: ${p.name}` });
                  }}>Approve</Button>
                  <Button size="sm" variant="outline" className="text-[10px] h-6 px-2" onClick={() => {
                    toast({ title: `Rejected: ${p.name}` });
                  }}>Reject</Button>
                </div>
              </div>
            ))}
            {detailDialog.type === "verifications" && pendingProviders.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-xs font-medium">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.tenant} · Pending verification</p>
                </div>
                <Button size="sm" variant="outline" className="text-[10px] h-6 px-2" onClick={() => {
                  toast({ title: `Verification started: ${p.name}` });
                }}>
                  <Eye className="h-3 w-3 mr-1" /> Review
                </Button>
              </div>
            ))}
            {detailDialog.type === "flagged" && flaggedProviders.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-xs font-medium">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.tenant} · Rating: {p.rating}</p>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="outline" className="text-[10px] h-6 px-2" onClick={() => {
                    toast({ title: `Resolved flag: ${p.name}` });
                  }}>Resolve</Button>
                  <Button size="sm" variant="destructive" className="text-[10px] h-6 px-2" onClick={() => {
                    toast({ title: `Suspended: ${p.name}` });
                  }}>Suspend</Button>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Audit Entry Detail Dialog */}
      <Dialog open={!!selectedAuditEntry} onOpenChange={(open) => !open && setSelectedAuditEntry(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Audit Entry Details</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Full details for this audit log entry.</DialogDescription>
          </DialogHeader>
          {selectedAuditEntry && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Action</p>
                  <Badge variant="outline" className="text-[10px] font-mono mt-1">{selectedAuditEntry.action}</Badge>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Entity</p>
                  <p className="text-xs mt-1">{selectedAuditEntry.entity} #{selectedAuditEntry.entityId}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Actor</p>
                  <p className="text-xs mt-1">{selectedAuditEntry.actor}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Timestamp</p>
                  <p className="text-xs font-mono mt-1">{selectedAuditEntry.timestamp}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Details</p>
                <p className="text-xs mt-1">{selectedAuditEntry.details}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Overview;
