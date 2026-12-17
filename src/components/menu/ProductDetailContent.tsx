'use client';

import * as React from 'react';
import Image from 'next/image';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { tText } from '@/lib/i18n';
import { formatCurrency, cn } from '@/lib/utils';

interface ProductDetailContentProps {
    product: Product;
    restaurant: Restaurant;
}

export function ProductDetailContent({ product, restaurant }: ProductDetailContentProps) {
    const locale = useLanguageStore((s) => s.locale);
    const isAr = locale === 'ar';

    const variants = product.variants;
    const hasVariants = variants.length > 0;

    const [selectedId, setSelectedId] = React.useState<string | null>(() => {
        const pick =
            variants.find((v) => v.isDefault && v.isAvailable) ??
            variants.find((v) => v.isAvailable) ??
            variants[0];
        return pick?.id ?? null;
    });

    const selected = variants.find((v) => v.id === selectedId);

    const current =
        hasVariants && selected
            ? {
                price: selected.price,
                original: selected.originalPrice ?? null,
            }
            : {
                price: product.discountPrice ?? product.basePrice,
                original: product.discountPrice != null ? product.basePrice : null,
            };

    return (
        <div className="min-w-0 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--brand-surface-soft)]">
                <Image
                    src={product.imageUrl}
                    alt={tText(product.name, locale)}
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="object-cover"
                />
            </div>

            <p className="break-words text-sm leading-7 text-[var(--brand-text-muted)]">
                {tText(product.shortDescription, locale)}
            </p>

            {hasVariants && (
                <div className="space-y-2">
                    <p className="text-xs font-semibold text-[var(--brand-text-muted)]">
                        {isAr ? 'اختار الحجم' : 'Choose a size'}
                    </p>
                    <div role="radiogroup" className="flex flex-wrap gap-2">
                        {variants.map((v) => {
                            const active = v.id === selectedId;
                            return (
                                <button
                                    key={v.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    disabled={!v.isAvailable}
                                    onClick={() => setSelectedId(v.id)}
                                    className={cn(
                                        'flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                                        active
                                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-on-primary)]'
                                            : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:border-[var(--brand-primary)]/60'
                                    )}
                                >
                                    <span>{tText(v.name, locale)}</span>
                                    <span className="tabular-nums opacity-80">
                                        {formatCurrency(v.price, restaurant.currencySymbol, locale)}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="flex items-baseline gap-2">
                <p className="text-lg font-extrabold tabular-nums text-[var(--brand-primary)]">
                    {formatCurrency(current.price, restaurant.currencySymbol, locale)}
                </p>
                {current.original != null && (
                    <span className="text-xs tabular-nums text-[var(--brand-text-muted)] line-through">
                        {formatCurrency(current.original, restaurant.currencySymbol, locale)}
                    </span>
                )}
            </div>
        </div>
    );
}