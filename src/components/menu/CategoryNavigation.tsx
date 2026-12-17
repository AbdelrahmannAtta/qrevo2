'use client';

import type { Category } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface CategoryNavigationProps {
  categories: Category[];
  activeCategoryId: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryNavigation({
  categories,
  activeCategoryId,
  onSelect,
}: CategoryNavigationProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const chipClass = (active: boolean) =>
    cn(
      'shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold leading-5 transition-colors cursor-pointer',
      active
        ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-on-primary)]'
        : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]'
    );

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-0 z-20 -mx-4 border-y border-[var(--brand-border)] bg-[var(--brand-bg)]/95 py-3 backdrop-blur-md sm:mx-0"
    >
      <div
        className="
          flex gap-2 overflow-x-auto
          snap-x snap-mandatory
          px-4 pb-1 sm:px-0
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        <button
          type="button"
          onClick={() => onSelect('all')}
          className={chipClass(activeCategoryId === 'all')}
        >
          {dict.menu.allCategories}
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            className={chipClass(activeCategoryId === cat.id)}
          >
            {tText(cat.name, locale)}
          </button>
        ))}
      </div>
    </nav>
  );
}