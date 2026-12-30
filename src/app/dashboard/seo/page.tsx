"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ExternalLink, CheckCircle, XCircle, ArrowUpDown } from "lucide-react";
import type { SEOData } from "@/lib/seo/types";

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

export default function SEOListPage() {
  const [data, setData] = useState<SEOData | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"score" | "name">("name");

  useEffect(() => {
    fetch("/api/seo").then((r) => r.json()).then(setData).finally(() => setLoading(false));
  }, []);

  const filtered = SEOSLUGS
    .filter((s) => s.label.toLowerCase().includes(search.toLowerCase()) || s.slug.includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "name") return a.label.localeCompare(b.label);
      const aS = [data?.[a.slug]?.title, data?.[a.slug]?.description, data?.[a.slug]?.ogImage].filter(Boolean).length;
      const bS = [data?.[b.slug]?.title, data?.[b.slug]?.description, data?.[b.slug]?.ogImage].filter(Boolean).length;
      return aS - bS;
    });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">SEO Manager</h1>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input type="text" placeholder="Search pages..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
        </div>
        <button onClick={() => setSortBy(sortBy === "name" ? "score" : "name")}
          className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50">
          <ArrowUpDown className="h-4 w-4" /> Sort by {sortBy === "name" ? "SEO Score" : "Name"}
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-[1fr_2fr_2fr_1fr_1fr] gap-4 px-6 py-3 bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <div>Page</div><div>Meta Title</div><div>Meta Description</div><div>OG Image</div><div>Actions</div>
          </div>
          <div className="divide-y divide-gray-50">
            {filtered.map((s) => {
              const p = data?.[s.slug];
              return (
                <div key={s.slug} className="grid grid-cols-[1fr_2fr_2fr_1fr_1fr] gap-4 px-6 py-3.5 items-center">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{s.label}</div>
                    <div className="text-xs text-gray-400">{s.path}</div>
                  </div>
                  <div className="flex items-center gap-2 truncate">
                    {p?.title ? <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                    <span className="text-sm text-gray-600 truncate">{p?.title || "Not set"}</span>
                  </div>
                  <div className="flex items-center gap-2 truncate">
                    {p?.description ? <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                    <span className="text-sm text-gray-600 truncate">{p?.description || "Not set"}</span>
                  </div>
                  <div>{p?.ogImage ? <span className="inline-flex items-center gap-1 text-xs text-green-600"><CheckCircle className="h-3 w-3" /> Set</span> : <span className="inline-flex items-center gap-1 text-xs text-red-500"><XCircle className="h-3 w-3" /> Missing</span>}</div>
                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/seo/${s.slug}`} className="px-3 py-1.5 bg-primary/5 text-primary text-xs font-medium rounded-lg hover:bg-primary/10">Edit</Link>
                    <a href={`https://therephic.com${s.path}`} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-gray-600"><ExternalLink className="h-3.5 w-3.5" /></a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
