import Link from 'next/link';

export const metadata = {
  title: 'Chính Sách Bảo Mật Thông Tin | Trà Dược Việt Nam',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F4EDE2] px-4 py-12 text-[#14261B]">
      <article className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#14261B]/10 bg-white p-6 shadow-sm md:p-10">
        <h1 className="font-serif text-3xl font-bold">Chính Sách Bảo Mật Thông Tin</h1>
        <p className="text-sm text-slate-600">
          Áp dụng cho hệ thống trang sản phẩm của <strong>CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM</strong> (traduoc.vn).
        </p>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-bold text-[#0D1B12]">1. Mục đích thu thập thông tin</h2>
          <p>
            Chúng tôi chỉ thu thập Họ tên, Số điện thoại và địa chỉ giao hàng (khi xác nhận qua điện thoại) nhằm mục đích xử lý đơn đặt hàng, giao nhận sản phẩm và hỗ trợ đổi trả khi cần thiết.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-bold text-[#0D1B12]">2. Phạm vi sử dụng & Bảo mật</h2>
          <p>
            Thông tin khách hàng chỉ được sử dụng nội bộ tại Công ty TNHH Trà Dược Việt Nam và chia sẻ tối thiểu cho đơn vị vận chuyển để giao hàng. Chúng tôi cam kết không bán, trao đổi hoặc tiết lộ thông tin cá nhân cho bên thứ ba không liên quan.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-bold text-[#0D1B12]">3. Thời gian lưu trữ & Quyền của khách hàng</h2>
          <p>
            Dữ liệu được lưu trữ để phục vụ bảo hành, tra cứu lô trà và chăm sóc khách hàng. Quý khách có quyền yêu cầu chỉnh sửa hoặc xóa thông tin cá nhân bất cứ lúc nào qua Hotline <strong>1900 0093</strong> hoặc email <strong>traduocvietnam@gmail.com</strong>.
          </p>
        </section>

        <section className="space-y-1 border-t border-slate-200 pt-4 text-xs text-slate-600">
          <p><strong>Đơn vị quản lý:</strong> CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM</p>
          <p><strong>Địa chỉ:</strong> Số 15, Ngõ 19, Đường Hoàng Ngân, Phường Phan Đình Phùng, Tỉnh Thái Nguyên</p>
          <p><strong>Hotline:</strong> 1900 0093 | <strong>Website:</strong> traduoc.vn</p>
        </section>

        <div className="pt-2">
          <Link href="/" className="text-sm font-semibold text-[#0D1B12] underline">
            ← Quay lại trang chủ
          </Link>
        </div>
      </article>
    </main>
  );
}
