import { useEffect, useState } from '@lynx-js/react';
import { useMovieStore } from '@fennex-sand/hooks';
import { useShallow } from 'zustand/react/shallow';
import { API_KEY, IMDB_CHUNK_SIZE } from '@/common/LX_constants.js';

export function useMoviesList(currentPage: number, yearFilter: number, genreFilter: number, forceRefresh: boolean): [boolean, boolean] {
  const { getMovies, error, moviesList } = useMovieStore(
    useShallow(state => ({
      getMovies: state.getMovies,
      error: state.error,
      moviesList: state.moviesList,
    })),
  );
  const [previousMoviesLength, setPreviousMoviesLength] = useState(0);
  const [hasMoreData, setHasMoreData] = useState(true);

  useEffect(() => {
    setPreviousMoviesLength(moviesList?.length ?? 0);
    getMovies(API_KEY, currentPage, yearFilter, genreFilter);
  }, [getMovies, currentPage, forceRefresh]);

  useEffect(() => {
    const currentLength = moviesList?.length ?? 0;
    const newItemsCount = currentLength - previousMoviesLength;

    // If the last fetch returned fewer items than the chunk size, there's no more data
    if (newItemsCount > 0 && newItemsCount < IMDB_CHUNK_SIZE) {
      setHasMoreData(false);
    } else {
      setHasMoreData(true);
    }
  }, [error, moviesList, previousMoviesLength, currentPage]);

  return [!!error, hasMoreData];
}
