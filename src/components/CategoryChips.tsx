import React, { useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { Category, Language } from '../types';

export interface CategoryChipItem {
  id: string;
  nameEn: string;
  nameAr: string;
  nameRu?: string;
  nameFr?: string;
}

const DEFAULT_RU_FR_LABELS: Record<string, { defaultEn: string; nameRu: string; nameFr: string }> = {
  'cat-night-dresses': { defaultEn: 'Night Dresses', nameRu: 'Ночные сорочки', nameFr: 'Robes & Nuisettes' },
  'cat-pajama-sets': { defaultEn: 'Pajama Sets', nameRu: 'Комплекты пижам', nameFr: 'Ensembles Pyjamas' },
  'cat-robes': { defaultEn: 'Robes & Kimonos', nameRu: 'Халаты и кимоно', nameFr: 'Peignoirs & Kimonos' },
  'cat-silk-nightwear': { defaultEn: 'Pure Silk Collection', nameRu: 'Натуральный шёлк', nameFr: 'Collection Soie Pure' },
  'cat-bridal': { defaultEn: 'Bridal Nightwear', nameRu: 'Свадебная линия', nameFr: 'Lingerie de Nuit Mariée' },
  'cat-sleep-sets': { defaultEn: 'Sleep & Cami Sets', nameRu: 'Комплекты с топами', nameFr: 'Ensembles Cami & Détente' },
  'cat-kids-sleepwear': { defaultEn: 'Curated Kids Collection', nameRu: 'Детская коллекция', nameFr: 'Collection Enfants' },
};

export function getLocalizedCategoryName(cat: Category, language: Language): string {
  if (language === 'ar') return cat.nameAr || cat.nameEn;

  const fallback = DEFAULT_RU_FR_LABELS[cat.id];
  const isUnmodifiedDefaultEn = fallback && cat.nameEn.trim() === fallback.defaultEn;

  if (language === 'ru') {
    return cat.nameRu || (isUnmodifiedDefaultEn ? fallback.nameRu : cat.nameEn);
  }
  if (language === 'fr') {
    return cat.nameFr || (isUnmodifiedDefaultEn ? fallback.nameFr : cat.nameEn);
  }
  return cat.nameEn;
}

interface CategoryChipsProps {
  categories?: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  isLoading?: boolean;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories: propCategories,
  selectedCategory,
  onSelectCategory,
  isLoading: propIsLoading,
}) => {
  const { language } = useLanguage();
  const { categories: storeCategories, isLoadingCatalog } = useStore();

  const sourceCategories = propCategories ?? storeCategories;
  const showSkeletons =
    (propIsLoading ?? isLoadingCatalog) && (!sourceCategories || sourceCategories.length === 0);

  const activeCategories = useMemo(() => {
    return (sourceCategories || [])
      .filter((cat) => cat.active !== false)
      .slice()
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  }, [sourceCategories]);

  const allLabel =
    language === 'ar'
      ? 'جميع ملابس النوم'
      : language === 'ru'
        ? 'Все модели'
        : language === 'fr'
          ? 'Tous les Vêtements de Nuit'
          : 'All Nightwear';

  return (
    <nav
      aria-label="Category filter"
      className="w-full bg-[var(--surface-lavender)] py-4 px-4 sm:px-6 md:px-12 transition-colors border-b border-[var(--line)]"
    >
      <div className="flex items-center gap-[10px] overflow-x-auto pb-1 scrollbar-none select-none scroll-smooth">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          aria-pressed={selectedCategory === 'all'}
          className={`h-[44px] rounded-[var(--radius-pill)] px-[18px] text-[14px] whitespace-nowrap shrink-0 transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-decor)] focus-visible:ring-offset-2 ${
            selectedCategory === 'all'
              ? 'bg-[var(--maroon-700)] text-[var(--text-on-maroon)] font-semibold shadow-xs border border-[var(--maroon-700)]'
              : 'bg-[var(--surface-card)] text-[var(--gold-text)] font-normal hover:bg-[var(--surface-page)] hover:border-[var(--maroon-700)] border border-[var(--line)]'
          }`}
        >
          {allLabel}
        </button>

        {showSkeletons ? (
          <>
            {[1, 2, 3, 4, 5].map((idx) => (
              <span
                key={`chip-skeleton-${idx}`}
                aria-hidden="true"
                className="h-[44px] w-32 rounded-[var(--radius-pill)] bg-[var(--surface-card)]/70 border border-[var(--line)] animate-pulse shrink-0"
              />
            ))}
          </>
        ) : (
          activeCategories.map((cat) => {
            const isActive = selectedCategory === cat.id || selectedCategory === cat.slug;
            const label = getLocalizedCategoryName(cat, language);

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isActive}
                className={`h-[44px] rounded-[var(--radius-pill)] px-[18px] text-[14px] whitespace-nowrap shrink-0 transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-decor)] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'bg-[var(--maroon-700)] text-[var(--text-on-maroon)] font-semibold shadow-xs border border-[var(--maroon-700)]'
                    : 'bg-[var(--surface-card)] text-[var(--gold-text)] font-normal hover:bg-[var(--surface-page)] hover:border-[var(--maroon-700)] border border-[var(--line)]'
                }`}
              >
                {label}
              </button>
            );
          })
        )}
      </div>
    </nav>
  );
};
