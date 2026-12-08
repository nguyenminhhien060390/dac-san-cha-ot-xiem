import { useState } from 'react';
import { Award, Check, FileCheck2, ShieldCheck, X, ZoomIn } from 'lucide-react';

const ORIGIN_COMMITMENTS = [
  {
    title: 'Nguồn thịt & nguyên liệu minh bạch mỗi sáng',
    detail:
      'Thịt heo nóng, thịt bò đùi tươi được kiểm dịch thú y trước khi quết chả lúc 4h sáng; bánh tráng lấy trực tiếp từ lò phơi sương Trảng Bàng.',
  },
  {
    title: 'Cam kết 3 KHÔNG: Không hàn the · Không chất bảo quản · Không phẩm màu',
    detail:
      'Độ dai giòn hoàn toàn từ kỹ thuật quết thịt nóng truyền thống. Phát hiện phụ gia cấm hoàn tiền gấp đôi giá trị đơn hàng.',
  },
  {
    title: 'Đóng gói hút chân không & tem truy xuất ngày sản xuất',
    detail:
      'Mỗi đòn chả đều hút chân không sạch sẽ, dán rõ ngày làm mẻ mới để khách dễ bảo quản ngăn mát hoặc mang đi xa làm quà.',
  },
];

function CertificateArtwork({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative bg-[#fffdf7] border-2 border-amber-700/35 rounded-lg text-stone-800 select-none ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-10'
      }`}
    >
      {/* Inner decorative hairline frame */}
      <div className="border border-amber-800/20 rounded p-4 sm:p-6 relative">
        <div className="text-center space-y-1">
          <p className="text-[11px] sm:text-xs font-bold tracking-wide text-stone-700">
            CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
          </p>
          <p className="text-[11px] font-medium text-stone-600 underline underline-offset-4 decoration-stone-400">
            Độc lập - Tự do - Hạnh phúc
          </p>
        </div>

        <div className="mt-5 text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-700/10 text-green-800 mb-2">
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
          <h4 className="font-display text-base sm:text-lg font-bold text-red-800 leading-snug">
            GIẤY CHỨNG NHẬN
          </h4>
          <p className="text-xs sm:text-sm font-semibold text-stone-800 mt-0.5">
            CƠ SỞ ĐỦ ĐIỀU KIỆN AN TOÀN THỰC PHẨM
          </p>
          <p className="text-[11px] text-stone-500 mt-1 tabular-nums">
            Số: 418/2025/ATTP-CNĐK (Bản minh họa hồ sơ lò đối tác)
          </p>
        </div>

        <div className="mt-5 space-y-2 text-xs text-stone-700 leading-relaxed border-t border-b border-amber-900/15 py-3.5">
          <div className="flex justify-between gap-2">
            <span className="text-stone-500 shrink-0">Cơ sở sản xuất:</span>
            <span className="font-semibold text-right">
              Lò Chả Gia Truyền & Đặc Sản Tây Ninh — Đặc Sản Xanh
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-stone-500 shrink-0">Loại hình:</span>
            <span className="font-medium text-right">
              Chế biến Chả lụa, Chả bò & Đóng gói Bánh tráng, Muối tôm
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-stone-500 shrink-0">Kiểm nghiệm:</span>
            <span className="font-medium text-green-800 text-right">
              Âm tính Hàn the (Borax) · Đạt chuẩn QCVN
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div className="text-[11px] text-stone-500 leading-relaxed">
            <p>Hiệu lực chứng nhận:</p>
            <p className="font-semibold text-stone-700 tabular-nums">2025 – 2028</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-red-700/60 flex flex-col items-center justify-center text-red-700/80 -rotate-12 mx-auto">
              <ShieldCheck className="w-4 h-4 mb-0.5" aria-hidden="true" />
              <span className="text-[9px] font-bold leading-tight">ĐÃ KIỂM</span>
              <span className="text-[9px] font-bold leading-tight">DUYỆT ATTP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FoodSafetySection() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section
      id="cam-ket-attp"
      className="py-16 sm:py-20 border-t border-stone-200/80 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Origin Transparency & Standards */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-green-700 tracking-wide">
                Minh bạch nguồn gốc · Tuyển chọn tận lò
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-stone-900 leading-tight [text-wrap:balance]">
                Đầy đủ giấy chứng nhận Vệ sinh An toàn Thực phẩm
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                Đặc Sản Xanh làm việc trực tiếp với các lò gia truyền lâu năm tại Quy Nhơn, Đà Nẵng và Trảng Bàng (Tây Ninh). Không qua trung gian, không trữ hàng tồn kho, chỉ giao mẻ mới nhất mỗi ngày.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {ORIGIN_COMMITMENTS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-700/10 text-green-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Framed ATTP Certificate Showcase */}
          <div className="lg:col-span-6">
            <div className="bg-stone-100/90 border border-stone-200 rounded-2xl p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-700">
                  <FileCheck2 className="w-4 h-4 text-green-700" aria-hidden="true" />
                  <span>Hồ sơ Chứng nhận ATTP cơ sở sản xuất</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-800 cursor-pointer whitespace-nowrap"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Phóng to</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="block w-full text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 transition-transform duration-200 hover:scale-[1.01]"
                aria-label="Phóng to hình ảnh Giấy chứng nhận An toàn Thực phẩm"
              >
                <CertificateArtwork compact />
              </button>

              <p className="mt-3 text-xs text-stone-500 text-center">
                Khách đặt sỉ, quà biếu công ty hoặc xuất hóa đơn vui lòng nhắn Zalo để nhận bản scan đầy đủ giấy kiểm nghiệm mới nhất.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Xem phóng to Giấy chứng nhận An toàn Thực phẩm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsLightboxOpen(false);
          }}
        >
          <div className="relative w-full max-w-xl">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Đóng xem phóng to"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-stone-200 cursor-pointer"
            >
              <span>Đóng</span>
              <X className="w-5 h-5" />
            </button>
            <CertificateArtwork />
          </div>
        </div>
      )}
    </section>
  );
}
