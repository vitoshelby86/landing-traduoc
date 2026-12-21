import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { getDeleteMode } from '@/lib/deleteMode';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Route hệ thống: không bao giờ được xoá.
const PROTECTED = new Set(['api', 'chinh-sach-bao-mat', 'cam-on', '[slug]', 'public', '_next']);
const REGISTRY_PATH = 'data/landingRegistry.json';

function passwordOk(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return process.env.NODE_ENV !== 'production'; // dev: cho phép nếu chưa đặt mật khẩu
  const given = req.headers.get('x-admin-password') ?? '';
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

async function gh(pathname: string, init?: RequestInit) {
  const repo = process.env.GITHUB_REPO || 'vitoshelby86/landing-traduoc';
  const res = await fetch(`https://api.github.com/repos/${repo}${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function deleteViaGithub(slug: string) {
  const branch = process.env.GITHUB_BRANCH || 'main';
  const ref = await gh(`/git/ref/heads/${branch}`);
  const headSha: string = ref.object.sha;
  const commit = await gh(`/git/commits/${headSha}`);
  const tree = await gh(`/git/trees/${commit.tree.sha}?recursive=1`);

  const prefix = `app/${slug}/`;
  const files: string[] = tree.tree
    .filter((t: { type: string; path: string }) => t.type === 'blob' && t.path.startsWith(prefix))
    .map((t: { path: string }) => t.path);
  if (!files.includes(`${prefix}page.tsx`)) throw new Error('NOT_FOUND');

  const entries: Array<Record<string, unknown>> = files.map((p) => ({
    path: p,
    mode: '100644',
    type: 'blob',
    sha: null,
  }));

  // Cập nhật luôn danh sách trang trong cùng commit
  const regFile = await gh(`/contents/${REGISTRY_PATH}?ref=${branch}`);
  const reg = JSON.parse(Buffer.from(regFile.content, 'base64').toString('utf-8'));
  reg.pages = (reg.pages as Array<{ slug: string }>).filter((p) => p.slug !== slug);
  reg.generatedAt = new Date().toISOString();
  entries.push({ path: REGISTRY_PATH, mode: '100644', type: 'blob', content: JSON.stringify(reg, null, 2) + '\n' });

  const newTree = await gh('/git/trees', {
    method: 'POST',
    body: JSON.stringify({ base_tree: commit.tree.sha, tree: entries }),
  });
  const newCommit = await gh('/git/commits', {
    method: 'POST',
    body: JSON.stringify({
      message: `chore(landing): xoá ${slug} (từ trang quản lý)`,
      tree: newTree.sha,
      parents: [headSha],
    }),
  });
  await gh(`/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: newCommit.sha }) });
  return { commit: newCommit.sha as string };
}

function deleteLocal(slug: string) {
  const appDir = path.join(process.cwd(), 'app');
  const target = path.join(appDir, slug);
  if (path.dirname(target) !== appDir) throw new Error('INVALID');
  if (!fs.existsSync(path.join(target, 'page.tsx'))) throw new Error('NOT_FOUND');
  fs.rmSync(target, { recursive: true, force: true });
  execFileSync(process.execPath, [path.join(process.cwd(), 'scripts', 'generate-registry.mjs')], {
    cwd: process.cwd(),
    stdio: 'ignore',
  });
  return {};
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLUG_RE.test(slug) || PROTECTED.has(slug)) {
    return NextResponse.json({ error: 'Slug không hợp lệ.' }, { status: 400 });
  }
  // Bước xác nhận: client phải gửi lại đúng slug (người dùng đã gõ lại slug trong hộp thoại).
  if (req.headers.get('x-confirm-slug') !== slug) {
    return NextResponse.json({ error: 'Thiếu xác nhận xoá (gõ lại đúng slug).' }, { status: 400 });
  }
  const mode = getDeleteMode();
  if (mode === 'off') {
    return NextResponse.json(
      { error: 'Xoá trên bản live chưa được bật (cần GITHUB_TOKEN và ADMIN_PASSWORD trong Vercel).' },
      { status: 403 },
    );
  }
  if (!passwordOk(req)) {
    return NextResponse.json({ error: 'Sai mật khẩu quản trị.' }, { status: 401 });
  }
  try {
    const result = mode === 'github' ? await deleteViaGithub(slug) : deleteLocal(slug);
    return NextResponse.json({ ok: true, mode, slug, ...result });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Lỗi không xác định';
    if (msg === 'NOT_FOUND') return NextResponse.json({ error: 'Không tìm thấy trang này.' }, { status: 404 });
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
