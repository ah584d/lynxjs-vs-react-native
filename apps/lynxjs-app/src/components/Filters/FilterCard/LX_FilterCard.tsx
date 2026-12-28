import { type ReactElement, type ReactNode } from '@lynx-js/react';
import classNames from 'classnames';
import styles from './filterCard.module.scss';

interface FilterCardProps {
  title: string;
  summary: string;
  expanded: boolean;
  isParent?: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export const FilterCard = ({ title, summary, expanded, isParent = false, onToggle, children }: FilterCardProps): ReactElement => {
  return (
    <view className={classNames(styles['card'], { [styles['card-expanded']]: expanded, [styles['card-parent']]: isParent })}>
      <view className={styles['header']} bindtap={onToggle}>
        <text className={styles['title']}>{title}</text>
        <view className={styles['header-right']}>
          <text className={styles['summary']}>{summary}</text>
          <view className={classNames(styles['chevron'], { [styles['chevron-expanded']]: expanded })} />
        </view>
      </view>
      <view className={classNames(styles['body'], { [styles['body-expanded']]: expanded, [styles['body-parent-expanded']]: expanded && isParent })}>
        <view className={styles['body-content']}>{children}</view>
      </view>
    </view>
  );
};
