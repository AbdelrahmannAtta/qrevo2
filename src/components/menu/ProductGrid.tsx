
// 'use client';

// import type { Product, Restaurant } from '@/types';
// import { ProductCard } from './ProductCard';

// interface ProductGridProps {
//     products: Product[];
//     restaurant: Restaurant;
//     onSelect: (product: Product) => void;
// }

// export function ProductGrid({
//     products,
//     restaurant,
//     onSelect,
// }: ProductGridProps) {
//     return (
//         <div
//             className="
//         grid grid-cols-1
//         gap-x-5 gap-y-7
//         md:grid-cols-2
//         xl:grid-cols-3
//         xl:gap-x-8
//       "
//         >
//             {products.map((product, index) => (
//                 <div
//                     key={product.id}
//                     className="
//             relative min-w-0
//             border-b border-[#D6A51F]/20 pb-5
//             xl:border-b-0
//             xl:pb-0
//             [&:nth-child(3n+2)]:xl:border-x
//             [&:nth-child(3n+2)]:xl:border-[#D6A51F]/35
//             [&:nth-child(3n+2)]:xl:px-6
//           "
//                 >
//                     <ProductCard
//                         product={product}
//                         restaurant={restaurant}
//                         onSelect={onSelect}
//                         featured={index % 4 === 1}
//                     />
//                 </div>
//             ))}
//         </div>
//     );
// }

'use client';

import type { Product, Restaurant } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
    products: Product[];
    restaurant: Restaurant;
    onSelect: (product: Product) => void;
}

export function ProductGrid({
    products,
    restaurant,
    onSelect,
}: ProductGridProps) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    restaurant={restaurant}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}