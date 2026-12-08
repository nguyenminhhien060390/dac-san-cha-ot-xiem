/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Clock,
  Flame,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { Product, ProductCategory } from './types';
import { CATEGORY_TABS, HERO_IMAGE, PRODUCTS, formatVND } from './data/products';
import { ProductCard } from './components/ProductCard';
import { OrderModal } from './components/OrderModal';
import { FoodSafetySection } from './components/FoodSafetySection';
import { Toast } from './components/Toast';

// ============================================================================
// CẤU HÌNH NHANH CHO CHỦ SHOP (Thay đổi 3 thông số dưới đây để dùng ngay)
// ============================================================================
const ZALO_PHONE = '0989673451';
const HOTLINE_DISPLAY = '0989673451';
const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyZa9cuRvyh_H-Urj9pUGS4neffullvobaCMnWOghVbMKQO18biKuDIY7pgLPxPBNlR/exec';

const TRUST_BADGES = [
  {
    icon: Flame,
    title: 'Tuyển chọn tận lò uy tín',
    desc: 'Lò chả Quy Nhơn, Đà Nẵng & bánh tráng Trảng Bàng chính gốc',
  },
  {
    icon: ShieldCheck,
    title: 'Đầy đủ giấy chứng nhận ATTP',
    desc: 'Nguồn gốc minh bạch, kiểm nghiệm định kỳ rõ ràng',
  },
  {
    icon: PackageCheck,
    title: 'Không hàn the · Hút chân không',
    desc: 'Quết thịt nóng tự nhiên, bảo quản sạch sẽ dễ mang biếu',
  },
  {
    icon: Truck,
    title: 'Giao hỏa tốc 2H nội thành',
    desc: 'Giữ tươi ngon trong ngày, hỗ trợ ship COD đi tỉnh',
  },
];

const ORDER_STEPS = [
  {
    step: '01.',
    title: 'Chọn món chuẩn vị',
    desc: 'Xem thực đơn Chả ớt xiêm xanh, Bánh tráng phơi sương, Muối tôm hoặc chọn Combo lai rai tiết kiệm.',
  },
  {
    step: '02.',
    title: 'Chốt nhanh Zalo hoặc Đặt trên Web',
    desc: 'Bấm "Chốt qua Zalo" để copy sẵn tên món gửi shop, hoặc bấm "Đặt giao ngay" để điền địa chỉ nhận trong 30 giây.',
  },
  {
    step: '03.',
    title: 'Xác nhận trong 5 phút & Giao tận tay',
    desc: 'Shop nhắn Zalo hoặc gọi báo phí ship rõ ràng. Nội thành giao hỏa tốc 2H; đi tỉnh hút chân không kèm đá gel, kiểm hàng mới thanh toán.',
  },
];

async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback below if Clipboard API is restricted by iframe policy
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);

  const [toastState, setToastState] = useState<{
    message: string | null;
    preview: string | null;
  }>({ message: null, preview: null });
  const toastTimerRef = useRef<number | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    return {
      all: PRODUCTS.length,
      cha: PRODUCTS.filter((p) => p.category === 'cha').length,
      'banh-trang': PRODUCTS.filter((p) => p.category === 'banh-trang').length,
      combo: PRODUCTS.filter((p) => p.category === 'combo').length,
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleZaloOrder = useCallback((product: Product) => {
    const formattedPrice = formatVND(product.price);
    const orderText = `Chào shop, mình muốn đặt: ${product.name} - Giá ${formattedPrice}`;
    void copyTextToClipboard(orderText);

    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToastState({
      message: 'Đã copy tên món! Đang mở Zalo để bạn dán và gửi...',
      preview: orderText,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState({ message: null, preview: null });
    }, 5200);
  }, []);

  const scrollToCatalog = (category?: ProductCategory) => {
    if (category) setActiveCategory(category);
    setIsMobileMenuOpen(false);
    const el = document.getElementById('thuc-don');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const phoneHref = `tel:${ZALO_PHONE}`;
  const zaloHref = `https://zalo.me/${ZALO_PHONE}`;

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      {/* Top Bar Contract: Single-row 3-zone Header */}
      <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-sm border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-green-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
          >
            Đặc Sản Xanh
            <span className="hidden xl:inline font-sans text-sm font-medium text-stone-500 ml-2">
              — Chuẩn Vị Gốc
            </span>
          </a>

          {/* Zone 2: 4 Clean Single-line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            <button
              type="button"
              onClick={() => scrollToCatalog('all')}
              className="hover:text-green-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Thực Đơn
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('combo')}
              className="hover:text-green-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Combo Tiết Kiệm
            </button>
            <a
              href="#cam-ket-attp"
              className="hover:text-green-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cam Kết ATTP
            </a>
            <a
              href="#cach-dat-hang"
              className="hover:text-green-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cách Đặt Hàng
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center shrink-0">
            <a
              href={phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{HOTLINE_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
              className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1 shadow-md">
            <button
              type="button"
              onClick={() => scrollToCatalog('all')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Thực Đơn
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('combo')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Combo Tiết Kiệm
            </button>
            <a
              href="#cam-ket-attp"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Cam Kết ATTP
            </a>
            <a
              href="#cach-dat-hang"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Cách Đặt Hàng
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Hero Editorial Copy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold text-green-700 tracking-wide">
                  Đặc Sản Xanh — Chuẩn Vị Gốc · Hàng mới mỗi sáng · Giao hỏa tốc 2H
                </p>

                <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-stone-900 leading-[1.16] tracking-tight [text-wrap:balance]">
                  Chả Ớt Xiêm Xanh &amp; Bánh Tráng Tây Ninh — Tuyển Chọn Tận Lò
                </h1>

                <p className="mt-4 text-base text-stone-600 leading-relaxed max-w-xl">
                  Thưởng thức vị cay thanh thơm nồng từ trái ớt xiêm xanh tươi quết cùng thịt nạc nóng không hàn the, hòa quyện bánh tráng phơi sương dẻo mềm và muối tôm rang tay đậm đà. Đặt trực tiếp, giao nóng hổi trong 2 giờ.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('all')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                  >
                    <span>Xem Thực Đơn &amp; Bảng Giá</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                  >
                    <MessageCircle className="w-4 h-4 text-[#0068FF] shrink-0" aria-hidden="true" />
                    <span>Tư vấn nhanh Zalo</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-stone-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-green-700 shrink-0" aria-hidden="true" />
                    <span>Mẻ mới mỗi sáng 07:00 – 21:00</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-stone-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                    <span>Giao hỏa tốc nội thành &amp; Ship COD toàn quốc</span>
                  </span>
                </div>
              </div>

              {/* Hero Culinary Photography */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-stone-200 border border-stone-200/80">
                  {heroImageError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-green-900/10 to-orange-600/10 p-8 text-center">
                      <Sparkles className="w-8 h-8 text-green-700 mb-2" aria-hidden="true" />
                      <p className="font-display text-lg font-bold text-stone-800">
                        Chả Ớt Xiêm Xanh &amp; Bánh Tráng Tây Ninh
                      </p>
                      <p className="text-sm text-stone-600 mt-1">Hàng mới mỗi sáng · Giao hỏa tốc 2H</p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE}
                      alt="Mâm đặc sản Chả ớt xiêm xanh gói lá chuối, Bánh tráng phơi sương Tây Ninh và Muối tôm rang tay"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageError(true)}
                      className="w-full h-full object-cover aspect-[16/10] lg:aspect-auto"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/75 via-stone-950/30 to-transparent px-5 py-4">
                    <p className="text-xs sm:text-sm font-medium text-stone-100">
                      Mẻ sáng hôm nay đã sẵn sàng — Hút chân không sạch sẽ, giữ trọn độ dai giòn chuẩn vị lò.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Trust Badges Strip */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200/80 border border-stone-200/90 rounded-xl overflow-hidden">
              {TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.title} className="bg-white p-4 sm:p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-green-700/10 text-green-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-sans text-sm font-semibold text-stone-900 leading-snug">
                        {badge.title}
                      </h2>
                      <p className="mt-1 text-xs text-stone-500 leading-relaxed">
                        {badge.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Product Catalog & Combo Section */}
        <section
          id="thuc-don"
          className="py-14 sm:py-18 border-t border-stone-200/80 bg-stone-50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-orange-600 tracking-wide">
                  Thực đơn &amp; Bảng giá hôm nay
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-stone-900 leading-tight [text-wrap:balance]">
                  Đặc sản tuyển chọn tận lò
                </h2>
                <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-xl">
                  Chọn món yêu thích rồi bấm <strong className="font-semibold text-stone-800">Chốt qua Zalo</strong> để nhắn trực tiếp hoặc <strong className="font-semibold text-stone-800">Đặt giao ngay</strong> trên web.
                </p>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                id="combo-tiet-kiem"
                role="tablist"
                aria-label="Lọc danh mục đặc sản"
                className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-xl overflow-x-auto max-w-full"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green-700 ${
                        isActive
                          ? 'bg-white text-green-800 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`ml-1.5 text-xs tabular-nums ${
                          isActive ? 'text-green-700/80' : 'text-stone-400'
                        }`}
                      >
                        ({categoryCounts[tab.id]})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  zaloPhone={ZALO_PHONE}
                  onZaloOrder={handleZaloOrder}
                  onWebOrder={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Food Safety & Origin Certificate Section */}
        <FoodSafetySection />

        {/* Ordering Guide Section */}
        <section
          id="cach-dat-hang"
          className="py-16 sm:py-20 border-t border-stone-200/80 bg-stone-50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-green-700 tracking-wide">
                Đặt đơn gọn nhẹ · Không cần tạo tài khoản
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-stone-900 leading-tight [text-wrap:balance]">
                3 bước nhận đặc sản tươi ngon tại nhà
              </h2>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ORDER_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-stone-200/90 p-6"
                >
                  <span className="font-display text-2xl font-bold text-orange-600 tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Grounded Footer */}
      <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white">
                Đặc Sản Xanh — Chuẩn Vị Gốc
              </p>
              <p className="mt-2.5 text-sm text-stone-400 leading-relaxed max-w-sm">
                Chuyên tuyển chọn Chả Ớt Xiêm Xanh và Bánh Tráng Phơi Sương Tây Ninh tận lò uy tín. Hàng mới mỗi sáng, giao hỏa tốc giữ trọn hương vị truyền thống.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <p className="font-semibold text-white">Liên hệ đặt hàng nhanh</p>
              <p>
                Hotline / Zalo:{' '}
                <a
                  href={phoneHref}
                  className="text-orange-400 hover:text-orange-300 font-semibold tabular-nums"
                >
                  {HOTLINE_DISPLAY}
                </a>
              </p>
              <p className="text-stone-400">Giờ hoạt động: 07:00 – 21:00 (Thứ 2 – Chủ Nhật)</p>
              <p className="text-stone-400">Giao hỏa tốc nội thành 2H · Ship COD toàn quốc</p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2.5">
              <a
                href={zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0068FF] hover:bg-[#0054CC] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat Zalo Ngay</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-green-400" aria-hidden="true" />
                <span>Gọi {HOTLINE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} Đặc Sản Xanh - Chuẩn Vị Gốc. Trang giới thiệu sản phẩm đặc sản Việt.</p>
            <p>Không hàn the · Không chất bảo quản · Kiểm hàng trước khi thanh toán</p>
          </div>
        </div>
      </footer>

      {/* Mobile-First Floating Bottom Bar (<= 15% mobile viewport height) */}
      <div
        role="region"
        aria-label="Liên hệ chốt đơn nhanh"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-stone-200 px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-orange-600 active:bg-orange-700 text-white text-sm font-bold whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Gọi Hỏa Tốc</span>
          </a>
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[#0068FF] active:bg-[#0054CC] text-white text-sm font-bold whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Chat Zalo Ngay</span>
          </a>
        </div>
      </div>

      {/* Order Form Modal (Google Sheets + Gmail Webhook) */}
      <OrderModal
        product={selectedProduct}
        zaloPhone={ZALO_PHONE}
        webhookUrl={GOOGLE_SHEET_WEBHOOK_URL}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Clipboard Copy Toast */}
      <Toast
        message={toastState.message}
        copiedPreview={toastState.preview}
        onClose={() => setToastState({ message: null, preview: null })}
      />
    </div>
  );
}
