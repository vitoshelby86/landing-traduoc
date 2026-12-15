import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-td-bg px-4 text-center text-td-text">
      <span className="eyebrow">Công ty TNHH Trà Dược Việt Nam</span>
      <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">
        Hệ Thống <em className="italic text-td-leaf">Landing Page</em> Sản Phẩm
      </h1>
      <p className="mt-3 max-w-md text-sm text-td-text2">
        Trà sạch cho người sành — Truy xuất nguồn gốc minh bạch 8 bước chuẩn ISO 22000:2018.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/van-hy-tra"
          className="rounded-full bg-td-leaf px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-td-leaf-d"
        >
          Mẫu 1 (Editorial): /van-hy-tra →
        </Link>
        <Link
          href="/van-hy-tra-mau-2"
          className="rounded-full bg-fest-crimson px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-fest-crimson-d"
        >
          Mẫu 2 (Quà Biếu Festive): /van-hy-tra-mau-2 →
        </Link>
        <a
          href="https://traduoc.vn/shop/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-td-leaf px-6 py-3.5 text-sm font-semibold text-td-leaf-d transition hover:bg-td-leaf hover:text-white"
        >
          Cửa hàng traduoc.vn
        </a>
      </div>
    </main>
  );
}
