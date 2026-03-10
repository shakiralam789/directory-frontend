"use client";
import { useState } from "react";
import {
  Search,
  MoreHorizontal,
  Shield,
  ShieldCheck,
  ShieldAlert,
  UserCog,
  Users as UsersIcon,
  User,
  Key,
  LogOut,
  Lock,
  History,
  Eye,
  Ban,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

// ── Types ──────────────────────────────────────────────
type Role = "super_admin" | "tenant_admin" | "moderator" | "provider" | "end_user";

interface PlatformUser {
  id: string; name: string; email: string; role: Role; tenant: string | null;
  status: "active" | "suspended" | "banned"; twoFa: boolean; lastLogin: string; createdAt: string; loginCount: number;
}

interface ActivityEntry { id: string; userId: string; userName: string; action: string; target: string; timestamp: string; ip: string; }
interface LoginEntry { id: string; userId: string; userName: string; ip: string; device: string; location: string; timestamp: string; success: boolean; }

// ── Mock Data ──────────────────────────────────────────
const users: PlatformUser[] = [
  { id: "u1", name: "Alex Rivera", email: "super@thotic.com", role: "super_admin", tenant: null, status: "active", twoFa: true, lastLogin: "2026-03-01 08:12", createdAt: "2023-06-01", loginCount: 1482 },
  { id: "u2", name: "Jordan Miles", email: "admin@healthconnect-ba.com", role: "tenant_admin", tenant: "HealthConnect Bay Area", status: "active", twoFa: true, lastLogin: "2026-03-01 07:45", createdAt: "2024-03-15", loginCount: 640 },
  { id: "u3", name: "Morgan Lee", email: "mod@thotic.com", role: "moderator", tenant: null, status: "active", twoFa: false, lastLogin: "2026-02-28 16:30", createdAt: "2025-01-10", loginCount: 312 },
  { id: "u4", name: "Dr. Sarah Chen", email: "dr.chen@example.com", role: "provider", tenant: "HealthConnect Bay Area", status: "active", twoFa: false, lastLogin: "2026-02-28 14:22", createdAt: "2024-06-10", loginCount: 189 },
  { id: "u5", name: "Carlos Martinez", email: "carlos@martinezlaw.com", role: "provider", tenant: "LegalFind National", status: "active", twoFa: true, lastLogin: "2026-02-27 11:05", createdAt: "2024-07-15", loginCount: 156 },
  { id: "u6", name: "Emily Torres", email: "emily.t@gmail.com", role: "end_user", tenant: null, status: "active", twoFa: false, lastLogin: "2026-02-26 09:18", createdAt: "2025-04-22", loginCount: 47 },
  { id: "u7", name: "David Park", email: "dpark@fitdir.com", role: "tenant_admin", tenant: "FitDirectory Pro", status: "active", twoFa: false, lastLogin: "2026-02-25 13:40", createdAt: "2026-01-28", loginCount: 28 },
  { id: "u8", name: "Rachel Kim", email: "rkim@tutormap.io", role: "tenant_admin", tenant: "TutorMap Regional", status: "suspended", twoFa: false, lastLogin: "2026-01-15 10:00", createdAt: "2025-06-14", loginCount: 95 },
  { id: "u9", name: "Nathan Wright", email: "nwright@homepro.com", role: "moderator", tenant: "HomePro Services", status: "active", twoFa: true, lastLogin: "2026-03-01 06:55", createdAt: "2024-11-01", loginCount: 410 },
  { id: "u10", name: "Spam Account", email: "x9k2@tempmail.com", role: "end_user", tenant: null, status: "banned", twoFa: false, lastLogin: "2026-01-02 03:12", createdAt: "2025-12-29", loginCount: 3 },
];

const activityLog: ActivityEntry[] = [
  { id: "al1", userId: "u1", userName: "Alex Rivera", action: "SUSPEND_USER", target: "Rachel Kim (u8)", timestamp: "2026-03-01 08:10", ip: "192.168.1.10" },
  { id: "al2", userId: "u2", userName: "Jordan Miles", action: "APPROVE_LISTING", target: "Sunrise Dental Care", timestamp: "2026-03-01 07:42", ip: "10.0.0.45" },
  { id: "al3", userId: "u3", userName: "Morgan Lee", action: "REMOVE_REVIEW", target: "Review #r892 on QuickFix Plumbing", timestamp: "2026-02-28 16:28", ip: "172.16.0.8" },
  { id: "al4", userId: "u1", userName: "Alex Rivera", action: "ASSIGN_ROLE", target: "Nathan Wright → Moderator", timestamp: "2026-02-28 14:15", ip: "192.168.1.10" },
  { id: "al5", userId: "u9", userName: "Nathan Wright", action: "FLAG_PROVIDER", target: "QuickFix Plumbing", timestamp: "2026-02-28 12:30", ip: "10.0.0.22" },
  { id: "al6", userId: "u1", userName: "Alex Rivera", action: "BAN_USER", target: "Spam Account (u10)", timestamp: "2026-02-27 09:00", ip: "192.168.1.10" },
  { id: "al7", userId: "u2", userName: "Jordan Miles", action: "UPDATE_PROFILE", target: "HealthConnect Bay Area settings", timestamp: "2026-02-26 15:20", ip: "10.0.0.45" },
  { id: "al8", userId: "u5", userName: "Carlos Martinez", action: "UPDATE_LISTING", target: "Martinez & Associates Law", timestamp: "2026-02-26 11:45", ip: "203.0.113.5" },
];

const loginHistory: LoginEntry[] = [
  { id: "lh1", userId: "u1", userName: "Alex Rivera", ip: "192.168.1.10", device: "Chrome 122 / macOS", location: "San Francisco, CA", timestamp: "2026-03-01 08:12", success: true },
  { id: "lh2", userId: "u2", userName: "Jordan Miles", ip: "10.0.0.45", device: "Safari 18 / macOS", location: "San Francisco, CA", timestamp: "2026-03-01 07:45", success: true },
  { id: "lh3", userId: "u9", userName: "Nathan Wright", ip: "10.0.0.22", device: "Chrome 122 / Windows", location: "Oakland, CA", timestamp: "2026-03-01 06:55", success: true },
  { id: "lh4", userId: "u10", userName: "Spam Account", ip: "45.33.32.156", device: "Unknown", location: "Unknown", timestamp: "2026-01-02 03:14", success: false },
  { id: "lh5", userId: "u10", userName: "Spam Account", ip: "45.33.32.156", device: "Unknown", location: "Unknown", timestamp: "2026-01-02 03:13", success: false },
  { id: "lh6", userId: "u10", userName: "Spam Account", ip: "45.33.32.156", device: "Unknown", location: "Unknown", timestamp: "2026-01-02 03:12", success: true },
  { id: "lh7", userId: "u8", userName: "Rachel Kim", ip: "198.51.100.7", device: "Firefox 124 / Linux", location: "Portland, OR", timestamp: "2026-01-15 10:00", success: true },
  { id: "lh8", userId: "u3", userName: "Morgan Lee", ip: "172.16.0.8", device: "Chrome 122 / macOS", location: "Los Angeles, CA", timestamp: "2026-02-28 16:30", success: true },
];

// ── Permission Matrix ──────────────────────────────────
const permissionGroups = [
  { group: "Tenants", permissions: ["tenant.create", "tenant.edit", "tenant.suspend", "tenant.delete", "tenant.view_analytics"] },
  { group: "Providers", permissions: ["provider.approve", "provider.suspend", "provider.edit", "provider.transfer", "provider.override_rating"] },
  { group: "Users", permissions: ["user.assign_role", "user.suspend", "user.ban", "user.reset_password", "user.force_logout"] },
  { group: "Content", permissions: ["content.moderate", "content.remove_review", "content.flag", "content.resolve_dispute"] },
  { group: "System", permissions: ["system.feature_flags", "system.monetization", "system.api_keys", "system.config"] },
];

const defaultPermissions: Record<Role, Set<string>> = {
  super_admin: new Set(permissionGroups.flatMap((g) => g.permissions)),
  tenant_admin: new Set(["provider.approve", "provider.suspend", "provider.edit", "user.suspend", "user.reset_password", "content.moderate", "content.remove_review", "content.flag", "content.resolve_dispute", "tenant.view_analytics"]),
  moderator: new Set(["content.moderate", "content.remove_review", "content.flag", "content.resolve_dispute", "provider.suspend"]),
  provider: new Set([]),
  end_user: new Set([]),
};

// ── Helpers ────────────────────────────────────────────
const roleIcons: Record<Role, typeof Shield> = { super_admin: ShieldAlert, tenant_admin: ShieldCheck, moderator: Shield, provider: UserCog, end_user: User };
const roleLabels: Record<Role, string> = { super_admin: "Super Admin", tenant_admin: "Tenant Admin", moderator: "Moderator", provider: "Provider", end_user: "End User" };
const roleStyles: Record<Role, string> = {
  super_admin: "bg-primary/10 text-primary border-primary/20",
  tenant_admin: "bg-accent text-accent-foreground border-border",
  moderator: "bg-warning/10 text-warning border-warning/20",
  provider: "bg-muted text-muted-foreground border-border",
  end_user: "bg-muted text-muted-foreground border-border",
};
const statusStyles: Record<PlatformUser["status"], string> = {
  active: "bg-success/10 text-success border-success/20",
  suspended: "bg-warning/10 text-warning border-warning/20",
  banned: "bg-destructive/10 text-destructive border-destructive/20",
};

const UserManagement = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [permDialogOpen, setPermDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>("moderator");
  const [permissions, setPermissions] = useState<Set<string>>(new Set(defaultPermissions.moderator));
  const { toast } = useToast();

  // New dialog states
  const [viewUser, setViewUser] = useState<PlatformUser | null>(null);
  const [assignRoleUser, setAssignRoleUser] = useState<PlatformUser | null>(null);
  const [assignRoleValue, setAssignRoleValue] = useState<Role>("end_user");
  const [confirmAction, setConfirmAction] = useState<{ open: boolean; action: string; user: PlatformUser | null }>({ open: false, action: "", user: null });

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    const matchStatus = statusFilter === "all" || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const openPermEditor = (role: Role) => {
    setSelectedRole(role);
    setPermissions(new Set(defaultPermissions[role]));
    setPermDialogOpen(true);
  };

  const togglePerm = (perm: string) => {
    setPermissions((prev) => {
      const next = new Set(prev);
      if (next.has(perm)) { next.delete(perm); } else { next.add(perm); }
      return next;
    });
  };

  const handleConfirm = () => {
    if (confirmAction.user) {
      toast({ title: `${confirmAction.action}: ${confirmAction.user.name}`, description: "Action logged to audit trail." });
    }
    setConfirmAction({ open: false, action: "", user: null });
  };

  const handleAssignRole = () => {
    if (assignRoleUser) {
      toast({ title: `Role updated: ${assignRoleUser.name}`, description: `New role: ${roleLabels[assignRoleValue]}` });
    }
    setAssignRoleUser(null);
  };

  const userLoginHistory = (userId: string) => loginHistory.filter((l) => l.userId === userId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">User & Role Management</h1>
          <p className="text-xs text-muted-foreground">{users.length} users · Role-based access control</p>
        </div>
        <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => openPermEditor("moderator")}>
          <Key className="h-3 w-3 mr-1" /> Permission Editor
        </Button>
      </div>

      {/* Role Summary Cards */}
      <div className="grid grid-cols-5 gap-3">
        {(Object.keys(roleLabels) as Role[]).map((role) => {
          const Icon = roleIcons[role];
          const count = users.filter((u) => u.role === role).length;
          return (
            <Card key={role} className="shadow-none border cursor-pointer hover:border-primary/30 transition-colors" onClick={() => setRoleFilter(roleFilter === role ? "all" : role)}>
              <CardContent className="flex items-center gap-3 p-3">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${roleFilter === role ? "bg-primary/10" : "bg-muted"}`}>
                  <Icon className={`h-3.5 w-3.5 ${roleFilter === role ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{roleLabels[role]}</p>
                  <p className="text-sm font-semibold font-display">{count}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="h-8">
          <TabsTrigger value="users" className="text-xs h-7 px-3"><UsersIcon className="h-3 w-3 mr-1.5" />Users</TabsTrigger>
          <TabsTrigger value="activity" className="text-xs h-7 px-3"><History className="h-3 w-3 mr-1.5" />Activity Log</TabsTrigger>
          <TabsTrigger value="logins" className="text-xs h-7 px-3"><Key className="h-3 w-3 mr-1.5" />Login History</TabsTrigger>
        </TabsList>

        {/* ── Users Tab ──────────────────────────── */}
        <TabsContent value="users" className="space-y-4">
          <Card className="shadow-none border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="h-8 w-36 text-xs"><SelectValue placeholder="Role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs">All Roles</SelectItem>
                  {(Object.keys(roleLabels) as Role[]).map((r) => (
                    <SelectItem key={r} value={r} className="text-xs">{roleLabels[r]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-8 w-32 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs">All Status</SelectItem>
                  <SelectItem value="active" className="text-xs">Active</SelectItem>
                  <SelectItem value="suspended" className="text-xs">Suspended</SelectItem>
                  <SelectItem value="banned" className="text-xs">Banned</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="shadow-none border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[10px] uppercase tracking-wider">User</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Role</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Tenant</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-center">2FA</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-right">Logins</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Last Login</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Joined</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => {
                  const RoleIcon = roleIcons[user.role];
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <p className="text-xs font-medium">{user.name}</p>
                          <p className="text-[10px] text-muted-foreground">{user.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] gap-1 ${roleStyles[user.role]}`}>
                          <RoleIcon className="h-2.5 w-2.5" /> {roleLabels[user.role]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{user.tenant || "—"}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] ${statusStyles[user.status]}`}>{user.status}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {user.twoFa ? <Lock className="h-3.5 w-3.5 text-success mx-auto" /> : <span className="text-[10px] text-muted-foreground/40">Off</span>}
                      </TableCell>
                      <TableCell className="text-xs text-right font-mono">{user.loginCount.toLocaleString()}</TableCell>
                      <TableCell className="text-[10px] text-muted-foreground font-mono">{user.lastLogin}</TableCell>
                      <TableCell className="text-[10px] text-muted-foreground">{user.createdAt}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="text-xs" onClick={() => setViewUser(user)}>
                              <Eye className="h-3 w-3 mr-2" /> View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs" onClick={() => { setAssignRoleUser(user); setAssignRoleValue(user.role); }}>
                              <Shield className="h-3 w-3 mr-2" /> Assign Role
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Reset Password", user })}>
                              <Key className="h-3 w-3 mr-2" /> Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Force 2FA", user })}>
                              <Lock className="h-3 w-3 mr-2" /> Require 2FA
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Force Logout", user })}>
                              <LogOut className="h-3 w-3 mr-2" /> Force Logout
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-xs" onClick={() => setConfirmAction({ open: true, action: "Suspend", user })}>
                              <Ban className="h-3 w-3 mr-2" /> Suspend
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs text-destructive" onClick={() => setConfirmAction({ open: true, action: "Ban", user })}>
                              <Ban className="h-3 w-3 mr-2" /> Ban Account
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-xs text-muted-foreground py-8">No users match the current filters.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* ── Activity Log Tab ───────────────────── */}
        <TabsContent value="activity" className="space-y-4">
          <Card className="shadow-none border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[10px] uppercase tracking-wider">Timestamp</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">User</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Action</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Target</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activityLog.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">{entry.timestamp}</TableCell>
                    <TableCell className="text-xs font-medium">{entry.userName}</TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px] font-mono">{entry.action}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-xs truncate">{entry.target}</TableCell>
                    <TableCell className="text-[10px] text-muted-foreground font-mono">{entry.ip}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* ── Login History Tab ──────────────────── */}
        <TabsContent value="logins" className="space-y-4">
          <Card className="shadow-none border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[10px] uppercase tracking-wider">Timestamp</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">User</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Device</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">Location</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider">IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loginHistory.map((entry) => (
                  <TableRow key={entry.id} className={!entry.success ? "bg-destructive/[0.02]" : ""}>
                    <TableCell className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">{entry.timestamp}</TableCell>
                    <TableCell className="text-xs font-medium">{entry.userName}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] ${entry.success ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}`}>
                        {entry.success ? "Success" : "Failed"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{entry.device}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{entry.location}</TableCell>
                    <TableCell className="text-[10px] text-muted-foreground font-mono">{entry.ip}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Permission Editor Dialog ─────────────── */}
      <Dialog open={permDialogOpen} onOpenChange={setPermDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Permission Editor</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Configure granular permissions per role.</DialogDescription>
          </DialogHeader>
          <div className="flex gap-1.5 pb-2">
            {(["super_admin", "tenant_admin", "moderator", "provider", "end_user"] as Role[]).map((role) => (
              <Button key={role} size="sm" variant={selectedRole === role ? "default" : "outline"} className="text-[10px] h-7 px-2.5" onClick={() => openPermEditor(role)}>
                {roleLabels[role]}
              </Button>
            ))}
          </div>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
            {permissionGroups.map((group) => (
              <div key={group.group}>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-2">{group.group}</p>
                <div className="space-y-1.5">
                  {group.permissions.map((perm) => (
                    <div key={perm} className="flex items-center justify-between rounded-md border px-3 py-2">
                      <span className="text-xs font-mono">{perm}</span>
                      <Switch checked={permissions.has(perm)} onCheckedChange={() => togglePerm(perm)} disabled={selectedRole === "super_admin"} className="scale-75" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setPermDialogOpen(false)}>Cancel</Button>
            <Button size="sm" className="text-xs h-8" onClick={() => { toast({ title: `Permissions saved for ${roleLabels[selectedRole]}` }); setPermDialogOpen(false); }}>Save Permissions</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── View User Profile Dialog ─────────────── */}
      <Dialog open={!!viewUser} onOpenChange={(open) => !open && setViewUser(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">{viewUser?.name}</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">User profile details and recent login history.</DialogDescription>
          </DialogHeader>
          {viewUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="text-xs mt-1">{viewUser.email}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Role</p>
                  <Badge variant="outline" className={`text-[10px] mt-1 gap-1 ${roleStyles[viewUser.role]}`}>
                    {roleLabels[viewUser.role]}
                  </Badge>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Tenant</p>
                  <p className="text-xs mt-1">{viewUser.tenant || "Platform-level"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</p>
                  <Badge variant="outline" className={`text-[10px] mt-1 ${statusStyles[viewUser.status]}`}>{viewUser.status}</Badge>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">2FA</p>
                  <p className="text-xs mt-1">{viewUser.twoFa ? "✓ Enabled" : "✗ Disabled"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Login Count</p>
                  <p className="text-xs font-mono mt-1">{viewUser.loginCount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Last Login</p>
                  <p className="text-xs font-mono mt-1">{viewUser.lastLogin}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Joined</p>
                  <p className="text-xs mt-1">{viewUser.createdAt}</p>
                </div>
              </div>
              {/* Recent logins for this user */}
              {userLoginHistory(viewUser.id).length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Recent Logins</p>
                  <div className="space-y-1.5">
                    {userLoginHistory(viewUser.id).slice(0, 4).map((l) => (
                      <div key={l.id} className="flex items-center justify-between rounded-md border px-3 py-2">
                        <div>
                          <p className="text-[10px] font-mono text-muted-foreground">{l.timestamp}</p>
                          <p className="text-[10px] text-muted-foreground">{l.device} · {l.location}</p>
                        </div>
                        <Badge variant="outline" className={`text-[10px] ${l.success ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}`}>
                          {l.success ? "OK" : "Fail"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Assign Role Dialog ───────────────────── */}
      <Dialog open={!!assignRoleUser} onOpenChange={(open) => !open && setAssignRoleUser(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Assign Role</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Change role for {assignRoleUser?.name}.
            </DialogDescription>
          </DialogHeader>
          {assignRoleUser && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Current Role</Label>
                <Input value={roleLabels[assignRoleUser.role]} disabled className="h-8 text-xs" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">New Role</Label>
                <Select value={assignRoleValue} onValueChange={(v) => setAssignRoleValue(v as Role)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {(Object.keys(roleLabels) as Role[]).map((r) => (
                      <SelectItem key={r} value={r} className="text-xs">{roleLabels[r]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setAssignRoleUser(null)}>Cancel</Button>
            <Button size="sm" className="text-xs h-8" onClick={handleAssignRole}>Save Role</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Confirm Action Dialog ────────────────── */}
      <AlertDialog open={confirmAction.open} onOpenChange={(open) => setConfirmAction({ ...confirmAction, open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">{confirmAction.action}: {confirmAction.user?.name}</AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              {confirmAction.action === "Ban" && `This will permanently ban "${confirmAction.user?.name}" from the platform. They will not be able to log in.`}
              {confirmAction.action === "Suspend" && `This will suspend "${confirmAction.user?.name}". They will lose access until reactivated.`}
              {confirmAction.action === "Reset Password" && `This will send a password reset email to ${confirmAction.user?.email}.`}
              {confirmAction.action === "Force 2FA" && `This will require "${confirmAction.user?.name}" to enable two-factor authentication on next login.`}
              {confirmAction.action === "Force Logout" && `This will terminate all active sessions for "${confirmAction.user?.name}".`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">Cancel</AlertDialogCancel>
            <AlertDialogAction
              className={`text-xs h-8 ${confirmAction.action === "Ban" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}`}
              onClick={handleConfirm}
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserManagement;
