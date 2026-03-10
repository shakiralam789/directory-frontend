"use client";
import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Users,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Edit,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  subscriptionTiers,
  SubscriptionTier,
  monthlyRevenue,
  revenueBreakdown,
  tenants,
  featureFlags,
} from "@/lib/super-admin-mock-data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { cn } from "@/lib/utils";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);

const pieColors = [
  "hsl(224, 76%, 33%)",
  "hsl(142, 72%, 29%)",
  "hsl(38, 92%, 50%)",
  "hsl(215, 14%, 45%)",
];

const MonetizationPage = () => {
  const [tiers, setTiers] = useState<SubscriptionTier[]>(subscriptionTiers);
  const [editTier, setEditTier] = useState<SubscriptionTier | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editMaxProviders, setEditMaxProviders] = useState("");
  const [editMaxUsers, setEditMaxUsers] = useState("");

  const totalMRR = tiers.reduce((s, t) => s + t.mrr, 0);
  const totalTenants = tiers.reduce((s, t) => s + t.activeTenants, 0);
  const arr = totalMRR * 12;
  const prevMRR = monthlyRevenue[monthlyRevenue.length - 2]?.total || 0;
  const mrrGrowth = prevMRR > 0 ? ((totalMRR - prevMRR) / prevMRR) * 100 : 0;

  const openEdit = (tier: SubscriptionTier) => {
    setEditTier(tier);
    setEditPrice(String(tier.price));
    setEditMaxProviders(tier.maxProviders === -1 ? "Unlimited" : String(tier.maxProviders));
    setEditMaxUsers(tier.maxUsers === -1 ? "Unlimited" : String(tier.maxUsers));
  };

  const saveTier = () => {
    if (!editTier) return;
    setTiers((prev) =>
      prev.map((t) =>
        t.id === editTier.id
          ? {
              ...t,
              price: parseInt(editPrice) || t.price,
              maxProviders: editMaxProviders === "Unlimited" ? -1 : parseInt(editMaxProviders) || t.maxProviders,
              maxUsers: editMaxUsers === "Unlimited" ? -1 : parseInt(editMaxUsers) || t.maxUsers,
            }
          : t
      )
    );
    setEditTier(null);
    toast.success("Tier updated");
  };

  const exportCSV = () => {
    const rows = ["Month,Starter,Professional,Enterprise,Total", ...monthlyRevenue.map((r) => `${r.month},${r.starter},${r.professional},${r.enterprise},${r.total}`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revenue_report.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Revenue report exported");
  };

  const kpis = [
    { label: "Monthly Recurring Revenue", value: fmt(totalMRR), trend: mrrGrowth, icon: DollarSign },
    { label: "Annual Run Rate", value: fmt(arr), trend: mrrGrowth, icon: TrendingUp },
    { label: "Active Subscriptions", value: totalTenants, trend: 8.5, icon: Users },
    { label: "Avg Revenue / Tenant", value: fmt(Math.round(totalMRR / totalTenants)), trend: 3.2, icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Monetization Control</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Subscription tiers, revenue tracking, and billing insights</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={exportCSV}>
          <Download className="h-3.5 w-3.5" /> Export Report
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {kpis.map((k) => (
          <Card key={k.label} className="p-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{k.label}</p>
              <k.icon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold mt-1">{k.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {k.trend > 0 ? <ArrowUpRight className="h-3 w-3 text-success" /> : <ArrowDownRight className="h-3 w-3 text-destructive" />}
              <span className={cn("text-[10px] font-medium", k.trend > 0 ? "text-success" : "text-destructive")}>{Math.abs(k.trend).toFixed(1)}%</span>
              <span className="text-[10px] text-muted-foreground">vs last month</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Revenue Trend */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Revenue Trend (MRR)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                  <YAxis tick={{ fontSize: 10 }} className="fill-muted-foreground" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Area type="monotone" dataKey="enterprise" stackId="1" fill="hsl(142, 72%, 29%)" stroke="hsl(142, 72%, 29%)" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="professional" stackId="1" fill="hsl(224, 76%, 33%)" stroke="hsl(224, 76%, 33%)" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="starter" stackId="1" fill="hsl(215, 14%, 45%)" stroke="hsl(215, 14%, 45%)" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Revenue Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={revenueBreakdown} dataKey="amount" nameKey="source" cx="50%" cy="50%" outerRadius={60} innerRadius={35}>
                    {revenueBreakdown.map((_, i) => (
                      <Cell key={i} fill={pieColors[i]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 mt-2">
              {revenueBreakdown.map((r, i) => (
                <div key={r.source} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[i] }} />
                    <span>{r.source}</span>
                  </div>
                  <span className="font-medium">{r.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Tiers */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Subscription Tiers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {tiers.map((tier) => (
              <div key={tier.id} className="rounded-lg border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">{tier.name}</h3>
                    <p className="text-2xl font-bold mt-1">{fmt(tier.price)}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(tier)}>
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Providers</span>
                    <span className="font-medium">{tier.maxProviders === -1 ? "Unlimited" : tier.maxProviders.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Users</span>
                    <span className="font-medium">{tier.maxUsers === -1 ? "Unlimited" : tier.maxUsers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Tenants</span>
                    <span className="font-medium">{tier.activeTenants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">MRR</span>
                    <span className="font-semibold">{fmt(tier.mrr)}</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-[10px] font-medium text-muted-foreground mb-1.5">Included Features</p>
                  <div className="flex flex-wrap gap-1">
                    {tier.includedFeatures.map((fk) => {
                      const flag = featureFlags.find((f) => f.key === fk);
                      return (
                        <Badge key={fk} variant="outline" className="text-[9px] px-1.5 py-0">
                          {flag?.name || fk}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>


      {/* Edit Tier Dialog */}
      <Dialog open={!!editTier} onOpenChange={() => setEditTier(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Edit {editTier?.name} Tier</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs">Price ($/month)</Label>
              <Input className="h-8 text-xs" type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Max Providers</Label>
              <Input className="h-8 text-xs" value={editMaxProviders} onChange={(e) => setEditMaxProviders(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Max Users</Label>
              <Input className="h-8 text-xs" value={editMaxUsers} onChange={(e) => setEditMaxUsers(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => setEditTier(null)}>Cancel</Button>
            <Button size="sm" className="h-8 text-xs" onClick={saveTier}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MonetizationPage;
