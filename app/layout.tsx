import type { Metadata } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono, Lora, Playfair_Display } from 'next/font/google';
import './globals.css';

const sans = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Playfair_Display({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

// Style B (mộc mạc): Lora, có đủ dấu tiếng Việt.
const lora = Lora({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
});

// Style C (nông trại e-commerce): JetBrains Mono cho số liệu và mã lô.
const mono = JetBrains_Mono({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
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
    <html lang="vi" className={`${sans.variable} ${serif.variable} ${lora.variable} ${mono.variable}`}>
      <body className="bg-[#fbfaf3] font-sans text-[#15251a] antialiased selection:bg-[#7cbd3d] selection:text-[#10260f]">
        {children}
      </body>
    </html>
  );
}
