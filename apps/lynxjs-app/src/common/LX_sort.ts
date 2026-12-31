import type { Movie } from '@fennex-sand/types';

export type SortMode = 'rating' | 'date';

export function sortMovies(movies: Movie[], mode: SortMode): Movie[] {
  const sorted = [...movies];
  if (mode === 'date') {
    // ISO dates compare correctly as strings; movies without a release date go last
    return sorted.sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''));
  }
  return sorted.sort((a, b) => b.vote_average - a.vote_average);
}
