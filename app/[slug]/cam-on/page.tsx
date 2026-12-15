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
    <main className="flex min-h-screen items-center justify-center bg-td-bg2 px-4 text-td-text">
      <div className="w-full max-w-md rounded-[28px] border border-td-text/10 bg-white p-8 text-center shadow-editorial">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-td-leaf text-2xl text-white">
          ✓
        </div>
        <h1 className="font-serif text-3xl font-semibold text-td-text">Đặt Hàng Thành Công</h1>
        <p className="mt-3 text-sm leading-relaxed text-td-text2">
          Cảm ơn <strong>{name || 'Quý khách'}</strong> đã đặt{' '}
          <strong>{product || 'sản phẩm Trà Dược Việt Nam'}</strong>. Tư vấn viên sẽ sớm gọi điện xác nhận địa chỉ giao hàng.
        </p>
        <p className="mt-4 text-xs text-td-text2">
          Cần hỗ trợ gấp, vui lòng gọi Hotline: <strong className="text-td-leaf-d">1900 0093</strong>
        </p>
        <Link
          href={`/${slug}`}
          className="mt-6 inline-block rounded-full border border-td-leaf px-6 py-2.5 text-sm font-semibold text-td-leaf-d transition hover:bg-td-leaf hover:text-white"
        >
          Quay lại trang sản phẩm
        </Link>
      </div>
    </main>
  );
}
