import { Dispatch, type ReactElement, SetStateAction, useState } from '@lynx-js/react';
import { GENRES_FILTER, YEARS_FILTER } from '@fennex-sand/constants';
import { useSearchMovies } from '@fennex-sand/hooks';
import { API_KEY, RATING_LABELS } from '@/common/LX_constants';
import type { SortMode } from '@/common/LX_sort';
import { t } from '@/i18n/i18n.js';
import { Filter } from './Filter/LX_Filter';
import { FilterCard } from './FilterCard/LX_FilterCard';
import { SearchBar } from './SearchBar/LX_SearchBar';
import { SortButton } from './SortButton/LX_SortButton';
import styles from './filtersSection.module.scss';

interface FiltersSectionProps {
  genreFilter: number | undefined;
  yearFilter: number;
  ratingFilter: number;
  searchText: string;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
  onFilterGenreChange: (activeIndex: number) => () => void;
  onFilterYearChange: (activeIndex: number) => () => void;
  onFilterRatingChange: (activeIndex: number) => () => void;
  onSearchTextChange: Dispatch<SetStateAction<string>>;
}

type FilterCardId = 'genre' | 'year' | 'rating';

export const FiltersSection = (props: FiltersSectionProps): ReactElement => {
  const {
    genreFilter,
    yearFilter,
    ratingFilter,
    searchText,
    sortMode,
    onSortChange,
    onFilterGenreChange,
    onFilterYearChange,
    onFilterRatingChange,
    onSearchTextChange,
  } = props;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [openCard, setOpenCard] = useState<FilterCardId | null>(null);

  const toggleCard = (id: FilterCardId) => () => setOpenCard(current => (current === id ? null : id));

  const filtersSummary = [GENRES_FILTER[genreFilter ?? 0], YEARS_FILTER[yearFilter], RATING_LABELS[ratingFilter]].join(' · ');

  useSearchMovies(searchText, API_KEY);

  return (
    <>
      <view className={styles['search-row']}>
        <SearchBar value={searchText} onChangeText={onSearchTextChange} />
        <SortButton sortMode={sortMode} onSortChange={onSortChange} />
      </view>
      <view className={styles['filter-section']}>
        <FilterCard title={t('filters')} summary={filtersSummary} expanded={filtersOpen} isParent onToggle={() => setFiltersOpen(open => !open)}>
          <FilterCard title={t('genre')} summary={GENRES_FILTER[genreFilter ?? 0]} expanded={openCard === 'genre'} onToggle={toggleCard('genre')}>
            <Filter currentSelection={genreFilter} filters={GENRES_FILTER} onFilterChange={onFilterGenreChange} />
          </FilterCard>
          <FilterCard title={t('year')} summary={YEARS_FILTER[yearFilter]} expanded={openCard === 'year'} onToggle={toggleCard('year')}>
            <view className={styles['filter-options-year']}>
              <Filter currentSelection={yearFilter} filters={YEARS_FILTER} onFilterChange={onFilterYearChange} />
            </view>
          </FilterCard>
          <FilterCard title={t('rating')} summary={RATING_LABELS[ratingFilter]} expanded={openCard === 'rating'} onToggle={toggleCard('rating')}>
            <Filter currentSelection={ratingFilter} filters={[...RATING_LABELS]} onFilterChange={onFilterRatingChange} />
          </FilterCard>
        </FilterCard>
      </view>
    </>
  );
};
