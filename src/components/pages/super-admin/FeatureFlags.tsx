"use client";
import { useState } from "react";
import {
  ToggleLeft,
  ToggleRight,
  Search,
  Plus,
  Settings,
  Layers,
  Sparkles,
  Plug,
  DollarSign,
  ChevronDown,
  ChevronRight,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { featureFlags, FeatureFlag, tenants } from "@/lib/super-admin-mock-data";
import { cn } from "@/lib/utils";

const categoryConfig: Record<FeatureFlag["category"], { label: string; icon: React.ElementType; className: string }> = {
  core: { label: "Core", icon: Layers, className: "bg-primary/10 text-primary" },
  monetization: { label: "Monetization", icon: DollarSign, className: "bg-success/10 text-success" },
  experimental: { label: "Experimental", icon: Sparkles, className: "bg-warning/10 text-warning-foreground" },
  integration: { label: "Integration", icon: Plug, className: "bg-accent text-accent-foreground" },
};

const FeatureFlagsPage = () => {
  const [flags, setFlags] = useState<FeatureFlag[]>(featureFlags);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [expandedFlag, setExpandedFlag] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showOverrideDialog, setShowOverrideDialog] = useState<string | null>(null);

  // New flag form
  const [newFlag, setNewFlag] = useState({ key: "", name: "", description: "", category: "core" as FeatureFlag["category"] });
  // Override form
  const [overrideTenant, setOverrideTenant] = useState("");
  const [overrideEnabled, setOverrideEnabled] = useState(true);

  const filtered = flags.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.key.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === "all" || f.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const toggleDefault = (id: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, defaultEnabled: !f.defaultEnabled, updatedAt: new Date().toISOString().slice(0, 10) } : f
      )
    );
    toast.success("Default state updated");
  };

  const removeOverride = (flagId: string, tenantId: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === flagId ? { ...f, overrides: f.overrides.filter((o) => o.tenantId !== tenantId) } : f
      )
    );
    toast.success("Override removed");
  };

  const toggleOverride = (flagId: string, tenantId: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === flagId
          ? { ...f, overrides: f.overrides.map((o) => (o.tenantId === tenantId ? { ...o, enabled: !o.enabled } : o)) }
          : f
      )
    );
  };

  const addOverride = () => {
    if (!showOverrideDialog || !overrideTenant) return;
    const tenant = tenants.find((t) => t.id === overrideTenant);
    if (!tenant) return;
    setFlags((prev) =>
      prev.map((f) =>
        f.id === showOverrideDialog
          ? { ...f, overrides: [...f.overrides.filter((o) => o.tenantId !== overrideTenant), { tenantId: tenant.id, tenantName: tenant.name, enabled: overrideEnabled }] }
          : f
      )
    );
    setShowOverrideDialog(null);
    setOverrideTenant("");
    toast.success("Override added");
  };

  const createFlag = () => {
    if (!newFlag.key || !newFlag.name) return;
    const flag: FeatureFlag = {
      id: `ff${flags.length + 1}`,
      ...newFlag,
      defaultEnabled: false,
      overrides: [],
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setFlags((prev) => [...prev, flag]);
    setNewFlag({ key: "", name: "", description: "", category: "core" });
    setShowCreateDialog(false);
    toast.success("Feature flag created");
  };

  const kpis = [
    { label: "Total Flags", value: flags.length },
    { label: "Enabled by Default", value: flags.filter((f) => f.defaultEnabled).length },
    { label: "With Overrides", value: flags.filter((f) => f.overrides.length > 0).length },
    { label: "Experimental", value: flags.filter((f) => f.category === "experimental").length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Feature Flags</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage platform capabilities and tenant-specific toggles</p>
        </div>
        <Button size="sm" className="h-8 text-xs gap-1.5" onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-3.5 w-3.5" /> New Flag
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {kpis.map((k) => (
          <Card key={k.label} className="p-3">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{k.label}</p>
            <p className="text-2xl font-bold mt-1">{k.value}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search flags…" className="h-8 pl-8 text-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1">
          {["all", "core", "monetization", "experimental", "integration"].map((c) => (
            <Button
              key={c}
              variant={categoryFilter === c ? "default" : "outline"}
              size="sm"
              className="h-7 text-[11px] px-2.5"
              onClick={() => setCategoryFilter(c)}
            >
              {c === "all" ? "All" : categoryConfig[c as FeatureFlag["category"]].label}
            </Button>
          ))}
        </div>
      </div>

      {/* Flag List */}
      <div className="space-y-2">
        {filtered.map((flag) => {
          const cfg = categoryConfig[flag.category];
          const CatIcon = cfg.icon;
          const expanded = expandedFlag === flag.id;
          return (
            <Card key={flag.id} className="overflow-hidden">
              <div className="flex items-center gap-3 p-3">
                <button onClick={() => setExpandedFlag(expanded ? null : flag.id)} className="shrink-0 text-muted-foreground hover:text-foreground">
                  {expanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">{flag.name}</span>
                    <code className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{flag.key}</code>
                    <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 gap-1", cfg.className)}>
                      <CatIcon className="h-2.5 w-2.5" /> {cfg.label}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{flag.description}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  {flag.overrides.length > 0 && (
                    <span className="text-[10px] text-muted-foreground">{flag.overrides.length} override{flag.overrides.length !== 1 && "s"}</span>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">Default</span>
                    <Switch checked={flag.defaultEnabled} onCheckedChange={() => toggleDefault(flag.id)} />
                  </div>
                </div>
              </div>

              {expanded && (
                <div className="border-t bg-muted/30 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold">Tenant Overrides</span>
                    <Button variant="outline" size="sm" className="h-6 text-[10px] gap-1" onClick={() => { setShowOverrideDialog(flag.id); setOverrideTenant(""); setOverrideEnabled(true); }}>
                      <Plus className="h-2.5 w-2.5" /> Add Override
                    </Button>
                  </div>
                  {flag.overrides.length === 0 ? (
                    <p className="text-[11px] text-muted-foreground">No tenant-specific overrides. All tenants use the default state.</p>
                  ) : (
                    <div className="space-y-1">
                      {flag.overrides.map((o) => (
                        <div key={o.tenantId} className="flex items-center justify-between rounded-md border bg-card px-3 py-1.5">
                          <span className="text-[11px] font-medium">{o.tenantName}</span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              {o.enabled ? (
                                <Badge variant="outline" className="text-[10px] bg-success/10 text-success border-success/30 px-1.5 py-0 gap-0.5"><Check className="h-2.5 w-2.5" /> Enabled</Badge>
                              ) : (
                                <Badge variant="outline" className="text-[10px] bg-destructive/10 text-destructive border-destructive/30 px-1.5 py-0 gap-0.5"><X className="h-2.5 w-2.5" /> Disabled</Badge>
                              )}
                            </div>
                            <Switch checked={o.enabled} onCheckedChange={() => toggleOverride(flag.id, o.tenantId)} />
                            <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground hover:text-destructive" onClick={() => removeOverride(flag.id, o.tenantId)}>
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-[10px] text-muted-foreground mt-2">Updated {flag.updatedAt} · Created {flag.createdAt}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Create Flag Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Create Feature Flag</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs">Flag Key</Label>
              <Input className="h-8 text-xs" placeholder="e.g. sms_notifications" value={newFlag.key} onChange={(e) => setNewFlag({ ...newFlag, key: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Display Name</Label>
              <Input className="h-8 text-xs" placeholder="e.g. SMS Notifications" value={newFlag.name} onChange={(e) => setNewFlag({ ...newFlag, name: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Description</Label>
              <Textarea className="text-xs min-h-[60px]" placeholder="What does this flag control?" value={newFlag.description} onChange={(e) => setNewFlag({ ...newFlag, description: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Category</Label>
              <Select value={newFlag.category} onValueChange={(v) => setNewFlag({ ...newFlag, category: v as FeatureFlag["category"] })}>
                <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(categoryConfig).map(([k, v]) => (
                    <SelectItem key={k} value={k} className="text-xs">{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
            <Button size="sm" className="h-8 text-xs" onClick={createFlag} disabled={!newFlag.key || !newFlag.name}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Override Dialog */}
      <Dialog open={!!showOverrideDialog} onOpenChange={() => setShowOverrideDialog(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Add Tenant Override</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs">Tenant</Label>
              <Select value={overrideTenant} onValueChange={setOverrideTenant}>
                <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select tenant" /></SelectTrigger>
                <SelectContent>
                  {tenants.map((t) => (
                    <SelectItem key={t.id} value={t.id} className="text-xs">{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-xs">Enable for this tenant</Label>
              <Switch checked={overrideEnabled} onCheckedChange={setOverrideEnabled} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => setShowOverrideDialog(null)}>Cancel</Button>
            <Button size="sm" className="h-8 text-xs" onClick={addOverride} disabled={!overrideTenant}>Add Override</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FeatureFlagsPage;
