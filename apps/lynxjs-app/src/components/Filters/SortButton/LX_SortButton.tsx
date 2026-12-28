import { type ReactElement } from '@lynx-js/react';
import type { SortMode } from '@/common/LX_sort';
import styles from './sortButton.module.scss';

interface SortButtonProps {
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
}

export const SortButton = ({ sortMode, onSortChange }: SortButtonProps): ReactElement => {
  const isDate = sortMode === 'date';

  return (
    <view className={styles['sort-button']} bindtap={() => onSortChange(isDate ? 'popularity' : 'date')}>
      <text className={styles['sort-icon']}>{isDate ? '📅' : '🔥'}</text>
    </view>
  );
};
