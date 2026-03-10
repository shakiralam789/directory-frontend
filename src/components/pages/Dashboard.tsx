"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Eye, MousePointerClick, Mail, CreditCard, FileText,
  Edit, UserPlus, Calendar, TrendingUp, Shield, CheckCircle,
  Upload, Plus, Image, Settings, Send, MailOpen, Check, Loader2,
  BarChart3, Flag, FileCheck, MessageSquare, XCircle, AlertTriangle,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { useAuth } from "@/features/auth/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Analytics mock data
const searchData = [
  { month: "Sep", searches: 1200 }, { month: "Oct", searches: 1800 },
  { month: "Nov", searches: 2400 }, { month: "Dec", searches: 2100 },
  { month: "Jan", searches: 3200 }, { month: "Feb", searches: 3800 },
];
const categoryData = [
  { name: "Health", providers: 48 }, { name: "Contractors", providers: 56 },
  { name: "Fitness", providers: 41 }, { name: "Legal", providers: 32 },
  { name: "Financial", providers: 27 }, { name: "Education", providers: 19 },
];
const conversionData = [
  { month: "Sep", rate: 3.2 }, { month: "Oct", rate: 3.8 },
  { month: "Nov", rate: 4.1 }, { month: "Dec", rate: 3.9 },
  { month: "Jan", rate: 4.5 }, { month: "Feb", rate: 5.1 },
];
const analyticsKpis = [
  { label: "Total Searches", value: "14,500", change: "+18%" },
  { label: "Booking Conversion", value: "5.1%", change: "+0.6%" },
  { label: "Active Providers", value: "223", change: "+12" },
  { label: "Featured Revenue", value: "$8,420", change: "+24%" },
];

// Admin mock data
const adminStats = [
  { icon: FileCheck, label: "Pending Approvals", value: "12", urgent: true },
  { icon: Shield, label: "Verification Queue", value: "8", urgent: false },
  { icon: MessageSquare, label: "Review Moderation", value: "5", urgent: false },
  { icon: Flag, label: "Flagged Content", value: "3", urgent: true },
];
const pendingListings = [
  { id: "1", name: "Bay Area Chiropractic", category: "Health", submitted: "Feb 28, 2026", status: "pending" },
  { id: "2", name: "Summit Legal Group", category: "Legal", submitted: "Feb 27, 2026", status: "pending" },
  { id: "3", name: "GreenTech Plumbing", category: "Contractors", submitted: "Feb 27, 2026", status: "review" },
  { id: "4", name: "Apex Fitness Lab", category: "Fitness", submitted: "Feb 26, 2026", status: "pending" },
];

// Mock data for demo
const mockStats = [
  { label: "Profile Views", value: "1,247", change: "+30.4%", icon: Eye },
  { label: "Website Clicks", value: "342", change: "+19.2%", icon: MousePointerClick },
  { label: "Messages Received", value: "28", change: "+47.4%", icon: Mail },
];

const mockInvoices = [
  { amount: "$299", period: "Jan 2025 – Jan 2026", date: "12/12/2025", status: "paid" },
  { amount: "$299", period: "Jan 2024 – Jan 2025", date: "12/12/2024", status: "paid" },
];

const mockSentReferrals = [
  { to: "Mind & Body Therapy", specialty: "Mental Health Counseling", patient: "J. Smith", date: "1/15/2026", status: "Acknowledged", notes: "Client experiencing stress and anxiety, would benefi..." },
  { to: "NutriBalance Consulting", specialty: "Nutrition & Dietetics", patient: "N/A", date: "1/20/2026", status: "Sent", notes: "Client interested in nutritional guidance to support t..." },
];

const mockReceivedReferrals = [
  { from: "Mind & Body Therapy", patient: "A. Johnson", date: "1/18/2026", status: "Acknowledged", notes: "Patient would benefit from mindfulness practices and ge...", action: "1/18/2026" },
];

// Static mock profile
const mockProfile = {
  id: "1",
  display_name: "Demo User",
  business_name: "Thotic Demo Business",
  avatar_url: null,
  category: "Health & Wellness",
  email: "demo@thotic.com",
  phone: "(555) 123-4567",
  address: "123 Main St, San Francisco, CA",
  website: "https://thotic.com",
  description: "A demo business listing on the Thotic directory.",
  plan: "Professional",
  plan_amount: "$29/mo",
  plan_status: "active",
  renewal_date: "Mar 1, 2027",
};

interface Profile {
  id: string;
  display_name: string | null;
  business_name: string | null;
  avatar_url: string | null;
  category: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  website: string | null;
  description: string | null;
  plan: string | null;
  plan_amount: string | null;
  plan_status: string | null;
  renewal_date: string | null;
}

const Dashboard = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [profile] = useState<Profile>(mockProfile);
  const [activeTab, setActiveTab] = useState("overview");

  // Dialog states
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [referProviderOpen, setReferProviderOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Edit profile form state
  const [editForm, setEditForm] = useState({
    business_name: mockProfile.business_name || "",
    display_name: mockProfile.display_name || "",
    category: mockProfile.category || "",
    email: mockProfile.email || "",
    phone: mockProfile.phone || "",
    address: mockProfile.address || "",
    website: mockProfile.website || "",
    description: mockProfile.description || "",
  });

  // Refer provider form state
  const [referForm, setReferForm] = useState({
    providerName: "",
    specialty: "",
    patientName: "",
    notes: "",
  });

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleSaveProfile = () => {
    setSaving(true);
    setTimeout(() => {
      toast.success("Profile updated successfully");
      setEditProfileOpen(false);
      setSaving(false);
    }, 500);
  };

  const handleSendReferral = () => {
    if (!referForm.providerName.trim()) {
      toast.error("Please enter a provider name");
      return;
    }
    toast.success(`Referral sent to ${referForm.providerName}`);
    setReferForm({ providerName: "", specialty: "", patientName: "", notes: "" });
    setReferProviderOpen(false);
  };

  const businessName = profile?.business_name || profile?.display_name || user.email;
  const plan = profile?.plan || "starter";
  const planStatus = profile?.plan_status || "active";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container max-w-6xl py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-display">Provider Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your listing and track performance</p>
        </div>

        {/* Business Card */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-5">
              <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center shrink-0 overflow-hidden">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-muted-foreground">
                    {(businessName || "T").charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold font-display truncate">{businessName}</h2>
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                  {profile?.description || "No description set. Edit your profile to add one."}
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant={planStatus === "active" ? "default" : "secondary"} className="text-[10px]">
                    {planStatus}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {plan}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button variant="outline" size="sm" className="text-xs gap-1.5" onClick={() => setReferProviderOpen(true)}>
                  <UserPlus className="h-3.5 w-3.5" /> Refer a Provider
                </Button>
                <Button size="sm" className="text-xs gap-1.5" onClick={() => setEditProfileOpen(true)}>
                  <Edit className="h-3.5 w-3.5" /> Edit Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          {mockStats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold font-display mt-1">{stat.value}</p>
                  </div>
                  <stat.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <TrendingUp className="h-3 w-3 text-success" />
                  <span className="text-xs text-success font-medium">{stat.change}</span>
                  <span className="text-[10px] text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Subscription + Invoices */}
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <CreditCard className="h-4 w-4" /> Subscription Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plan:</span>
                  <Badge variant="outline" className="text-[10px]">{plan}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-medium">{profile?.plan_amount || "$0/mo"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="flex items-center gap-1 text-success font-medium">
                    <CheckCircle className="h-3.5 w-3.5" /> Active
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Renewal Date:</span>
                  <span className="font-medium">{profile?.renewal_date || "—"}</span>
                </div>
              </div>
              <Separator />
              <Button variant="outline" className="w-full text-xs gap-2">
                <Calendar className="h-3.5 w-3.5" /> Manage Subscription
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4" /> Recent Invoices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockInvoices.map((inv, i) => (
                <div key={i} className="border rounded-md p-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{inv.amount}</p>
                    <p className="text-[10px] text-muted-foreground">{inv.period}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="text-[10px] bg-foreground text-background hover:bg-foreground/90">{inv.status}</Badge>
                    <span className="text-[10px] text-muted-foreground">{inv.date}</span>
                  </div>
                </div>
              ))}
              <button className="text-xs font-medium hover:underline w-full text-center pt-1">
                View All Invoices
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview" className="text-xs gap-1"><FileText className="h-3 w-3" /> Overview</TabsTrigger>
            <TabsTrigger value="referrals" className="text-xs gap-1"><Send className="h-3 w-3" /> Referrals</TabsTrigger>
            <TabsTrigger value="media" className="text-xs gap-1"><Image className="h-3 w-3" /> Media & Content</TabsTrigger>
            <TabsTrigger value="booking" className="text-xs gap-1"><Calendar className="h-3 w-3" /> Booking Settings</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs gap-1"><BarChart3 className="h-3 w-3" /> Analytics</TabsTrigger>
            <TabsTrigger value="admin" className="text-xs gap-1"><Shield className="h-3 w-3" /> Admin</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">Listing Information</CardTitle>
                <p className="text-xs text-muted-foreground">Your business details as shown in the directory</p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-5 sm:grid-cols-2">
                  <InfoField label="Business Name" value={profile?.business_name} />
                  <InfoField label="Category" value={profile?.category} />
                  <InfoField label="Email" value={profile?.email} />
                  <InfoField label="Phone" value={profile?.phone} />
                  <InfoField label="Address" value={profile?.address} className="sm:col-span-2" />
                  <InfoField label="Website" value={profile?.website} className="sm:col-span-2" />
                  <InfoField label="Description" value={profile?.description} className="sm:col-span-2" />
                </div>
                <Button size="sm" className="mt-6 text-xs gap-1.5" onClick={() => setEditProfileOpen(true)}>
                  <Edit className="h-3.5 w-3.5" /> Edit Information
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals */}
          <TabsContent value="referrals" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                      <Send className="h-4 w-4" /> Sent Referrals
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">Patient referrals you've sent to other providers</p>
                  </div>
                  <Button size="sm" className="text-xs gap-1.5" onClick={() => setReferProviderOpen(true)}>
                    <UserPlus className="h-3.5 w-3.5" /> New Referral
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium text-muted-foreground">To</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Specialty</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Patient</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Date</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockSentReferrals.map((r, i) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="py-2.5 font-medium">{r.to}</td>
                          <td className="py-2.5 text-muted-foreground">{r.specialty}</td>
                          <td className="py-2.5">{r.patient}</td>
                          <td className="py-2.5 text-muted-foreground">{r.date}</td>
                          <td className="py-2.5">
                            <Badge variant={r.status === "Acknowledged" ? "default" : "secondary"} className="text-[10px]">
                              {r.status}
                            </Badge>
                          </td>
                          <td className="py-2.5 text-muted-foreground max-w-[200px] truncate">{r.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <MailOpen className="h-4 w-4" /> Received Referrals
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Referrals sent to you from other providers</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium text-muted-foreground">From</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Patient</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Date</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Notes</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockReceivedReferrals.map((r, i) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="py-2.5 font-medium">{r.from}</td>
                          <td className="py-2.5">{r.patient}</td>
                          <td className="py-2.5 text-muted-foreground">{r.date}</td>
                          <td className="py-2.5">
                            <Badge variant="default" className="text-[10px]">{r.status}</Badge>
                          </td>
                          <td className="py-2.5 text-muted-foreground max-w-[200px] truncate">{r.notes}</td>
                          <td className="py-2.5">
                            <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2">
                              <Check className="h-3 w-3 mr-1" /> Acknowledged
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Media & Content */}
          <TabsContent value="media">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Image className="h-4 w-4" /> Media Gallery
                </CardTitle>
                <p className="text-xs text-muted-foreground">Upload photos and media for your listing</p>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-10 text-center">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium mb-1">Drop files here or click to upload</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</p>
                  <Button variant="outline" size="sm" className="mt-4 text-xs gap-1.5">
                    <Plus className="h-3 w-3" /> Browse Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Booking Settings */}
          <TabsContent value="booking">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Settings className="h-4 w-4" /> Booking Configuration
                </CardTitle>
                <p className="text-xs text-muted-foreground">Configure your availability and booking preferences</p>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label className="text-xs">Booking URL</Label>
                    <Input placeholder="https://calendly.com/your-link" className="mt-1.5 h-9 text-sm" />
                  </div>
                  <div>
                    <Label className="text-xs">Response Time</Label>
                    <Input placeholder="Within 24 hours" className="mt-1.5 h-9 text-sm" />
                  </div>
                </div>
                <Button size="sm" className="text-xs">Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {analyticsKpis.map((kpi) => (
                <Card key={kpi.label}>
                  <CardContent className="p-4">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{kpi.label}</p>
                    <p className="text-xl font-bold font-display mt-1">{kpi.value}</p>
                    <p className="text-xs text-success mt-1">{kpi.change}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Search Volume Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={searchData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="searches" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Booking Conversion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={conversionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Providers by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={categoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
                    <Tooltip />
                    <Bar dataKey="providers" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin */}
          <TabsContent value="admin" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {adminStats.map((stat) => (
                <Card key={stat.label} className={stat.urgent ? "border-destructive/30" : ""}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${stat.urgent ? "bg-destructive/10" : "bg-muted"}`}>
                      <stat.icon className={`h-4 w-4 ${stat.urgent ? "text-destructive" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold font-display">{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">Pending Listing Approvals</CardTitle>
                <p className="text-xs text-muted-foreground">Review and approve new business listings</p>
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
                        <TableCell className="text-xs font-medium">{listing.name}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{listing.category}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{listing.submitted}</TableCell>
                        <TableCell>
                          <Badge
                            variant={listing.status === "review" ? "secondary" : "outline"}
                            className="text-[10px]"
                          >
                            {listing.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button size="sm" variant="ghost" className="h-7 text-[10px] gap-1 text-success">
                              <Check className="h-3 w-3" /> Approve
                            </Button>
                            <Button size="sm" variant="ghost" className="h-7 text-[10px] gap-1 text-destructive">
                              <XCircle className="h-3 w-3" /> Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={editProfileOpen} onOpenChange={setEditProfileOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base font-display">Edit Profile</DialogTitle>
            <DialogDescription className="text-xs">Update your listing information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            {[
              { key: "business_name", label: "Business Name" },
              { key: "display_name", label: "Display Name" },
              { key: "category", label: "Category" },
              { key: "email", label: "Email" },
              { key: "phone", label: "Phone" },
              { key: "address", label: "Address" },
              { key: "website", label: "Website" },
            ].map((field) => (
              <div key={field.key}>
                <Label className="text-xs">{field.label}</Label>
                <Input
                  value={(editForm as Record<string, string>)[field.key]}
                  onChange={(e) => setEditForm({ ...editForm, [field.key]: e.target.value })}
                  className="mt-1 h-9 text-sm"
                />
              </div>
            ))}
            <div>
              <Label className="text-xs">Description</Label>
              <Textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="mt-1 text-sm"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" className="text-xs" onClick={() => setEditProfileOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" className="text-xs" onClick={handleSaveProfile} disabled={saving}>
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Refer Provider Dialog */}
      <Dialog open={referProviderOpen} onOpenChange={setReferProviderOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-display">Refer a Provider</DialogTitle>
            <DialogDescription className="text-xs">Send a referral to another provider in the directory</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div>
              <Label className="text-xs">Provider Name</Label>
              <Input
                value={referForm.providerName}
                onChange={(e) => setReferForm({ ...referForm, providerName: e.target.value })}
                placeholder="Search provider..."
                className="mt-1 h-9 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs">Specialty</Label>
              <Input
                value={referForm.specialty}
                onChange={(e) => setReferForm({ ...referForm, specialty: e.target.value })}
                className="mt-1 h-9 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs">Patient Name (Optional)</Label>
              <Input
                value={referForm.patientName}
                onChange={(e) => setReferForm({ ...referForm, patientName: e.target.value })}
                className="mt-1 h-9 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs">Notes</Label>
              <Textarea
                value={referForm.notes}
                onChange={(e) => setReferForm({ ...referForm, notes: e.target.value })}
                className="mt-1 text-sm"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" className="text-xs" onClick={() => setReferProviderOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" className="text-xs gap-1.5" onClick={handleSendReferral}>
              <Send className="h-3 w-3" /> Send Referral
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

const InfoField = ({ label, value, className = "" }: { label: string; value?: string | null; className?: string }) => (
  <div className={className}>
    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
    <p className="text-sm">{value || "—"}</p>
  </div>
);

export default Dashboard;
