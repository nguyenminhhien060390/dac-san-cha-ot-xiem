import { useState } from 'react';
import { MessageCircle, ShoppingBag, ThermometerSnowflake, Utensils } from 'lucide-react';
import { Product } from '../types';
import { formatVND } from '../data/products';

interface ProductCardProps {
  product: Product;
  zaloPhone: string;
  onZaloOrder: (product: Product) => void;
  onWebOrder: (product: Product) => void;
}

function ImageWithFallback({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 text-stone-500 p-4 text-center ${className ?? ''}`}
      >
        <Utensils className="w-7 h-7 mb-2 text-green-700/70" aria-hidden="true" />
        <span className="text-xs font-medium text-stone-600 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function ProductCard({
  product,
  zaloPhone,
  onZaloOrder,
  onWebOrder,
}: ProductCardProps) {
  const zaloHref = `https://zalo.me/${zaloPhone}`;
  const isHighlightAccent =
    product.highlightTag === 'Cay nồng' || product.highlightTag.startsWith('Tiết kiệm');

  return (
    <article className="group bg-white rounded-xl border border-stone-200/90 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-stone-300">
      {/* 4:3 Culinary Media Frame */}
      <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
        {product.comboImages && product.comboImages.length === 3 ? (
          <div className="grid grid-cols-2 grid-rows-2 gap-0.5 w-full h-full bg-stone-50">
            <div className="row-span-2 overflow-hidden">
              <ImageWithFallback
                src={product.comboImages[0]}
                alt={`${product.name} - Chả ớt xiêm xanh`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="overflow-hidden">
              <ImageWithFallback
                src={product.comboImages[1]}
                alt={`${product.name} - Bánh tráng phơi sương`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="overflow-hidden">
              <ImageWithFallback
                src={product.comboImages[2]}
                alt={`${product.name} - Muối tôm Tây Ninh`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        ) : product.comboImages && product.comboImages.length >= 4 ? (
          <div className="grid grid-cols-2 grid-rows-2 gap-0.5 w-full h-full bg-stone-50">
            {product.comboImages.slice(0, 4).map((imgSrc, idx) => (
              <div key={imgSrc} className="overflow-hidden">
                <ImageWithFallback
                  src={imgSrc}
                  alt={`${product.name} - Thành phần ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        ) : (
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>

      {/* Product Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-stone-500">
          <span
            className={`font-semibold ${
              isHighlightAccent ? 'text-orange-600' : 'text-green-700'
            }`}
          >
            {product.highlightTag}
          </span>
          <span aria-hidden="true" className="text-stone-300">
            ·
          </span>
          <span className="text-stone-600">{product.unit}</span>
        </div>

        {/* Title */}
        <h3 className="mt-2 text-lg font-semibold text-stone-900 leading-snug tracking-tight">
          {product.name}
        </h3>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline gap-2.5">
          <span className="text-xl font-bold text-orange-600 tabular-nums">
            {formatVND(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through tabular-nums">
              {formatVND(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Sensory Taste Description */}
        <p className="mt-3 text-sm text-stone-600 leading-relaxed">
          {product.tasteNotes}
        </p>

        {/* Storage & Freshness Guide */}
        <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-start gap-2 text-xs text-stone-500 leading-relaxed">
          <ThermometerSnowflake
            className="w-4 h-4 text-green-700/80 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong className="font-medium text-stone-700">Bảo quản:</strong> {product.storageGuide}
          </span>
        </div>

        {/* Dual Conversion Actions */}
        <div className="mt-5 pt-1 grid grid-cols-2 gap-2.5 mt-auto">
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onZaloOrder(product)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2.5 rounded-lg bg-[#0068FF] hover:bg-[#0054CC] active:bg-[#0047B3] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Chốt qua Zalo</span>
          </a>

          <button
            type="button"
            onClick={() => onWebOrder(product)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Đặt giao ngay</span>
          </button>
        </div>
      </div>
    </article>
  );
}
