import { Dispatch, type ReactElement, SetStateAction, useState } from '@lynx-js/react';
import { GENRES_FILTER, YEARS_FILTER } from '@fennex-sand/constants';
import { useSearchMovies } from '@fennex-sand/hooks';
import { API_KEY, RATING_LABELS } from '@/common/LX_constants';
import { t } from '@/i18n/i18n.js';
import { Filter } from './Filter/LX_Filter';
import { FilterCard } from './FilterCard/LX_FilterCard';
import { SearchBar } from './SearchBar/LX_SearchBar';
import styles from './filtersSection.module.scss';

interface FiltersSectionProps {
  genreFilter: number | undefined;
  yearFilter: number;
  ratingFilter: number;
  searchText: string;
  onFilterGenreChange: (activeIndex: number) => () => void;
  onFilterYearChange: (activeIndex: number) => () => void;
  onFilterRatingChange: (activeIndex: number) => () => void;
  onSearchTextChange: Dispatch<SetStateAction<string>>;
}

type FilterCardId = 'genre' | 'year' | 'rating';

export const FiltersSection = (props: FiltersSectionProps): ReactElement => {
  const { genreFilter, yearFilter, ratingFilter, searchText, onFilterGenreChange, onFilterYearChange, onFilterRatingChange, onSearchTextChange } =
    props;
  const [openCard, setOpenCard] = useState<FilterCardId | null>(null);

  const toggleCard = (id: FilterCardId) => () => setOpenCard(current => (current === id ? null : id));

  useSearchMovies(searchText, API_KEY);

  return (
    <>
      <SearchBar value={searchText} onChangeText={onSearchTextChange} />
      <view className={styles['filter-section']}>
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
      </view>
    </>
  );
};
