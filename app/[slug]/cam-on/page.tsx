import Link from 'next/link';

export default async function ThankYouPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string; product?: string }>;
}) {
  const { slug } = await params;
  const { name, product } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4EDE2] px-4 text-[#14261B]">
      <div className="w-full max-w-md rounded-3xl border border-[#14261B]/10 bg-white p-8 text-center shadow-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0D1B12] text-2xl text-[#F4EDE2]">
          ✓
        </div>
        <h1 className="font-serif text-2xl font-bold">Đặt Hàng Thành Công</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Cảm ơn <strong>{name || 'Quý khách'}</strong> đã đặt{' '}
          <strong>{product || 'sản phẩm Trà Dược Việt Nam'}</strong>. Nhân viên sẽ sớm gọi điện xác nhận địa chỉ giao hàng.
        </p>
        <p className="mt-4 text-xs text-slate-500">
          Cần hỗ trợ gấp, vui lòng gọi Hotline: <strong>1900 0093</strong>
        </p>
        <Link
          href={`/${slug}`}
          className="mt-6 inline-block rounded-full border border-[#0D1B12] px-6 py-2.5 text-sm font-semibold text-[#0D1B12] transition hover:bg-[#0D1B12] hover:text-[#F4EDE2]"
        >
          Quay lại trang sản phẩm
        </Link>
      </div>
    </main>
  );
}
