import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google';
import './globals.css';

const sans = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const serif = Playfair_Display({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Trà Dược Việt Nam — Trà sạch cho người sành',
  description:
    'Vạn Hỷ Trà — Trà Xanh Thái Nguyên chuẩn ISO 22000:2018 & VietGAP, truy xuất nguồn gốc 8 bước minh bạch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-[#fbfaf3] font-sans text-[#15251a] antialiased selection:bg-[#7cbd3d] selection:text-[#10260f]">
        {children}
      </body>
    </html>
  );
}
