export * from './common';
export * from './restaurant';
export * from './menu';
export * from './cart';
export * from './order';
export * from './customer';
export * from './loyalty';
export interface ProductVariant {
    id: string;
    name: { ar: string; en: string };
    price: number;
    discountPrice?: number | null;
}

export interface Product {
    id: string;
    name: { ar: string; en: string };
    shortDescription: { ar: string; en: string };
    ingredients: { ar: string; en: string }[];
    categoryId: string;
    imageUrl: string;
    basePrice: number;
    discountPrice?: number | null;   // ← ده الناقص
    variants?: ProductVariant[];
    // ... أي حقول تانية عندك
}