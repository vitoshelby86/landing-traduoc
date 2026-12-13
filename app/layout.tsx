import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const sans = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const serif = Cormorant_Garamond({
  subsets: ['vietnamese', 'latin'],
  weight: ['600', '700'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Trà Dược Việt Nam — Đặc Sản Trà Xanh Thái Nguyên',
  description: 'Trà xanh Thái Nguyên nguyên bản, truy xuất nguồn gốc 8 bước chuẩn ISO.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
