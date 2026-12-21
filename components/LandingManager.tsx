'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { DeleteMode } from '@/lib/deleteMode';
import { LandingPageItem } from '@/lib/getLandingPages';

export default function LandingManager({
  pages: initialPages,
  deleteMode = 'off',
  needsPassword = false,
}: {
  pages: LandingPageItem[];
  deleteMode?: DeleteMode;
  needsPassword?: boolean;
}) {
  const router = useRouter();
  const [pages, setPages] = useState(initialPages);
  const [target, setTarget] = useState<LandingPageItem | null>(null);
  const [confirmSlug, setConfirmSlug] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const closeDelete = () => {
    setTarget(null);
    setConfirmSlug('');
    setAdminPassword('');
    setDeleteError('');
  };

  const doDelete = async () => {
    if (!target || confirmSlug !== target.slug) return;
    setDeleting(true);
    setDeleteError('');
    try {
      const res = await fetch(`/api/landing/${encodeURIComponent(target.slug)}`, {
        method: 'DELETE',
        headers: { 'x-confirm-slug': target.slug, 'x-admin-password': adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Lỗi ${res.status}`);
      setPages((prev) => prev.filter((p) => p.slug !== target.slug));
      closeDelete();
      router.refresh();
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : 'Không xoá được.');
    } finally {
      setDeleting(false);
    }
  };

  const [search, setSearch] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('van_hy_tra_2026');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q));
  }, [pages, search]);

  const copyUrl = (slug: string, source: 'facebook' | 'tiktok') => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://landing.traduoc.vn';
    const camp = encodeURIComponent(utmCampaign.trim() || 'ads');
    const url = `${origin}/${slug}?utm_source=${source}&utm_medium=cpc&utm_campaign=${camp}`;
    navigator.clipboard.writeText(url);
    setCopiedKey(`${source}-${slug}`);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#15251a]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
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
                Bản trải nghiệm đa ảnh • Tự quét các trang trong <code className="font-mono">app/</code>
              </p>
            </div>
          </div>

          <a
            href="https://traduoc.vn/shop/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#3f8c33] hover:text-[#2c6e2a]"
          >
            traduoc.vn ↗
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-8">
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Tổng số trang Landing</p>
            <p className="mt-1.5 text-3xl font-bold text-slate-900">{pages.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Hotline hỗ trợ</p>
            <p className="mt-1.5 text-2xl font-bold text-[#2c6e2a]">1900 0093</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">UTM Campaign hiện tại</p>
            <input
              type="text"
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs focus:border-[#3f8c33] focus:bg-white focus:outline-none"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên sản phẩm hoặc slug..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-[#3f8c33] focus:bg-white focus:outline-none sm:w-80"
          />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {deleteMode === 'off' && (
            <p className="border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-800">
              Nút Xoá đang khoá trên bản live. Để bật: đặt <code>GITHUB_TOKEN</code> và <code>ADMIN_PASSWORD</code> trong Vercel
              (Environment Variables) rồi deploy lại. Chạy <code>npm run dev</code> trên máy thì xoá được ngay.
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Sản phẩm / Trang</th>
                  <th className="px-4 py-3.5">Đường dẫn</th>
                  <th className="px-4 py-3.5">Link Chạy Ads</th>
                  <th className="px-5 py-3.5 text-right">Xem trang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((page) => (
                  <tr key={page.slug} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-semibold text-slate-900">{page.title}</td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-500">/{page.slug}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyUrl(page.slug, 'facebook')}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600"
                        >
                          {copiedKey === `facebook-${page.slug}` ? 'Đã copy ✓' : 'Copy FB Ads'}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyUrl(page.slug, 'tiktok')}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-slate-900"
                        >
                          {copiedKey === `tiktok-${page.slug}` ? 'Đã copy ✓' : 'Copy TikTok'}
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/${page.slug}`}
                        target="_blank"
                        className="inline-flex rounded-lg bg-[#3f8c33] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2c6e2a]"
                      >
                        Mở trang ↗
                      </Link>
                      <button
                        type="button"
                        disabled={deleteMode === 'off'}
                        title={deleteMode === 'off' ? 'Chưa bật xoá trên bản live: cần GITHUB_TOKEN và ADMIN_PASSWORD trong Vercel' : 'Xoá trang này'}
                        onClick={() => setTarget(page)}
                        className="ml-2 inline-flex rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
                      >
                        Xoá
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {target && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Xoá trang /{target.slug}?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Sẽ xoá thư mục <code className="rounded bg-slate-100 px-1">app/{target.slug}</code> và gỡ khỏi danh sách trang.
              {deleteMode === 'github' ? ' Thao tác tạo commit xoá trên GitHub và Vercel sẽ deploy lại.' : ' Thao tác xoá file trên máy, không hoàn tác được.'}
            </p>
            <label className="mt-4 block text-xs font-semibold text-slate-700">
              Gõ lại <b>{target.slug}</b> để xác nhận
              <input
                value={confirmSlug}
                onChange={(e) => setConfirmSlug(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                autoFocus
              />
            </label>
            {needsPassword && (
              <label className="mt-3 block text-xs font-semibold text-slate-700">
                Mật khẩu quản trị
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
            )}
            {deleteError && <p className="mt-3 text-sm font-semibold text-red-600">{deleteError}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={closeDelete} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                Huỷ
              </button>
              <button
                type="button"
                disabled={deleting || confirmSlug !== target.slug}
                onClick={doDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {deleting ? 'Đang xoá...' : 'Xoá trang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
