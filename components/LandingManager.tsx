'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { LandingPageSummary } from '@/lib/getLandingPages';

interface LandingManagerProps {
  pages: LandingPageSummary[];
  envStatus: {
    hasFbPixel: boolean;
    hasTikTokPixel: boolean;
    hasSheetWebhook: boolean;
  };
}

export default function LandingManager({ pages, envStatus }: LandingManagerProps) {
  const [query, setQuery] = useState('');
  const [filterTemplate, setFilterTemplate] = useState<'all' | 'editorial' | 'festive'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [utmCampaign, setUtmCampaign] = useState('tet_2027');

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pages.filter((p) => {
      const matchTemplate = filterTemplate === 'all' || p.template === filterTemplate;
      const matchQuery =
        !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q);
      return matchTemplate && matchQuery;
    });
  }, [pages, query, filterTemplate]);

  const editorialCount = pages.filter((p) => p.template === 'editorial').length;
  const festiveCount = pages.filter((p) => p.template === 'festive').length;

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const buildAdsUrl = (slug: string, source: 'facebook' | 'tiktok') => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://landing.traduoc.vn';
    const campaign = encodeURIComponent(utmCampaign.trim() || 'ads');
    return `${origin}/${slug}?utm_source=${source}&utm_medium=cpc&utm_campaign=${campaign}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#15251a]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3f8c33] font-serif text-sm font-bold text-white">
              TD
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 md:text-base">
                Quản Lý Landing Page — Trà Dược Việt Nam
              </h1>
              <p className="text-[11px] text-slate-500">
                Tự động đồng bộ mọi trang trong thư mục <code className="font-mono">app/</code>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://traduoc.vn/shop/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#3f8c33] hover:text-[#2c6e2a]"
            >
              traduoc.vn ↗
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-8">
        {/* KPI Row */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Tổng số Landing Page</p>
            <p className="mt-1.5 text-3xl font-bold text-slate-900">{pages.length}</p>
            <p className="mt-1 text-[11px] text-slate-400">Tự động quét khi build</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Mẫu 1 (Editorial)</p>
            <p className="mt-1.5 text-3xl font-bold text-[#2c6e2a]">{editorialCount}</p>
            <p className="mt-1 text-[11px] text-slate-400">Trà xanh bán lẻ chủ lực</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Mẫu 2 (Festive Quà Biếu)</p>
            <p className="mt-1.5 text-3xl font-bold text-[#B82925]">{festiveCount}</p>
            <p className="mt-1 text-[11px] text-slate-400">Quà biếu & Đơn doanh nghiệp VAT</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Trạng thái Tracking (.env)</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  envStatus.hasFbPixel
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                Meta {envStatus.hasFbPixel ? '✓' : '—'}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  envStatus.hasTikTokPixel
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                TikTok {envStatus.hasTikTokPixel ? '✓' : '—'}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  envStatus.hasSheetWebhook
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                Sheet {envStatus.hasSheetWebhook ? '✓' : '—'}
              </span>
            </div>
          </div>
        </section>

        {/* Filter & UTM Toolbar */}
        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên sản phẩm hoặc slug..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-[#3f8c33] focus:bg-white focus:outline-none sm:w-64"
            />
            <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'editorial', label: 'Mẫu 1' },
                  { id: 'festive', label: 'Mẫu 2' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTemplate(tab.id)}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    filterTemplate === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-500">UTM Campaign:</span>
            <input
              type="text"
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs focus:border-[#3f8c33] focus:bg-white focus:outline-none"
            />
          </div>
        </section>

        {/* Landing Pages Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Trang Landing</th>
                  <th className="px-4 py-3.5">Template</th>
                  <th className="px-4 py-3.5">Copy Link Chạy Ads</th>
                  <th className="px-5 py-3.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPages.map((p) => (
                  <tr key={p.slug} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{p.title}</p>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">/{p.slug}</p>
                    </td>

                    <td className="px-4 py-4">
                      {p.template === 'festive' ? (
                        <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#B82925]">
                          Mẫu 2 • Festive
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#2c6e2a]">
                          Mẫu 1 • Editorial
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyText(buildAdsUrl(p.slug, 'facebook'), `fb-${p.slug}`)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                        >
                          {copiedKey === `fb-${p.slug}` ? 'Đã copy ✓' : 'Link FB Ads'}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyText(buildAdsUrl(p.slug, 'tiktok'), `tt-${p.slug}`)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
                        >
                          {copiedKey === `tt-${p.slug}` ? 'Đã copy ✓' : 'Link TikTok'}
                        </button>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/${p.slug}`}
                          target="_blank"
                          className="rounded-lg bg-[#3f8c33] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2c6e2a]"
                        >
                          Mở trang ↗
                        </Link>
                        <Link
                          href={`/${p.slug}/cam-on`}
                          target="_blank"
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                        >
                          Cảm ơn
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredPages.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-10 text-center text-sm text-slate-400">
                      Không tìm thấy trang landing nào khớp với từ khóa.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Claude Code Command Box */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Tạo nhanh trang mới bằng Claude Code
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700">
            <span>/tao-landing Vạn Lộc Trà mẫu 2</span>
            <button
              type="button"
              onClick={() => copyText('/tao-landing Vạn Lộc Trà mẫu 2', 'cmd')}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-sans text-xs font-semibold text-slate-700 hover:border-[#3f8c33]"
            >
              {copiedKey === 'cmd' ? 'Đã copy ✓' : 'Copy lệnh'}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
