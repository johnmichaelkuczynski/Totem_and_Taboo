import { useState } from "react";
import { Link } from "wouter";
import { Lock, BarChart3, Users, Globe, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface AnalyticsData {
  totalVisits: number;
  uniqueVisitors: number;
  visits24h: number;
  unique24h: number;
  visits7d: number;
  unique7d: number;
  visits30d: number;
  unique30d: number;
  hourly: { label: string; visits: number }[];
  daily: { label: string; visits: number }[];
  countries: { country: string; visits: number }[];
  cities: { city: string; visits: number }[];
  recentVisits: { timestamp: string; country: string | null; city: string | null; path: string | null }[];
}

export default function Administrative() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AnalyticsData | null>(null);

  const loadAnalytics = async (pw: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (res.status === 401) {
        setError("Incorrect password");
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to load analytics");
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError("Failed to load analytics. Please try again.");
    }
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) loadAnalytics(password.trim());
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <Lock className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
            <CardTitle>Administrative</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                data-testid="input-admin-password"
              />
              {error && (
                <p className="text-sm text-destructive" data-testid="text-password-error">
                  {error}
                </p>
              )}
              <Button type="submit" className="w-full" disabled={loading} data-testid="button-admin-login">
                {loading ? "Checking..." : "Enter"}
              </Button>
              <Link href="/" className="block text-center text-xs text-muted-foreground hover:underline">
                Back to book
              </Link>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = [
    { label: "All Time Visits", value: data.totalVisits, sub: `${data.uniqueVisitors} unique` },
    { label: "Last 24 Hours", value: data.visits24h, sub: `${data.unique24h} unique` },
    { label: "Last Week", value: data.visits7d, sub: `${data.unique7d} unique` },
    { label: "Last Month", value: data.visits30d, sub: `${data.unique30d} unique` },
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-semibold">Visitor Analytics</h1>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm" data-testid="button-back-to-book">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Book
            </Button>
          </Link>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-3xl font-bold" data-testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  {s.value.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Users className="w-3 h-3 inline mr-1" />
                  {s.sub}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Visits — Last 24 Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.hourly}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={3} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="visits" fill="hsl(221, 83%, 53%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Visits — Last 30 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data.daily}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={4} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="visits" stroke="hsl(221, 83%, 53%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Geography */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center">
                <Globe className="w-4 h-4 mr-2" /> Visits by Country
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.countries.length === 0 ? (
                <p className="text-sm text-muted-foreground">No geographic data yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={Math.max(150, data.countries.slice(0, 10).length * 35)}>
                  <BarChart data={data.countries.slice(0, 10)} layout="vertical">
                    <XAxis type="number" allowDecimals={false} tick={{ fontSize: 10 }} />
                    <YAxis type="category" dataKey="country" width={80} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="visits" fill="hsl(160, 60%, 45%)" radius={[0, 3, 3, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top Cities</CardTitle>
            </CardHeader>
            <CardContent>
              {data.cities.length === 0 ? (
                <p className="text-sm text-muted-foreground">No city data yet.</p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {data.cities.map((c) => (
                    <div key={c.city} className="flex justify-between text-sm border-b pb-1" data-testid={`row-city-${c.city}`}>
                      <span>{c.city}</span>
                      <span className="font-medium">{c.visits}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent visits */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Visits</CardTitle>
          </CardHeader>
          <CardContent>
            {data.recentVisits.length === 0 ? (
              <p className="text-sm text-muted-foreground">No visits recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-muted-foreground border-b">
                      <th className="py-2 pr-4">Time</th>
                      <th className="py-2 pr-4">Location</th>
                      <th className="py-2">Page</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentVisits.map((v, i) => (
                      <tr key={i} className="border-b last:border-0" data-testid={`row-visit-${i}`}>
                        <td className="py-2 pr-4 whitespace-nowrap">{new Date(v.timestamp).toLocaleString()}</td>
                        <td className="py-2 pr-4">
                          {v.city ? `${v.city}, ` : ""}
                          {v.country || "Unknown"}
                        </td>
                        <td className="py-2">{v.path || "/"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
