import { type ReactElement, type ReactNode } from '@lynx-js/react';
import classNames from 'classnames';
import styles from './filterCard.module.scss';

interface FilterCardProps {
  title: string;
  summary: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export const FilterCard = ({ title, summary, expanded, onToggle, children }: FilterCardProps): ReactElement => {
  return (
    <view className={classNames(styles['card'], { [styles['card-expanded']]: expanded })}>
      <view className={styles['header']} bindtap={onToggle}>
        <text className={styles['title']}>{title}</text>
        <view className={styles['header-right']}>
          <text className={styles['summary']}>{summary}</text>
          <text className={styles['chevron']}>{expanded ? '▴' : '▾'}</text>
        </view>
      </view>
      {expanded && <view className={styles['body']}>{children}</view>}
    </view>
  );
};
