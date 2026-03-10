"use client";
import { useState } from "react";
import { Search, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { auditLog, type AuditEntry } from "@/lib/super-admin-mock-data";
import { useToast } from "@/hooks/use-toast";

const actionStyles: Record<string, string> = {
  SUSPEND_TENANT: "bg-destructive/10 text-destructive border-destructive/20",
  SUSPEND_PROVIDER: "bg-destructive/10 text-destructive border-destructive/20",
  REJECT_PROVIDER: "bg-muted text-muted-foreground",
  APPROVE_PROVIDER: "bg-success/10 text-success border-success/20",
  CREATE_TENANT: "bg-primary/10 text-primary border-primary/20",
  UPDATE_FEATURE_FLAG: "bg-warning/10 text-warning border-warning/20",
  OVERRIDE_RATING: "bg-warning/10 text-warning border-warning/20",
};

const AuditLog = () => {
  const [search, setSearch] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const { toast } = useToast();

  const filtered = auditLog.filter(
    (e) =>
      e.details.toLowerCase().includes(search.toLowerCase()) ||
      e.action.toLowerCase().includes(search.toLowerCase()) ||
      e.actor.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    const headers = ["Timestamp", "Actor", "Action", "Entity", "Entity ID", "Details"];
    const rows = auditLog.map((e) => [e.timestamp, e.actor, e.action, e.entity, e.entityId, e.details]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Audit log exported", description: `${auditLog.length} entries exported to CSV.` });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">Audit Log</h1>
          <p className="text-xs text-muted-foreground">
            {auditLog.length} entries · All platform actions
          </p>
        </div>
        <Button size="sm" variant="outline" className="text-xs h-8" onClick={handleExport}>
          <Download className="h-3 w-3 mr-1" /> Export CSV
        </Button>
      </div>

      <Card className="shadow-none border">
        <CardContent className="p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search actions, actors, details…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-none border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-[10px] uppercase tracking-wider">Timestamp</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Actor</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Action</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Entity</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((entry) => (
              <TableRow key={entry.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedEntry(entry)}>
                <TableCell className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">{entry.timestamp}</TableCell>
                <TableCell className="text-xs">{entry.actor}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] font-mono ${actionStyles[entry.action] || ""}`}>{entry.action}</Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{entry.entity} #{entry.entityId}</TableCell>
                <TableCell className="text-xs max-w-xs truncate">{entry.details}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Entry Detail Dialog */}
      <Dialog open={!!selectedEntry} onOpenChange={(open) => !open && setSelectedEntry(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">Audit Entry Details</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">Full details for this audit log entry.</DialogDescription>
          </DialogHeader>
          {selectedEntry && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Action</p>
                  <Badge variant="outline" className={`text-[10px] font-mono mt-1 ${actionStyles[selectedEntry.action] || ""}`}>{selectedEntry.action}</Badge>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Entity</p>
                  <p className="text-xs mt-1">{selectedEntry.entity} #{selectedEntry.entityId}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Actor</p>
                  <p className="text-xs mt-1">{selectedEntry.actor}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Timestamp</p>
                  <p className="text-xs font-mono mt-1">{selectedEntry.timestamp}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Details</p>
                <p className="text-xs mt-1">{selectedEntry.details}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AuditLog;
