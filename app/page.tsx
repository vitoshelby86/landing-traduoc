import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0D1B12] px-4 text-center text-[#F5F2EB]">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#D8CBB8] uppercase">
        CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM
      </p>
      <h1 className="mt-3 font-serif text-3xl font-bold md:text-5xl">
        Hệ Thống Landing Page Sản Phẩm
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#D8CBB8]">
        Chọn một trang sản phẩm bên dưới hoặc truy cập cửa hàng chính thức tại traduoc.vn.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/van-hy-tra"
          className="rounded-full bg-[#F4EDE2] px-6 py-3 text-sm font-bold text-[#0D1B12] transition hover:bg-white"
        >
          Xem mẫu: Vạn Hỷ Trà →
        </Link>
        <a
          href="https://traduoc.vn/shop/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-[#F4EDE2] transition hover:border-white"
        >
          Cửa hàng traduoc.vn
        </a>
      </div>
    </main>
  );
}
