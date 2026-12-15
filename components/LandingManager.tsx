'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LandingPageSummary } from '@/lib/getLandingPages';

interface LandingManagerProps {
  pages: LandingPageSummary[];
  generatedAt: string;
  deleteMode: 'local' | 'github' | 'off';
  needsPassword: boolean;
  envStatus: {
    hasFbPixel: boolean;
    hasTikTokPixel: boolean;
    hasSheetWebhook: boolean;
  };
}

type Status = 'draft' | 'running' | 'paused';
interface LocalMeta {
  status?: Status;
  note?: string;
  pinned?: boolean;
}

const STORAGE_KEY = 'td-landing-manager-v1';
const DEFAULT_ORIGIN = 'https://landing-traduoc.vercel.app';

const STATUS_LABEL: Record<Status, string> = {
  draft: 'Nháp / chưa chạy',
  running: 'Đang chạy ads',
  paused: 'Tạm dừng',
};
const STATUS_STYLE: Record<Status, string> = {
  draft: 'bg-slate-100 text-slate-600',
  running: 'bg-emerald-50 text-emerald-700',
  paused: 'bg-amber-50 text-amber-700',
};

const vnd = (n: number | null) => (n == null ? '—' : `${n.toLocaleString('vi-VN')}đ`);
const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('vi-VN');
};

export default function LandingManager({
  pages: allPages,
  generatedAt,
  envStatus,
  deleteMode,
  needsPassword,
}: LandingManagerProps) {
  const router = useRouter();
  const [removed, setRemoved] = useState<string[]>([]);
  const pages = useMemo(() => allPages.filter((p) => !removed.includes(p.slug)), [allPages, removed]);
  const [deleteTarget, setDeleteTarget] = useState<LandingPageSummary | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [toast, setToast] = useState('');
  const [query, setQuery] = useState('');
  const [filterTemplate, setFilterTemplate] = useState<'all' | 'editorial' | 'festive'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | Status | 'warn'>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'created' | 'name' | 'price'>('updated');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [utmCampaign, setUtmCampaign] = useState('tet_2027');
  const [utmContent, setUtmContent] = useState('');
  const [origin, setOrigin] = useState(DEFAULT_ORIGIN);
  const [meta, setMeta] = useState<Record<string, LocalMeta>>({});
  const [openNote, setOpenNote] = useState<string | null>(null);

  // Ghi chú / trạng thái lưu trong trình duyệt này (localStorage) — tiện dùng cá nhân.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMeta(JSON.parse(raw));
    } catch {}
    setOrigin(window.location.origin);
  }, []);

  const updateMeta = (slug: string, patch: LocalMeta) => {
    setMeta((prev) => {
      const next = { ...prev, [slug]: { ...prev[slug], ...patch } };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const statusOf = (slug: string): Status => meta[slug]?.status ?? 'draft';

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = pages.filter((p) => {
      const matchTemplate = filterTemplate === 'all' || p.template === filterTemplate;
      const matchQuery = !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q);
      const matchStatus =
        filterStatus === 'all' ||
        (filterStatus === 'warn' ? p.warnings.length > 0 : statusOf(p.slug) === filterStatus);
      return matchTemplate && matchQuery && matchStatus;
    });
    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title, 'vi');
      if (sortBy === 'price') return (b.minPrice ?? 0) - (a.minPrice ?? 0);
      if (sortBy === 'created') return a.createdAt < b.createdAt ? 1 : -1;
      return a.updatedAt < b.updatedAt ? 1 : -1;
    });
    // Ghim lên đầu
    return sorted.sort((a, b) => Number(!!meta[b.slug]?.pinned) - Number(!!meta[a.slug]?.pinned));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages, query, filterTemplate, filterStatus, sortBy, meta]);

  const editorialCount = pages.filter((p) => p.template === 'editorial').length;
  const festiveCount = pages.filter((p) => p.template === 'festive').length;
  const runningCount = pages.filter((p) => statusOf(p.slug) === 'running').length;
  const warnCount = pages.filter((p) => p.warnings.length > 0).length;

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const plainUrl = (slug: string) => `${origin}/${slug}`;
  const buildAdsUrl = (slug: string, source: 'facebook' | 'tiktok') => {
    const params = new URLSearchParams({
      utm_source: source,
      utm_medium: 'cpc',
      utm_campaign: utmCampaign.trim() || 'ads',
    });
    if (utmContent.trim()) params.set('utm_content', utmContent.trim());
    return `${origin}/${slug}?${params.toString()}`;
  };

  const exportCsv = () => {
    const esc = (v: string | number | null) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['slug', 'ten', 'template', 'gia_tu', 'trang_thai', 'link', 'link_fb_ads', 'link_tiktok_ads', 'ghi_chu'],
      ...filteredPages.map((p) => [
        p.slug,
        p.title,
        p.template,
        p.minPrice,
        STATUS_LABEL[statusOf(p.slug)],
        plainUrl(p.slug),
        buildAdsUrl(p.slug, 'facebook'),
        buildAdsUrl(p.slug, 'tiktok'),
        meta[p.slug]?.note ?? '',
      ]),
    ];
    const csv = '﻿' + rows.map((r) => r.map(esc).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `landing-pages-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openDelete = (p: LandingPageSummary) => {
    setDeleteTarget(p);
    setConfirmText('');
    setAdminPassword('');
    setDeleteError('');
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError('');
    try {
      const res = await fetch(`/api/landing/${deleteTarget.slug}`, {
        method: 'DELETE',
        headers: adminPassword ? { 'x-admin-password': adminPassword } : {},
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setDeleteError(data.error || `Lỗi ${res.status}`);
        return;
      }
      setRemoved((prev) => [...prev, deleteTarget.slug]);
      setToast(
        deleteMode === 'github'
          ? `Đã xoá /${deleteTarget.slug} — Vercel đang build lại, link sẽ ngừng hoạt động sau khoảng 1 phút.`
          : `Đã xoá thư mục app/${deleteTarget.slug}. Nhớ commit & push để gỡ trang trên bản live.`,
      );
      setTimeout(() => setToast(''), 9000);
      setDeleteTarget(null);
      router.refresh();
    } catch {
      setDeleteError('Không kết nối được máy chủ.');
    } finally {
      setDeleting(false);
    }
  };

  const envChip = (ok: boolean, label: string) => (
    <span
      className={`rounded-full px-2.5 py-0.5 ${ok ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
    >
      {label} {ok ? '✓' : '—'}
    </span>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#15251a]">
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
                Danh sách cập nhật lần build gần nhất: {fmtDate(generatedAt)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#3f8c33] hover:text-[#2c6e2a]"
            >
              Xuất CSV
            </button>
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
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Tổng số Landing Page</p>
            <p className="mt-1.5 text-3xl font-bold text-slate-900">{pages.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Mẫu 1 (Editorial)</p>
            <p className="mt-1.5 text-3xl font-bold text-[#2c6e2a]">{editorialCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Mẫu 2 (Festive Quà Biếu)</p>
            <p className="mt-1.5 text-3xl font-bold text-[#B82925]">{festiveCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Đang chạy ads / Cần bổ sung</p>
            <p className="mt-1.5 text-3xl font-bold text-slate-900">
              {runningCount}
              <span className="text-lg font-semibold text-slate-400"> / </span>
              <span className="text-amber-600">{warnCount}</span>
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Tracking (.env)</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {envChip(envStatus.hasFbPixel, 'Meta')}
              {envChip(envStatus.hasTikTokPixel, 'TikTok')}
              {envChip(envStatus.hasSheetWebhook, 'Sheet')}
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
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
                    filterTemplate === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="running">Đang chạy ads</option>
              <option value="paused">Tạm dừng</option>
              <option value="draft">Nháp / chưa chạy</option>
              <option value="warn">Cần bổ sung nội dung</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="updated">Sắp xếp: Mới cập nhật</option>
              <option value="created">Sắp xếp: Mới tạo</option>
              <option value="name">Sắp xếp: Tên A–Z</option>
              <option value="price">Sắp xếp: Giá cao → thấp</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-medium text-slate-500">UTM Campaign:</span>
            <input
              type="text"
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs focus:border-[#3f8c33] focus:bg-white focus:outline-none"
            />
            <span className="font-medium text-slate-500">UTM Content (tùy chọn):</span>
            <input
              type="text"
              value={utmContent}
              onChange={(e) => setUtmContent(e.target.value)}
              placeholder="vd: video_01"
              className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs focus:border-[#3f8c33] focus:bg-white focus:outline-none"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Trang Landing</th>
                  <th className="px-4 py-3.5">Template / Giá</th>
                  <th className="px-4 py-3.5">Trạng thái</th>
                  <th className="px-4 py-3.5">Copy link</th>
                  <th className="px-5 py-3.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPages.map((p) => {
                  const m = meta[p.slug] ?? {};
                  const status = statusOf(p.slug);
                  return (
                    <React.Fragment key={p.slug}>
                      <tr className="align-top transition hover:bg-slate-50/70">
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            {p.heroImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={p.heroImage}
                                alt=""
                                loading="lazy"
                                className="h-12 w-12 flex-none rounded-lg border border-slate-200 object-cover"
                              />
                            ) : (
                              <div className="h-12 w-12 flex-none rounded-lg bg-slate-100" />
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900">
                                <button
                                  type="button"
                                  title={m.pinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
                                  onClick={() => updateMeta(p.slug, { pinned: !m.pinned })}
                                  className={`mr-1.5 ${m.pinned ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'}`}
                                >
                                  ★
                                </button>
                                {p.title}
                              </p>
                              <p className="mt-0.5 font-mono text-xs text-slate-500">/{p.slug}</p>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                Tạo {fmtDate(p.createdAt)} · Sửa {fmtDate(p.updatedAt)}
                              </p>
                              {p.warnings.length > 0 && (
                                <div className="mt-1.5 flex flex-wrap gap-1">
                                  {p.warnings.map((w) => (
                                    <span
                                      key={w}
                                      className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700"
                                    >
                                      ⚠ {w}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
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
                          <p className="mt-1.5 text-xs text-slate-600">
                            {p.minPrice != null && 'Từ '}
                            <b>{vnd(p.minPrice)}</b> · {p.variantCount} quy cách
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <select
                            value={status}
                            onChange={(e) => updateMeta(p.slug, { status: e.target.value as Status })}
                            className={`rounded-full border-0 px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status]}`}
                          >
                            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                              <option key={s} value={s}>
                                {STATUS_LABEL[s]}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => setOpenNote(openNote === p.slug ? null : p.slug)}
                            className="mt-1.5 block text-[11px] font-semibold text-slate-500 hover:text-slate-800"
                          >
                            {m.note ? '📝 Xem/sửa ghi chú' : '＋ Thêm ghi chú'}
                          </button>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => copyText(plainUrl(p.slug), `url-${p.slug}`)}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#3f8c33]"
                            >
                              {copiedKey === `url-${p.slug}` ? 'Đã copy ✓' : 'Link gốc'}
                            </button>
                            <button
                              type="button"
                              onClick={() => copyText(buildAdsUrl(p.slug, 'facebook'), `fb-${p.slug}`)}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                            >
                              {copiedKey === `fb-${p.slug}` ? 'Đã copy ✓' : 'FB Ads'}
                            </button>
                            <button
                              type="button"
                              onClick={() => copyText(buildAdsUrl(p.slug, 'tiktok'), `tt-${p.slug}`)}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
                            >
                              {copiedKey === `tt-${p.slug}` ? 'Đã copy ✓' : 'TikTok'}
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
                            {deleteMode !== 'off' && (
                              <button
                                type="button"
                                onClick={() => openDelete(p)}
                                className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                              >
                                Xoá
                              </button>
                            )}
                          </div>
                          <p className="mt-1.5 font-mono text-[10px] text-slate-400">{p.filePath}</p>
                        </td>
                      </tr>

                      {openNote === p.slug && (
                        <tr className="bg-slate-50/60">
                          <td colSpan={5} className="px-5 py-3">
                            <textarea
                              value={m.note ?? ''}
                              onChange={(e) => updateMeta(p.slug, { note: e.target.value })}
                              rows={2}
                              placeholder="Ghi chú: chiến dịch đang chạy, ngân sách, việc cần sửa..."
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-[#3f8c33] focus:outline-none"
                            />
                            <p className="mt-1 text-[11px] text-slate-400">
                              Trạng thái, ghim và ghi chú chỉ lưu trong trình duyệt này.
                            </p>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}

                {filteredPages.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-400">
                      Không tìm thấy trang landing nào khớp với bộ lọc.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Tạo nhanh trang mới bằng Claude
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

      {deleteMode === 'off' && (
        <p className="mx-auto max-w-6xl px-4 pb-8 text-[11px] text-slate-400 md:px-6">
          Xoá trang trên bản live đang tắt. Muốn bật: thêm GITHUB_TOKEN và ADMIN_PASSWORD vào Vercel
          (hoặc chạy npm run dev trên máy để xoá).
        </p>
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 w-[92%] max-w-lg -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-base font-bold text-slate-900">Xoá landing page?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Sẽ xoá toàn bộ thư mục <code className="font-mono">app/{deleteTarget.slug}</code>
              {deleteMode === 'github'
                ? ' trên GitHub (1 commit) và bản live sẽ ngừng hoạt động sau khi Vercel build lại.'
                : ' trên máy này. Bản live chỉ đổi sau khi anh commit và push.'}{' '}
              Dữ liệu dùng chung (<code className="font-mono">data/</code>) và các trang khác không bị ảnh hưởng.
              Có thể khôi phục từ lịch sử Git.
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">{deleteTarget.title}</p>

            <label className="mt-4 block text-xs font-medium text-slate-500">
              Gõ <b className="font-mono text-slate-800">{deleteTarget.slug}</b> để xác nhận
            </label>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm focus:border-red-400 focus:bg-white focus:outline-none"
              autoFocus
            />

            {needsPassword && (
              <>
                <label className="mt-3 block text-xs font-medium text-slate-500">Mật khẩu quản trị</label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-red-400 focus:bg-white focus:outline-none"
                />
              </>
            )}

            {deleteError && <p className="mt-3 text-sm font-medium text-red-600">{deleteError}</p>}

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting || confirmText !== deleteTarget.slug || (needsPassword && !adminPassword)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {deleting ? 'Đang xoá...' : 'Xoá vĩnh viễn'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
