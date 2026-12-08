import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Truck,
  X,
} from 'lucide-react';
import { DeliveryMethod, OrderPayload, Product, SpiceLevel } from '../types';
import { formatVND } from '../data/products';

interface OrderModalProps {
  product: Product | null;
  zaloPhone: string;
  webhookUrl: string;
  onClose: () => void;
}

const SPICE_OPTIONS: { value: SpiceLevel; desc: string }[] = [
  { value: 'Cay vừa', desc: 'Thơm dịu, dễ ăn cả nhà' },
  { value: 'Siêu cay', desc: 'Đậm ớt xiêm, đã vị cay nồng' },
];

const DELIVERY_OPTIONS: { value: DeliveryMethod; desc: string }[] = [
  { value: 'Giao hỏa tốc 2H nội thành', desc: 'Ship lạnh giữ tươi trong ngày' },
  { value: 'Ship COD tỉnh', desc: 'Hút chân không + đá gel, nhận kiểm hàng' },
];

function generateOrderCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `DSX-${num}`;
}

export function OrderModal({
  product,
  zaloPhone,
  webhookUrl,
  onClose,
}: OrderModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('Cay vừa');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(
    'Giao hỏa tốc 2H nội thành'
  );
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<
    (OrderPayload & { orderCode: string }) | null
  >(null);

  useEffect(() => {
    if (!product) return;
    setQuantity(1);
    setSpiceLevel(product.highlightTag === 'Cay nồng' ? 'Siêu cay' : 'Cay vừa');
    setDeliveryMethod('Giao hỏa tốc 2H nội thành');
    setErrorMessage(null);
    setSubmittedOrder(null);
    setIsSubmitting(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, isSubmitting, onClose]);

  if (!product) return null;

  const totalAmount = product.price * quantity;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanedPhone = phone.replace(/[\s.-]/g, '');
    if (!cleanedPhone) {
      setErrorMessage('Vui lòng nhập số điện thoại để shop gọi/nhắn Zalo xác nhận đơn.');
      return;
    }
    if (!/^(0|\+84)\d{8,10}$/.test(cleanedPhone)) {
      setErrorMessage('Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0909123456).');
      return;
    }
    if (!address.trim()) {
      setErrorMessage('Vui lòng nhập địa chỉ giao hàng chi tiết.');
      return;
    }

    const payload: OrderPayload = {
      customerName: customerName.trim() || 'Khách đặt nhanh trên Web',
      phone: phone.trim(),
      address: address.trim(),
      productName: product.name,
      variant: spiceLevel,
      quantity,
      totalPrice: formatVND(totalAmount),
      deliveryMethod,
      note: note.trim(),
    };

    setIsSubmitting(true);

    try {
      const trimmedWebhook = webhookUrl.trim();
      if (trimmedWebhook) {
        await fetch(trimmedWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
      } else {
        // Chế độ giả lập khi chủ shop chưa dán link Google Apps Script
        await new Promise((resolve) => setTimeout(resolve, 750));
      }
      setSubmittedOrder({ ...payload, orderCode: generateOrderCode() });
    } catch {
      setErrorMessage(
        'Kết nối tạm gián đoạn. Bạn vui lòng thử gửi lại hoặc bấm Chốt qua Zalo để được hỗ trợ ngay!'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/60 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[92vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-4 shrink-0 bg-stone-50/70">
          <div>
            <h2
              id="order-modal-title"
              className="text-lg font-bold text-stone-900 leading-tight"
            >
              {submittedOrder ? 'Đặt hàng thành công' : 'Đặt giao tận nơi'}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {submittedOrder
                ? `Mã đơn tham chiếu: ${submittedOrder.orderCode}`
                : 'Không cần thanh toán trước · Kiểm tra hàng mới trả tiền'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Đóng khung đặt hàng"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-5 py-5 flex-1">
          {submittedOrder ? (
            <div className="py-2 text-center">
              <div className="w-14 h-14 rounded-full bg-green-700/10 text-green-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <h3 className="mt-4 text-xl font-bold text-stone-900">
                Cảm ơn {submittedOrder.customerName}!
              </h3>
              <p className="mt-2 text-sm text-green-800 bg-green-50 border border-green-200/80 rounded-xl px-4 py-3 leading-relaxed font-medium">
                Shop đã nhận đơn và sẽ nhắn Zalo/gọi xác nhận phí ship trong 5 phút!
              </p>

              {/* Order Summary Receipt */}
              <div className="mt-5 text-left bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-2.5 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">Món đã chọn</span>
                  <span className="font-semibold text-stone-900 text-right">
                    {submittedOrder.productName}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">Số lượng & Vị</span>
                  <span className="text-stone-800 text-right tabular-nums">
                    {submittedOrder.quantity} phần · {submittedOrder.variant}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">Hình thức giao</span>
                  <span className="text-stone-800 text-right">
                    {submittedOrder.deliveryMethod}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">Người nhận</span>
                  <span className="text-stone-800 text-right">
                    {submittedOrder.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500 shrink-0">Địa chỉ</span>
                  <span className="text-stone-800 text-right">
                    {submittedOrder.address}
                  </span>
                </div>
                {submittedOrder.note && (
                  <div className="flex justify-between gap-3">
                    <span className="text-stone-500 shrink-0">Ghi chú</span>
                    <span className="text-stone-700 text-right italic">
                      {submittedOrder.note}
                    </span>
                  </div>
                )}
                <div className="pt-2.5 border-t border-stone-200 flex justify-between items-baseline">
                  <span className="font-medium text-stone-700">Tạm tính tiền hàng</span>
                  <span className="text-lg font-bold text-orange-600 tabular-nums">
                    {submittedOrder.totalPrice}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://zalo.me/${zaloPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0068FF] hover:bg-[#0054CC] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Nhắn Zalo ưu tiên giao gấp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Tiếp tục xem món
                </button>
              </div>
            </div>
          ) : (
            <form id="specialty-order-form" onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Product Strip */}
              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-stone-50 border border-stone-200">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover shrink-0 bg-stone-200"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-stone-500">{product.unit}</p>
                  <h3 className="text-sm font-bold text-stone-900 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm font-bold text-orange-600 mt-0.5 tabular-nums">
                    {formatVND(product.price)} / phần
                  </p>
                </div>
              </div>

              {/* Quantity + Subtotal */}
              <div className="flex items-center justify-between gap-4 py-2 border-b border-stone-100">
                <div>
                  <label className="block text-sm font-semibold text-stone-800">
                    Số lượng đặt
                  </label>
                  <span className="text-xs text-stone-500">
                    Tạm tính:{' '}
                    <strong className="text-orange-600 font-bold tabular-nums">
                      {formatVND(totalAmount)}
                    </strong>
                  </span>
                </div>

                <div className="inline-flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="w-10 h-10 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer disabled:opacity-40"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-stone-900 tabular-nums select-none">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(30, q + 1))}
                    aria-label="Tăng số lượng"
                    className="w-10 h-10 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <span className="block text-sm font-semibold text-stone-800 mb-2">
                  Phân loại độ cay
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {SPICE_OPTIONS.map((option) => {
                    const selected = spiceLevel === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSpiceLevel(option.value)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                          selected
                            ? 'border-green-700 bg-green-700/5 text-stone-900'
                            : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                        }`}
                      >
                        <div className="text-sm font-semibold flex items-center justify-between">
                          <span>{option.value}</span>
                          {selected && (
                            <span className="text-xs font-bold text-green-700">Đã chọn</span>
                          )}
                        </div>
                        <p className="text-xs text-stone-500 mt-0.5">{option.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Method */}
              <div>
                <span className="block text-sm font-semibold text-stone-800 mb-2">
                  Hình thức nhận hàng
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DELIVERY_OPTIONS.map((option) => {
                    const selected = deliveryMethod === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setDeliveryMethod(option.value)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                          selected
                            ? 'border-orange-600 bg-orange-50/70 text-stone-900'
                            : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                        }`}
                      >
                        <div className="text-sm font-semibold flex items-center gap-1.5">
                          <Truck
                            className={`w-4 h-4 shrink-0 ${
                              selected ? 'text-orange-600' : 'text-stone-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{option.value}</span>
                        </div>
                        <p className="text-xs text-stone-500 mt-1">{option.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    autoComplete="name"
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    Số điện thoại <span className="text-orange-600">*</span>
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0909 123 456"
                    autoComplete="tel"
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/15 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="block text-sm font-medium text-stone-700 mb-1"
                >
                  Địa chỉ giao hàng <span className="text-orange-600">*</span>
                </label>
                <input
                  id="order-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                  autoComplete="street-address"
                  className="w-full h-11 px-3.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/15"
                />
              </div>

              <div>
                <label
                  htmlFor="order-note"
                  className="block text-sm font-medium text-stone-700 mb-1"
                >
                  Ghi chú thêm (tùy chọn)
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao trước 17h, cắt sẵn chả, lấy thêm tắc..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/15 resize-none"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                >
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky Footer Submit Bar */}
        {!submittedOrder && (
          <div className="px-5 py-4 border-t border-stone-200 bg-stone-50/90 flex items-center justify-between gap-4 shrink-0">
            <div>
              <span className="block text-xs text-stone-500">Tổng tạm tính</span>
              <span className="text-lg font-bold text-orange-600 tabular-nums">
                {formatVND(totalAmount)}
              </span>
            </div>

            <button
              type="submit"
              form="specialty-order-form"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-green-700 hover:bg-green-800 active:bg-green-900 text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Đang gửi đơn...</span>
                </>
              ) : (
                <span>Xác Nhận Đặt Hàng</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
