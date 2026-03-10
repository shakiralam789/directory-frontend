import { CheckCircle, XCircle, AlertTriangle, Flag, FileCheck, MessageSquare, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stats = [
  { icon: FileCheck, label: "Pending Approvals", value: "12", urgent: true },
  { icon: Shield, label: "Verification Queue", value: "8" },
  { icon: MessageSquare, label: "Review Moderation", value: "5" },
  { icon: Flag, label: "Flagged Content", value: "3", urgent: true },
];

const pendingListings = [
  { id: "1", name: "Bay Area Chiropractic", category: "Health", submitted: "Feb 28, 2026", status: "pending" },
  { id: "2", name: "Summit Legal Group", category: "Legal", submitted: "Feb 27, 2026", status: "pending" },
  { id: "3", name: "GreenTech Plumbing", category: "Contractors", submitted: "Feb 27, 2026", status: "review" },
  { id: "4", name: "Apex Fitness Lab", category: "Fitness", submitted: "Feb 26, 2026", status: "pending" },
];

const Admin = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container py-10">
      <h1 className="text-2xl font-bold font-display mb-1">Admin Console</h1>
      <p className="text-sm text-muted-foreground mb-8">Moderation and management tools.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <s.icon className="h-4 w-4 text-muted-foreground" />
                {s.urgent && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Action needed</Badge>}
              </div>
              <p className="text-2xl font-bold font-display mt-2">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold uppercase tracking-wider">Pending Listing Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Business</TableHead>
                <TableHead className="text-xs">Category</TableHead>
                <TableHead className="text-xs">Submitted</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingListings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="text-sm font-medium">{listing.name}</TableCell>
                  <TableCell className="text-sm">{listing.category}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{listing.submitted}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px]">
                      {listing.status === "review" ? "In Review" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" title="Approve">
                        <CheckCircle className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" title="Reject">
                        <XCircle className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" title="Flag">
                        <AlertTriangle className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
    <Footer />
  </div>
);

export default Admin;
