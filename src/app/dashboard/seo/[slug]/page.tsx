"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, RotateCcw } from "lucide-react";
import type { SEOData, PageSEO } from "@/lib/seo/types";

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

export default function SEOEditorPage() {
  const params = useParams();
  const slug = params.slug as string;
  const pageInfo = SEOSLUGS.find((s) => s.slug === slug);

  const [form, setForm] = useState<PageSEO | null>(null);
  const [original, setOriginal] = useState<PageSEO | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/seo").then((r) => r.json()).then((data: SEOData) => {
      const page = data[slug] ?? null;
      setForm(page);
      setOriginal(page ? { ...page } : null);
    }).finally(() => setLoading(false));
  }, [slug]);

  const updateField = (field: keyof PageSEO, value: string | string[] | null) => {
    if (!form) return;
    setForm({ ...form, [field]: value });
  };

  const handleSave = async () => {
    if (!form) return;
    setSaving(true);
    setError("");
    setSuccess(false);
    try {
      const current = await fetch("/api/seo").then((r) => r.json()) as SEOData;
      const updated = { ...current, [slug]: form };
      const res = await fetch("/api/seo", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updated) });
      if (!res.ok) throw new Error("Failed to save");
      setSuccess(true);
      setOriginal({ ...form });
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => { if (original) setForm({ ...original }); };
  const hasChanges = JSON.stringify(form) !== JSON.stringify(original);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  if (!pageInfo) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Page Not Found</h2>
        <Link href="/dashboard/seo" className="text-primary font-medium text-sm hover:underline">Back to SEO Manager</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/seo" className="p-2 hover:bg-gray-100 rounded-xl"><ArrowLeft className="h-5 w-5 text-gray-500" /></Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{pageInfo.label}</h1>
            <p className="text-sm text-gray-500">{pageInfo.path}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {hasChanges && <button onClick={resetForm} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50"><RotateCcw className="h-4 w-4" /> Reset</button>}
          <button onClick={handleSave} disabled={saving || !hasChanges} className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed">
            <Save className="h-4 w-4" />{saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {error && <div className="mb-6 bg-red-50 text-red-600 text-sm px-4 py-2.5 rounded-xl border border-red-100">{error}</div>}
      {success && <div className="mb-6 bg-green-50 text-green-600 text-sm px-4 py-2.5 rounded-xl border border-green-100">SEO data saved successfully!</div>}

      {form && (
        <div className="space-y-6">
          <Section title="Meta Tags">
            <Field label="Meta Title" hint={`${form.title.length} characters`}>
              <input type="text" value={form.title} onChange={(e) => updateField("title", e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </Field>
            <Field label="Meta Description" hint={`${form.description.length} characters`}>
              <textarea value={form.description} onChange={(e) => updateField("description", e.target.value)} rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
            </Field>
            <Field label="Keywords (comma separated)">
              <input type="text" value={form.keywords.join(", ")} onChange={(e) => updateField("keywords", e.target.value.split(",").map((k) => k.trim()))}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" placeholder="keyword1, keyword2" />
            </Field>
            <Field label="Canonical URL">
              <input type="text" value={form.canonicalUrl} onChange={(e) => updateField("canonicalUrl", e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono text-xs" />
            </Field>
            <Field label="Robots">
              <select value={form.robots} onChange={(e) => updateField("robots", e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="index, follow">index, follow</option>
                <option value="noindex, follow">noindex, follow</option>
                <option value="index, nofollow">index, nofollow</option>
                <option value="noindex, nofollow">noindex, nofollow</option>
              </select>
            </Field>
          </Section>

          <Section title="Open Graph (Social Sharing)">
            <Field label="OG Title"><input type="text" value={form.ogTitle} onChange={(e) => updateField("ogTitle", e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></Field>
            <Field label="OG Description"><textarea value={form.ogDescription} onChange={(e) => updateField("ogDescription", e.target.value)} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></Field>
            <Field label="OG Image URL"><input type="text" value={form.ogImage} onChange={(e) => updateField("ogImage", e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono text-xs" /></Field>
          </Section>

          <Section title="Twitter Card">
            <Field label="Twitter Title"><input type="text" value={form.twitterTitle} onChange={(e) => updateField("twitterTitle", e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></Field>
            <Field label="Twitter Description"><textarea value={form.twitterDescription} onChange={(e) => updateField("twitterDescription", e.target.value)} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></Field>
            <Field label="Twitter Image URL"><input type="text" value={form.twitterImage} onChange={(e) => updateField("twitterImage", e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono text-xs" /></Field>
          </Section>

          <Section title="JSON-LD Structured Data">
            <textarea value={form.jsonLd || ""} onChange={(e) => updateField("jsonLd", e.target.value || null)} rows={8}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono text-xs resize-none" placeholder="Paste JSON-LD structured data here..." />
            <p className="text-xs text-gray-400 mt-1">Valid JSON-LD for schema.org structured data.</p>
          </Section>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"><h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2><div className="space-y-4">{children}</div></div>;
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>{children}{hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}</div>;
}
