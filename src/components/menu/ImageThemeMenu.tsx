'use client';

import * as React from 'react';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { tText } from '@/lib/i18n';
import { formatCurrency } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';

const SERIF = "'Cormorant Garamond', 'Playfair Display', Georgia, serif";

interface ImageThemeMenuProps {
  products: Product[];
  restaurant: Restaurant;
  title?: string;
}

export function ImageThemeMenu({ products, restaurant, title = 'MENU' }: ImageThemeMenuProps) {
  const locale = useLanguageStore((s) => s.locale);
  const isAr = locale === 'ar';

  const [bgUrl, setBgUrl] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<Product | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // تنظيف الذاكرة لما الصورة تتغير
  React.useEffect(() => {
    return () => {
      if (bgUrl) URL.revokeObjectURL(bgUrl);
    };
  }, [bgUrl]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBgUrl(URL.createObjectURL(file));
    e.target.value = '';
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0A08]">
      {/* الباك جراوند المرفوع */}
      {bgUrl && (
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgUrl})` }}
        />
      )}

      {/* طبقة تعتيم عشان النص يبان */}
      <div aria-hidden className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-12">
        {/* الهيدر + زرار الرفع */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-4xl tracking-[0.2em] text-[#D4B67E]"
            style={{ fontFamily: SERIF }}
          >
            {title}
          </h1>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 rounded-md border border-[#D4B67E]/50 px-4 py-2 text-sm text-[#D4B67E] transition-colors hover:bg-[#D4B67E]/10"
          >
            <Upload size={16} strokeWidth={1.5} />
            {bgUrl ? (isAr ? 'تغيير الخلفية' : 'Change background') : (isAr ? 'رفع خلفية' : 'Upload background')}
          </button>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
          />
        </div>

        {/* الأطباق: نص بس */}
        <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {products.map((product) => {
            const name = tText(product.name, locale);
            const price = product.discountPrice ?? product.basePrice;

            return (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="group w-full text-start outline-none focus-visible:ring-1 focus-visible:ring-[#D4B67E]"
                >
                  <h3
                    className={`text-lg text-[#D4B67E] transition-colors group-hover:text-[#E6CC94] ${
                      isAr ? '' : 'uppercase tracking-[0.12em]'
                    }`}
                    style={{ fontFamily: SERIF }}
                  >
                    {name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#B8B2A7]">
                    {tText(product.shortDescription, locale)}
                  </p>

                  <p
                    className="mt-1 text-[#D4B67E] tabular-nums"
                    style={{ fontFamily: SERIF }}
                  >
                    {formatCurrency(price, restaurant.currencySymbol, locale)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* تفاصيل الصنف */}
      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? tText(selected.name, locale) : undefined}
        closeAriaLabel={isAr ? 'إغلاق' : 'Close'}
        size="md"
      >
        {selected && (
          <div className="min-w-0 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#2A2118]">
              <Image
                src={selected.imageUrl}
                alt={tText(selected.name, locale)}
                fill
                sizes="(max-width: 640px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <p className="break-words text-sm leading-7 text-[#A8A096]">
              {tText(selected.shortDescription, locale)}
            </p>
            <p className="text-lg font-bold tabular-nums text-[#D4B67E]">
              {formatCurrency(
                selected.discountPrice ?? selected.basePrice,
                restaurant.currencySymbol,
                locale
              )}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}