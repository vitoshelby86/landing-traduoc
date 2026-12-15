export type DeleteMode = 'local' | 'github' | 'off';

// local: chạy `npm run dev` trên máy → xoá thư mục app/<slug>.
// github: bản live trên Vercel → tạo commit xoá qua GitHub API (cần GITHUB_TOKEN + ADMIN_PASSWORD).
// off: chưa cấu hình → ẩn/khoá nút xoá.
export function getDeleteMode(): DeleteMode {
  if (process.env.NODE_ENV !== 'production') return 'local';
  if (process.env.GITHUB_TOKEN && process.env.ADMIN_PASSWORD) return 'github';
  return 'off';
}

export function needsAdminPassword(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}
