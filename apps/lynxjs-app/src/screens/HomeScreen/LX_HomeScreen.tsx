import { type ReactElement, useEffect, useState } from '@lynx-js/react';
import { useMovieStore } from '@fennex-sand/hooks';
import classNames from 'classnames';
import { useShallow } from 'zustand/react/shallow';
import { IS_ANDROID, RATING_THRESHOLDS } from '@/common/LX_constants.js';
import { type SortMode, sortMovies } from '@/common/LX_sort';
import { FiltersSection } from '@/components/Filters/LX_FiltersSection';
import { Header } from '@/components/Header/LX_Header';
import { MenuCurtain } from '@/components/MenuCurtain/LX_MenuCurtain';
import { MovieCard } from '@/components/MovieCard/LX_MovieCard.jsx';
import { EmptySearchResult } from '@/components/atoms/EmptySearchResult/EmptySearchResult';
import { PageView } from '@/components/index.js';
import { useMoviesList } from '@/hooks/LX_useMoviesList.js';
import { t } from '@/i18n/i18n.js';
import styles from './homeScreen.module.scss';

export function HomeScreen(): ReactElement {
  const [firstLoad, setFirstLoad] = useState(true);
  const [filterChanged, setFilterChanged] = useState(false);
  const [forceRefresh, setForceRefresh] = useState(false);
  const [genreFilter, setGenreFilter] = useState(0);
  const [yearFilter, setYearFilter] = useState(3);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortMode, setSortMode] = useState<SortMode>('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');

  const { moviesList, searchResults, isLoading } = useMovieStore(
    useShallow(state => ({
      moviesList: state.moviesList,
      searchResults: state.searchResults,
      isLoading: state.isLoading,
    })),
  );

  const [isOffline] = useMoviesList(currentPage, yearFilter, genreFilter, forceRefresh);

  useEffect(() => {
    if (forceRefresh && !isLoading) {
      setForceRefresh(false);
    }
  }, [forceRefresh, isLoading]);

  const onFilterGenreChange = (activeIndex: number) => () => {
    if (activeIndex !== genreFilter) {
      setFilterChanged(true);
      if (forceRefresh) {
        setForceRefresh(false);
      }
    }
    setGenreFilter(activeIndex);
  };

  const onFilterYearChange = (activeIndex: number) => () => {
    if (activeIndex !== yearFilter) {
      setFilterChanged(true);
      if (forceRefresh) {
        setForceRefresh(false);
      }
    }
    setYearFilter(activeIndex);
  };

  const onFilterRatingChange = (activeIndex: number) => () => setRatingFilter(activeIndex);

  const hasSearchText = searchText.trim().length > 0;
  const minRating = RATING_THRESHOLDS[ratingFilter];
  const sourceMovies = hasSearchText ? searchResults : moviesList;
  const ratedMovies = minRating > 0 ? sourceMovies.filter(movie => movie.vote_average >= minRating) : sourceMovies;
  const moviesToDisplay = sortMovies(ratedMovies, sortMode);
  const showEmptySearchState = (hasSearchText || minRating > 0) && moviesToDisplay.length === 0 && !isLoading;
  const isButtonDisabled = isLoading || (!filterChanged && !hasSearchText);

  const cacheSize = !filterChanged && moviesList.length > 0 ? ` (${moviesList.length})` : '';

  return (
    <PageView>
      <view className={styles['main-container-layout']}>
        {isOffline && (
          <view className={styles['offline-container']}>
            <text className={styles['offline-text']}>You are offline. Please check your internet connection.</text>
          </view>
        )}
        <view className={styles['main-content']}>
          <view>
            <Header />
            <MenuCurtain />
            <FiltersSection
              genreFilter={genreFilter}
              yearFilter={yearFilter}
              ratingFilter={ratingFilter}
              sortMode={sortMode}
              onSortChange={setSortMode}
              searchText={searchText}
              onFilterGenreChange={onFilterGenreChange}
              onFilterYearChange={onFilterYearChange}
              onFilterRatingChange={onFilterRatingChange}
              onSearchTextChange={setSearchText}
            />
          </view>
          <view className={styles['movie-list']}>
            <list
              className={styles['list-container-style']}
              list-type='single'
              span-count={1}
              scroll-orientation='vertical'
              initial-scroll-index={1}
              scroll-event-throttle={32}
              lower-threshold-item-count={1}
              bounces={false}
              bindscrolltolower={() => !isLoading && !hasSearchText && increaseCurrentPage()}>
              {moviesToDisplay.map((movie, index) => (
                <MovieCard movie={movie} index={index} />
              ))}
            </list>
            {showEmptySearchState && <EmptySearchResult />}
          </view>

          <view
            className={classNames(styles['recommend-button'], { [styles['recommend-button-disabled']]: isButtonDisabled })}
            bindtap={fetchCleanList}>
            <text className={classNames(styles['button-text'], { [styles['button-text-disabled']]: isButtonDisabled })}>
              {isLoading ? 'Loading...' : filterChanged ? t('apply_filters') : t('get_movies') + cacheSize}
            </text>
          </view>
        </view>
      </view>
    </PageView>
  );

  function increaseCurrentPage(): void {
    if (isLoading) {
      return;
    }
    // Note: there is a bug in "bindscrolltolower", useMoviesList is called anyway on page loading, so we want to avoid incrementing the counter on the first call
    if (firstLoad) {
      setFirstLoad(false);
      return;
    }
    setCurrentPage(prev => prev + 1);
  }

  function fetchCleanList(): void {
    setFilterChanged(false);
    setCurrentPage(1);
    setForceRefresh(true);
  }
}
