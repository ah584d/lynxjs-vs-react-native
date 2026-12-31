import { type ReactElement, memo, useEffect, useState } from '@lynx-js/react';
import { getGenreNames } from '@fennex-sand/services';
import type { Movie } from '@fennex-sand/types';
import classNames from 'classnames';
import { useNavigate } from 'react-router';
import appStyles from '../../app.module.scss';
import { MoviePicture } from '../atoms/MoviePicture/LX_MoviePicture.jsx';
import styles from './movieCard.module.scss';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

const FIRST_SCREEN_CARDS = 4;

function MovieCardComponent(props: MovieCardProps): ReactElement {
  const { index, movie } = props;
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);

  // Safety net: if the exposure event never arrives, first-screen cards must not stay hidden
  useEffect(() => {
    if (index >= FIRST_SCREEN_CARDS) {
      return;
    }
    const timer = setTimeout(() => setRevealed(true), 700);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <list-item
      item-key={`list-item-${index}`}
      key={`list-item-${index}`}
      full-span={true}
      exposure-id={`list-item-${index}`}
      binduiappear={() => setRevealed(true)}
      binduidisappear={() => setRevealed(false)}>
      <view className={classNames(styles['reveal'], { [styles['reveal-visible']]: revealed })}>
        <view
          bindtap={() => {
            navigate(`/movie/${movie.id}`, {
              state: { movie },
            });
          }}
          className={classNames(styles['item-movie-card-container'], { [styles['item-movie-card-odd']]: index % 2 === 0 })}>
          <view className={styles['item-movie-card-title-wrapper']}>
            <text className={styles['item-movie-number']}># {index + 1}</text>
          </view>
          <view className={classNames(styles['poster-container'], { [styles['poster-container-visible']]: revealed })}>
            <MoviePicture posterUrl={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} />
          </view>
          <view className={appStyles['movie-info']}>
            <text className={styles['item-movie-card-title']}>{movie.title}</text>
            <view className={styles['item-movie-card-metadata']}>
              <text className={styles['item-movie-card-metadata-year']}>{movie.release_date?.slice(0, 4) || '—'}</text>
              <text className={styles['item-movie-card-metadata-separator']}>·</text>
              <text className={styles['item-movie-card-metadata-genres']}>{getGenreNames(movie.genre_ids)}</text>
              <text className={styles['item-movie-card-metadata-separator']}>·</text>
              <text className={styles['item-movie-card-rating-star']}>★ </text>
              <text className={styles['item-movie-card-rating']}>{movie.vote_average.toFixed(1)}</text>
            </view>
            <text className={styles['item-movie-card-overview']}>{movie.overview}</text>
          </view>
        </view>
      </view>
    </list-item>
  );
}

export const MovieCard = memo(MovieCardComponent, (prevProps, nextProps) => {
  return prevProps.movie.id === nextProps.movie.id && prevProps.index === nextProps.index;
});
