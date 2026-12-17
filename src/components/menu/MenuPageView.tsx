'use client';

import * as React from 'react';
import { SearchX, UtensilsCrossed } from 'lucide-react';
import type { Product, Restaurant, Table } from '@/types';
import { useMenuQuery } from '@/hooks/useMenuQuery';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { MenuSkeletonGrid } from '@/components/ui/Skeleton';
import { Modal } from '@/components/ui/Modal';
import { RestaurantHeroInfo } from './RestaurantHeroInfo';
import { SearchBar } from './SearchBar';
import { CategoryNavigation } from './CategoryNavigation';
import { ProductGrid } from './ProductGrid';
import { ProductDetailContent } from './ProductDetailContent';
// import { LoyaltySummary } from '@/components/loyalty/LoyaltySummary';

interface MenuPageViewProps {
  restaurant: Restaurant;
  table: Table | null;
}

export function MenuPageView({ restaurant, table }: MenuPageViewProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const { data: menu, isLoading, isError, refetch } = useMenuQuery(restaurant.id);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategoryId, setActiveCategoryId] = React.useState('all');
  const [modalProduct, setModalProduct] = React.useState<Product | null>(null);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim()) setActiveCategoryId('all');
  };

  const handleCategorySelect = (catId: string) => {
    setActiveCategoryId(catId);
  };

  const filteredProducts = React.useMemo(() => {
    if (!menu) return [];
    const q = searchQuery.trim().toLowerCase();

    return menu.products.filter((p) => {
      const matchesCat =
        activeCategoryId === 'all' || p.categoryId === activeCategoryId;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        p.name.ar,
        p.name.en,
        p.shortDescription.ar,
        p.shortDescription.en,
        ...p.ingredients.flatMap((i) => [i.ar, i.en]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [menu, activeCategoryId, searchQuery]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <RestaurantHeroInfo restaurant={restaurant} table={table} />
        <MenuSkeletonGrid />
      </div>
    );
  }

  if (isError || !menu) {
    return (
      <ErrorState
        title={dict.entry.networkErrorTitle}
        description={dict.entry.networkErrorDesc}
        onRetry={() => refetch()}
        retryLabel={dict.common.retry}
      />
    );
  }

  const isSearching = searchQuery.trim().length > 0;
  const activeCategory = menu.categories.find((category) => category.id === activeCategoryId);

  return (
    <div className="space-y-7 sm:space-y-9">
      <RestaurantHeroInfo restaurant={restaurant} table={table} />

      {/* {restaurant.loyaltyEnabled && <LoyaltySummary restaurant={restaurant} />} */}

      <section className="space-y-5">
        <div className="space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            resultsCount={isSearching ? filteredProducts.length : undefined}
          />
          <CategoryNavigation
            categories={menu.categories}
            activeCategoryId={activeCategoryId}
            onSelect={handleCategorySelect}
          />
        </div>

        <div className="flex flex-col items-center gap-2 border-b border-[var(--brand-border)] pb-5 text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--brand-primary)]/60 sm:w-12" />
            <p
              className={`text-xl text-[var(--brand-primary)] sm:text-2xl ${locale === 'ar' ? 'font-semibold' : 'font-medium italic tracking-wide'
                }`}
            >
              {locale === 'ar' ? 'قائمة الطعام' : 'The Menu'}
            </p>
            <span className="h-px w-8 bg-[var(--brand-primary)]/60 sm:w-12" />
          </div>

          <h2 className="text-2xl font-extrabold text-[var(--brand-text)] sm:text-3xl">
            {isSearching
              ? dict.menu.searchResults
              : activeCategoryId === 'all'
                ? (locale === 'ar' ? 'أطباقنا' : 'All dishes')
                : tText(activeCategory?.name, locale)}
          </h2>

          <span className="text-xs tabular-nums text-[var(--brand-text-muted)]">
            {filteredProducts.length} {locale === 'ar' ? 'صنف' : 'items'}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={
              isSearching ? (
                <SearchX className="h-7 w-7" />
              ) : (
                <UtensilsCrossed className="h-7 w-7" />
              )
            }
            title={
              isSearching
                ? dict.menu.emptySearchTitle
                : dict.menu.emptyCategoryTitle
            }
            description={
              isSearching
                ? dict.menu.emptySearchDesc
                : dict.menu.emptyCategoryDesc
            }
            action={
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategoryId('all');
                }}
                className="min-h-10 rounded-md border border-[var(--brand-border)] px-4 text-sm font-semibold text-[var(--brand-text)]"
              >
                {isSearching ? dict.menu.clearSearch : dict.menu.allCategories}
              </button>
            }
          />
        ) : (
          <ProductGrid
            products={filteredProducts}
            restaurant={restaurant}
            onSelect={setModalProduct}
          />
        )}
      </section>

      <Modal
        isOpen={Boolean(modalProduct)}
        onClose={() => setModalProduct(null)}
        title={modalProduct ? tText(modalProduct.name, locale) : undefined}
        closeAriaLabel={dict.common.close}
        size="md"
      >
        {modalProduct && (
          <ProductDetailContent
            key={modalProduct.id}
            product={modalProduct}
            restaurant={restaurant}
          />
        )}
      </Modal>
    </div>
  );
}