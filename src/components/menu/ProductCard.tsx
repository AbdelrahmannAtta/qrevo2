// 'use client';

// import Image from 'next/image';
// import type { Product, Restaurant } from '@/types';
// import { useLanguageStore } from '@/store/useLanguageStore';
// import { tText } from '@/lib/i18n';
// import { formatCurrency } from '@/lib/utils';
// import { Plus } from 'lucide-react';

// interface ProductCardProps {
//     product: Product;
//     restaurant: Restaurant;
//     onSelect: (product: Product) => void;
//     featured?: boolean;
// }

// export function ProductCard({
//     product,
//     restaurant,
//     onSelect,
//     featured = false,
// }: ProductCardProps) {
//     const locale = useLanguageStore((s) => s.locale);

//     const effectivePrice = product.discountPrice ?? product.basePrice;

//     return (
//         <button
//             type="button"
//             onClick={() => onSelect(product)}
//             dir="ltr"
//             className="
//         group flex w-full min-w-0
//         items-center gap-4
//         text-left outline-none
//         focus-visible:ring-2
//         focus-visible:ring-[#B18A50]
//         focus-visible:ring-offset-4
//         focus-visible:ring-offset-[#F8F6F1]
//         sm:gap-5
//       "
//         >
//             {/* Product Image - Left */}
//             <div
//                 className="
//           relative h-[108px] w-[108px]
//           flex-none overflow-hidden
//           rounded-sm bg-[#EAE5DC]
//           sm:h-[125px] sm:w-[125px]
//           lg:h-[135px] lg:w-[135px]
//         "
//             >
//                 <Image
//                     src={product.imageUrl}
//                     alt={tText(product.name, locale)}
//                     fill
//                     sizes="(max-width: 640px) 108px, 135px"
//                     className="
//             object-cover
//             transition-transform duration-700
//             ease-out
//             group-hover:scale-110
//           "
//                 />

//                 <div
//                     className="
//             pointer-events-none absolute inset-0
//             bg-black/[0.02]
//             transition-colors duration-300
//             group-hover:bg-black/10
//           "
//                 />
//             </div>

//             {/* Product Details - Right */}
//             <div
//                 dir={locale === 'ar' ? 'rtl' : 'ltr'}
//                 className="
//           flex min-w-0 flex-1
//           flex-col justify-center
//           text-start
//         "
//             >
//                 <div className="flex items-start justify-between gap-2">
//                     <h3
//                         className="
//               min-w-0
//               text-sm font-bold
//               leading-6 tracking-wide
//               text-[#25231F]
//               transition-colors duration-300
//               group-hover:text-[#9A7540]
//               sm:text-base
//             "
//                     >
//                         {tText(product.name, locale)}
//                     </h3>

//                     {featured && (
//                         <span
//                             className="
//                 shrink-0 rounded-sm
//                 border border-[#B18A50]/40
//                 px-1.5 py-0.5
//                 text-[8px] font-semibold
//                 uppercase tracking-widest
//                 text-[#9A7540]
//               "
//                         >
//                             Featured
//                         </span>
//                     )}
//                 </div>

//                 <p
//                     className="
//             mt-1.5 line-clamp-2
//             text-[11px] leading-[1.9]
//             text-[#858078]
//             sm:text-xs
//           "
//                 >
//                     {tText(product.shortDescription, locale)}
//                 </p>

//                 <div
//                     className="
//             mt-3 flex items-center
//             justify-between gap-3
//           "
//                 >
//                     <div className="flex flex-wrap items-baseline gap-2">
//                         <span
//                             className="
//                 whitespace-nowrap
//                 text-sm font-bold
//                 tabular-nums
//                 text-[#9A7540]
//                 sm:text-base
//               "
//                         >
//                             {formatCurrency(
//                                 effectivePrice,
//                                 restaurant.currencySymbol,
//                                 locale
//                             )}
//                         </span>

//                         {product.discountPrice != null && (
//                             <span
//                                 className="
//                   text-[10px]
//                   text-[#AAA39A]
//                   line-through
//                 "
//                             >
//                                 {formatCurrency(
//                                     product.basePrice,
//                                     restaurant.currencySymbol,
//                                     locale
//                                 )}
//                             </span>
//                         )}
//                     </div>

//                     <span
//                         className="
//               flex h-7 w-7 shrink-0
//               items-center justify-center
//               rounded-full
//               border border-[#B18A50]/40
//               text-[#9A7540]
//               transition-all duration-300
//               group-hover:border-[#9A7540]
//               group-hover:bg-[#9A7540]
//               group-hover:text-white
//               sm:h-8 sm:w-8
//             "
//                     >
//                         <Plus size={15} strokeWidth={1.5} />
//                     </span>
//                 </div>
//             </div>
//         </button>
//     );
// }


'use client';

import Image from 'next/image';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { tText } from '@/lib/i18n';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
    product: Product;
    restaurant: Restaurant;
    onSelect: (product: Product) => void;
}

export function ProductCard({
    product,
    restaurant,
    onSelect,
}: ProductCardProps) {
    const locale = useLanguageStore((s) => s.locale);
    const isAr = locale === 'ar';

    const availableVariants = product.variants.filter((v) => v.isAvailable);
    const hasVariants = availableVariants.length > 0;

    const currentPrice = product.discountPrice ?? product.basePrice;
    const strikePrice = product.discountPrice != null ? product.basePrice : null;

    const displayPrice = hasVariants
        ? Math.min(...availableVariants.map((v) => v.price))
        : currentPrice;

    return (
        <button
            type="button"
            onClick={() => onSelect(product)}
            dir={isAr ? 'rtl' : 'ltr'}
            className="
        flex w-full min-w-0 items-stretch
        min-h-[120px] overflow-hidden
        rounded-2xl
        bg-[var(--brand-surface)]
        text-start outline-none
        shadow-sm transition-shadow duration-300
        hover:shadow-md
        focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]
      "
        >
            {/* Product Image */}
            <div
                className="
          relative w-1/4 flex-none
          self-stretch
          bg-[var(--brand-border)]
        "
            >
                <Image
                    src={product.imageUrl}
                    alt={tText(product.name, locale)}
                    fill
                    sizes="25vw"
                    className="object-cover"
                />
            </div>

            {/* Name and Price */}
            <div
                className="
          flex min-w-0 flex-1 items-center
          justify-between gap-3 px-4 py-3
        "
            >
                <h3
                    className="
            min-w-0 line-clamp-2
            text-base font-semibold leading-6
            text-[var(--brand-text)]
          "
                >
                    {tText(product.name, locale)}
                </h3>

                <div className="flex flex-none flex-col items-end">
                    <span className="whitespace-nowrap text-sm font-bold tabular-nums text-[var(--brand-primary)]">
                        {hasVariants && (isAr ? 'يبدأ من ' : 'From ')}
                        {formatCurrency(displayPrice, restaurant.currencySymbol, locale)}
                    </span>

                    {strikePrice != null && !hasVariants && (
                        <span className="text-[10px] text-[var(--brand-text-muted)] line-through">
                            {formatCurrency(strikePrice, restaurant.currencySymbol, locale)}
                        </span>
                    )}
                </div>
            </div>
        </button>
    );
}