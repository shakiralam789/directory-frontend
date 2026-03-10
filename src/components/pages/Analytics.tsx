 "use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const searchData = [
  { month: "Sep", searches: 1200 },
  { month: "Oct", searches: 1800 },
  { month: "Nov", searches: 2400 },
  { month: "Dec", searches: 2100 },
  { month: "Jan", searches: 3200 },
  { month: "Feb", searches: 3800 },
];

const categoryData = [
  { name: "Health", providers: 48 },
  { name: "Contractors", providers: 56 },
  { name: "Fitness", providers: 41 },
  { name: "Legal", providers: 32 },
  { name: "Financial", providers: 27 },
  { name: "Education", providers: 19 },
];

const conversionData = [
  { month: "Sep", rate: 3.2 },
  { month: "Oct", rate: 3.8 },
  { month: "Nov", rate: 4.1 },
  { month: "Dec", rate: 3.9 },
  { month: "Jan", rate: 4.5 },
  { month: "Feb", rate: 5.1 },
];

const kpis = [
  { label: "Total Searches", value: "14,500", change: "+18%" },
  { label: "Booking Conversion", value: "5.1%", change: "+0.6%" },
  { label: "Active Providers", value: "223", change: "+12" },
  { label: "Featured Revenue", value: "$8,420", change: "+24%" },
];

const Analytics = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container py-10">
      <h1 className="text-2xl font-bold font-display mb-1">Analytics</h1>
      <p className="text-sm text-muted-foreground mb-8">Platform performance and insights.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
              <div className="flex items-end gap-2 mt-1">
                <p className="text-2xl font-bold font-display">{kpi.value}</p>
                <span className="text-xs text-muted-foreground mb-1">{kpi.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider">Search Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={searchData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ fontSize: 12, border: "1px solid hsl(0 0% 90%)", borderRadius: 4 }} />
                <Bar dataKey="searches" fill="hsl(0 0% 0%)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider">Booking Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="%" />
                <Tooltip contentStyle={{ fontSize: 12, border: "1px solid hsl(0 0% 90%)", borderRadius: 4 }} />
                <Line type="monotone" dataKey="rate" stroke="hsl(0 0% 0%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(0 0% 0%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider">Providers by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip contentStyle={{ fontSize: 12, border: "1px solid hsl(0 0% 90%)", borderRadius: 4 }} />
                <Bar dataKey="providers" fill="hsl(0 0% 20%)" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

export default Analytics;
