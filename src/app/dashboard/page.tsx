"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, FileText, Globe, CheckCircle, XCircle, AlertTriangle, TrendingUp, Users, Eye, Activity, Clock, BarChart2, LineChart, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import type { SEOData } from "@/lib/seo/types";
import {
  AreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const SEOSLUGS = [
  { slug: "home", label: "Home", path: "/" },
  { slug: "about", label: "About", path: "/about" },
  { slug: "services", label: "Services", path: "/services" },
  { slug: "services/stroke-rehabilitation", label: "Stroke Rehabilitation", path: "/services/stroke-rehabilitation" },
  { slug: "services/post-fracture-stiffness", label: "Post Fracture Stiffness", path: "/services/post-fracture-stiffness" },
  { slug: "services/post-joint-replacement-rehab", label: "Post Joint Replacement Rehab", path: "/services/post-joint-replacement-rehab" },
  { slug: "services/cupping-therapy", label: "Cupping Therapy", path: "/services/cupping-therapy" },
  { slug: "services/dry-needling", label: "Dry Needling", path: "/services/dry-needling" },
  { slug: "services/pain-management", label: "Pain Management", path: "/services/pain-management" },
  { slug: "contact", label: "Contact", path: "/contact" },
  { slug: "book", label: "Book Appointment", path: "/book" },
];

const PRESETS = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last7days", label: "Last 7 Days" },
  { value: "last30days", label: "Last 30 Days" },
  { value: "last90days", label: "Last 90 Days" },
  { value: "last365days", label: "Last 365 Days" },
  { value: "custom", label: "Custom" },
] as const;

type Preset = typeof PRESETS[number]["value"];

interface AnalyticsData {
  dateRange: { startDate: string; endDate: string };
  activeUsers: number;
  pageViews: number;
  sessions: number;
  bounceRate: number;
  avgSessionDuration: number;
  topPages: Array<{ page: string; views: number; users: number }>;
}

interface TimeSeriesData {
  data: Array<{ date: string; value: number }>;
  metric: string;
}

export default function DashboardPage() {
  const [seoData, setSeoData] = useState<SEOData | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [timeSeries, setTimeSeries] = useState<TimeSeriesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [preset, setPreset] = useState<Preset>("last30days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [selectedMetric, setSelectedMetric] = useState("screenPageViews");
  const [chartType, setChartType] = useState<"line" | "bar">("line");

  useEffect(() => {
    fetch("/api/seo")
      .then((r) => r.json())
      .then(setSeoData)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ type: "overview", preset });
    if (preset === "custom" && customStart && customEnd) {
      params.set("customStart", customStart);
      params.set("customEnd", customEnd);
    }
    Promise.resolve()
      .then(() => {
        if (!cancelled) setAnalyticsLoading(true);
        return fetch(`/api/analytics?${params}`);
      })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setAnalytics(data);
      })
      .finally(() => {
        if (!cancelled) setAnalyticsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [preset, customStart, customEnd]);

  useEffect(() => {
    if (!analytics) return;
    const params = new URLSearchParams({ type: "timeseries", preset, metric: selectedMetric });
    if (preset === "custom" && customStart && customEnd) {
      params.set("customStart", customStart);
      params.set("customEnd", customEnd);
    }
    fetch(`/api/analytics?${params}`)
      .then((r) => r.json())
      .then(setTimeSeries);
  }, [preset, customStart, customEnd, selectedMetric]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const totalPages = SEOSLUGS.length;
  const healthyPages = SEOSLUGS.filter((s) => {
    const p = seoData?.[s.slug];
    return p?.title && p?.description && p?.ogImage;
  }).length;

  const metricCards = [
    { label: "Active Users", value: analytics?.activeUsers || 0, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Page Views", value: analytics?.pageViews || 0, icon: Eye, color: "text-green-600", bg: "bg-green-50" },
    { label: "Sessions", value: analytics?.sessions || 0, icon: Activity, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Bounce Rate", value: `${(analytics?.bounceRate || 0).toFixed(1)}%`, icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50" },
    { label: "Avg Session Duration", value: analytics ? `${Math.floor(analytics.avgSessionDuration / 60)}m ${analytics.avgSessionDuration % 60}s` : "0m 0s", icon: Clock, color: "text-pink-600", bg: "bg-pink-50" },
    { label: "SEO Healthy", value: `${healthyPages}/${totalPages}`, icon: Globe, color: "text-primary", bg: "bg-primary/5" },
  ];

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3"));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const renderChart = () => {
    if (!timeSeries?.data?.length) return <div className="h-64 flex items-center justify-center text-gray-400">No data</div>;

    const chartData = timeSeries.data.map((d) => ({
      date: formatDate(d.date),
      value: d.value,
    }));

    const CommonProps = {
      data: chartData,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };

    if (chartType === "line") {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart {...CommonProps}>
            <defs>
              <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
            <Tooltip
              contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
            />
            <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorMetric)" />
          </AreaChart>
        </ResponsiveContainer>
      );
    }

    return (
      <ResponsiveContainer width="100%" height={300}>
        <RechartsBarChart {...CommonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} />
          <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
<Tooltip
              contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
            />
          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {metricCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">{selectedMetric.replace(/([A-Z])/g, " $1")} Trend</h2>
            <div className="flex items-center gap-2">
              <select
                value={preset}
                onChange={(e) => setPreset(e.target.value as Preset)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
              {preset === "custom" && (
                <div className="flex items-center gap-1 ml-2">
                  <input
                    type="date"
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
                    max={customEnd || new Date().toISOString().split("T")[0]}
                  />
                  <span className="text-gray-400">to</span>
                  <input
                    type="date"
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
                    min={customStart}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>
              )}
              <div className="flex bg-gray-100 rounded-lg p-1 ml-2">
                <button
                  onClick={() => setChartType("line")}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${chartType === "line" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  <LineChart className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setChartType("bar")}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${chartType === "bar" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  <BarChart2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="h-64">{renderChart()}</div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Top Pages</h2>
            <Link href="/dashboard/seo" className="text-sm text-primary hover:text-primary/80 font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {(analytics?.topPages?.length ? analytics.topPages : []).map((page, i) => (
              <div key={page.page} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-500 w-6 text-center">{i + 1}</span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{page.page === "/" ? "Home" : page.page}</div>
                    <div className="text-xs text-gray-500">{page.views.toLocaleString()} views · {page.users.toLocaleString()} users</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">{page.views.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">views</div>
                </div>
              </div>
            ))}
            {(!analytics?.topPages?.length) && (
              <div className="text-center py-8 text-gray-400">No data available</div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Page SEO Status</h2>
          <Link href="/dashboard/seo" className="text-sm text-primary hover:text-primary/80 font-medium">Manage All</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {SEOSLUGS.map((s) => {
            const p = seoData?.[s.slug];
            const score = [!!p?.title, !!p?.description, !!p?.ogImage].filter(Boolean).length;
            return (
              <Link key={s.slug} href={`/dashboard/seo/${s.slug}`} className="flex items-center justify-between px-6 py-3.5 hover:bg-gray-50 transition-colors">
                <div>
                  <div className="text-sm font-medium text-gray-900">{s.label}</div>
                  <div className="text-xs text-gray-500">{s.path}</div>
                </div>
                <div className="flex items-center gap-2">
                  {score === 3 ? <CheckCircle className="h-4 w-4 text-green-500" /> : score === 0 ? <XCircle className="h-4 w-4 text-red-400" /> : <AlertTriangle className="h-4 w-4 text-amber-400" />}
                  <span className={`text-xs font-medium ${score === 3 ? "text-green-600" : score === 0 ? "text-red-500" : "text-amber-500"}`}>{score}/3</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}